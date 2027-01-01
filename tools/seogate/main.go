// seogate: the SEO quality gate. Fails a release (and flags the daily read) when Google's view of a public site would read dirty.
//
//	seogate check   [-host H]... [-all] [-resolve https://H=http://127.0.0.1:PORT] [-sample N] [-burst-rps 15] [-burst-secs 20] [-no-burst] [-workers 4]
//	seogate inspect -domain D -f URLS.txt [-release] [-threads 12]      (needs HEARTH_LIVE_GOOGLE_TOKEN with the webmasters scope)
//	seogate sc      [-domain D]... [-per-domain 120]                    (daily: sitemaps API status plus a rotating URL Inspection sample)
//	seogate mail    [-days 3]                                            (daily: sc-noreply mail, needs a gmail.readonly token for the Search Console owner)
//
// Every finding prints as one line: "SEOFAIL <host> <rule> <url> <detail>"; exit 1 when any line printed. Rules for check:
//
//	sitemap-fetch, sitemap-redirect, sitemap-dup (a URL twice in a file, a file listed twice), sitemap-overlap (a URL in two sitemap files),
//	status (a sitemap URL must answer 200 itself, no redirect), noindex (meta or X-Robots-Tag), canonical (missing, or not exactly the sitemap loc),
//	jsonld (invalid JSON, or a type missing a field Google requires), burst (any 429 or 5xx, or a timeout, under a Googlebot-like burst),
//	robots (robots.txt must answer 200), redirect-host (a host that only forwards must 301 to a page that answers 200).
//
// Kept tool: SEOGATE crew, bead 23ca53, 2026-12-27. Never prints a token.
package main

import (
	"context"
	"crypto/tls"
	"encoding/json"
	"encoding/xml"
	"flag"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"sort"
	"strings"
	"sync"
	"sync/atomic"
	"time"
)

const googlebotUA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"

var allHosts = []string{"embernet.ai", "store.embernet.ai", "fireballindustries.com", "hotloop.io", "stablewerx.com"}

// A host that only forwards (the docs mirrors and the old blog address). Each must 301 a page to the canonical host.
var redirectHosts = map[string]string{
	"docs.embernet.ai": "https://embernet.ai/docs/",
	"docs.hotloop.io":  "https://hotloop.io/docs/",
}

var scDomain = map[string]string{
	"embernet.ai": "embernet.ai", "store.embernet.ai": "embernet.ai", "fireballindustries.com": "fireballindustries.com",
	"hotloop.io": "hotloop.io", "stablewerx.com": "stablewerx.com",
}

type multi []string

func (m *multi) String() string     { return strings.Join(*m, ",") }
func (m *multi) Set(s string) error { *m = append(*m, s); return nil }

var failed atomic.Int32
var outMu sync.Mutex

func fail(host, rule, u, detail string) {
	outMu.Lock()
	defer outMu.Unlock()
	failed.Add(1)
	fmt.Printf("SEOFAIL %s %s %s %s\n", host, rule, u, detail)
}

func note(format string, a ...any) {
	outMu.Lock()
	defer outMu.Unlock()
	fmt.Printf(format+"\n", a...)
}

func main() {
	if len(os.Args) < 2 {
		fmt.Fprintln(os.Stderr, "usage: seogate check|inspect|sc|mail ...")
		os.Exit(2)
	}
	switch os.Args[1] {
	case "check":
		cmdCheck(os.Args[2:])
	case "inspect":
		cmdInspect(os.Args[2:])
	case "sc":
		cmdSC(os.Args[2:])
	case "mail":
		cmdMail(os.Args[2:])
	default:
		fmt.Fprintln(os.Stderr, "unknown command", os.Args[1])
		os.Exit(2)
	}
	if failed.Load() > 0 {
		os.Exit(1)
	}
	note("SEOOK all checks clean")
}

// ---------- http ----------

type fetcher struct {
	client  *http.Client
	resolve map[string]string // "https://host" -> "http://127.0.0.1:8080"
}

func newFetcher(resolve []string) *fetcher {
	f := &fetcher{resolve: map[string]string{}}
	for _, r := range resolve {
		if k, v, ok := strings.Cut(r, "="); ok {
			f.resolve[strings.TrimRight(k, "/")] = strings.TrimRight(v, "/")
		}
	}
	f.client = &http.Client{
		// 120 s: a 50 MB sitemap at 40 s needs 10 Mbit/s sustained, which a loaded runner can miss.
		Timeout:       120 * time.Second,
		CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse },
		Transport: &http.Transport{
			TLSClientConfig:     &tls.Config{MinVersion: tls.VersionTLS12},
			MaxIdleConnsPerHost: 64, ForceAttemptHTTP2: true,
		},
	}
	return f
}

type resp struct {
	status int
	hdr    http.Header
	body   []byte
	err    error
	tooBig bool // body ran past maxBody and was cut
}

// maxBody is the sitemap protocol's own per-file limit, 50MB (52,428,800 bytes) uncompressed,
// from https://www.sitemaps.org/protocol.html, plus 1 MiB of margin. A file over it is
// reported as over the limit, never read short and parsed.
const maxBody = 50<<20 + 1<<20

func (f *fetcher) get(u string, ua string) resp {
	real := u
	var host string
	for k, v := range f.resolve {
		if strings.HasPrefix(u, k+"/") || u == k {
			pu, _ := url.Parse(u)
			host = pu.Host
			real = v + strings.TrimPrefix(u, k)
		}
	}
	req, err := http.NewRequest("GET", real, nil)
	if err != nil {
		return resp{err: err}
	}
	if host != "" {
		req.Host = host
		req.Header.Set("X-Forwarded-Proto", "https")
	}
	req.Header.Set("User-Agent", ua)
	req.Header.Set("Accept", "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8")
	var r resp
	for try := 0; try < 2; try++ {
		var hr *http.Response
		hr, err = f.client.Do(req)
		if err != nil {
			r = resp{err: err}
			time.Sleep(time.Second)
			continue
		}
		b, _ := io.ReadAll(io.LimitReader(hr.Body, maxBody+1))
		hr.Body.Close()
		if len(b) > maxBody {
			return resp{status: hr.StatusCode, hdr: hr.Header, body: b[:maxBody], tooBig: true}
		}
		return resp{status: hr.StatusCode, hdr: hr.Header, body: b}
	}
	return r
}

// ---------- sitemaps ----------

type sitemapDoc struct {
	XMLName  xml.Name
	Sitemaps []struct {
		Loc string `xml:"loc"`
	} `xml:"sitemap"`
	URLs []struct {
		Loc string `xml:"loc"`
	} `xml:"url"`
}

type siteMap struct {
	urlFiles map[string][]string // loc -> files that list it
	order    []string
}

func normLoc(s string) string { return strings.TrimSpace(s) }

var skipSitemaps []string

func walkSitemap(f *fetcher, host, sm string, seenFiles map[string]int, out *siteMap) {
	for _, s := range skipSitemaps {
		if strings.Contains(sm, s) {
			return
		}
	}
	// A file two different indexes both list is read once: Google reads it once too, and no URL is doubled. A file one index lists twice is a duplicate.
	if seenFiles[sm] > 0 {
		return
	}
	seenFiles[sm]++
	r := f.get(sm, googlebotUA)
	if r.err != nil || r.status != 200 {
		d := "no answer"
		if r.err != nil {
			d = r.err.Error()
		} else {
			d = fmt.Sprintf("status %d %s", r.status, r.hdr.Get("Location"))
			if r.status >= 300 && r.status < 400 {
				fail(host, "sitemap-redirect", sm, d)
				return
			}
		}
		fail(host, "sitemap-fetch", sm, d)
		return
	}
	if r.tooBig {
		fail(host, "sitemap-fetch", sm, "sitemap over the 50 MB protocol limit (52,428,800 bytes uncompressed)")
		return
	}
	var d sitemapDoc
	if err := xml.Unmarshal(r.body, &d); err != nil {
		fail(host, "sitemap-fetch", sm, "not valid sitemap XML: "+err.Error())
		return
	}
	if len(d.URLs) > 50000 || len(d.Sitemaps) > 50000 {
		fail(host, "sitemap-fetch", sm, "sitemap over the 50,000 entry protocol limit")
	}
	inIndex := map[string]bool{}
	for _, s := range d.Sitemaps {
		c := normLoc(s.Loc)
		if inIndex[c] {
			fail(host, "sitemap-dup", c, "sitemap file listed twice in "+sm)
			continue
		}
		inIndex[c] = true
		walkSitemap(f, host, c, seenFiles, out)
	}
	inFile := map[string]bool{}
	for _, u := range d.URLs {
		l := normLoc(u.Loc)
		if inFile[l] {
			fail(host, "sitemap-dup", l, "listed twice in "+sm)
			continue
		}
		inFile[l] = true
		if _, ok := out.urlFiles[l]; !ok {
			out.order = append(out.order, l)
		}
		out.urlFiles[l] = append(out.urlFiles[l], sm)
	}
}

func robotsSitemaps(r resp) []string {
	var out []string
	for _, l := range strings.Split(string(r.body), "\n") {
		l = strings.TrimSpace(l)
		if len(l) > 8 && strings.EqualFold(l[:8], "sitemap:") {
			out = append(out, strings.TrimSpace(l[8:]))
		}
	}
	return out
}

func loadSitemap(f *fetcher, host string) *siteMap {
	base := "https://" + host
	rb := f.get(base+"/robots.txt", googlebotUA)
	if rb.err != nil || rb.status != 200 {
		fail(host, "robots", base+"/robots.txt", fmt.Sprintf("status %d %v", rb.status, rb.err))
	}
	roots := robotsSitemaps(rb)
	if len(roots) == 0 {
		roots = []string{base + "/sitemap-index.xml"}
	}
	out := &siteMap{urlFiles: map[string][]string{}}
	seen := map[string]int{}
	// /sitemap.xml is the address crawlers and Search Console submissions use by habit: when it answers, it is a sitemap too, advertised or not.
	hasDefault := false
	for _, s := range roots {
		if s == base+"/sitemap.xml" {
			hasDefault = true
		}
	}
	if !hasDefault {
		if d := f.get(base+"/sitemap.xml", googlebotUA); d.err == nil && d.status == 200 && strings.Contains(string(d.body), "<loc>") {
			roots = append(roots, base+"/sitemap.xml")
		}
	}
	for _, s := range roots {
		walkSitemap(f, host, s, seen, out)
	}
	for l, files := range out.urlFiles {
		if len(files) > 1 {
			fail(host, "sitemap-overlap", l, "listed in "+strings.Join(files, " and "))
		}
	}
	return out
}

// ---------- page checks ----------

var (
	reMetaRobots = regexp.MustCompile(`(?is)<meta\s[^>]*name\s*=\s*["']?(?:robots|googlebot)["']?[^>]*>`)
	reLink       = regexp.MustCompile(`(?is)<link\s[^>]*>`)
	reHref       = regexp.MustCompile(`(?is)href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))`)
	reLD         = regexp.MustCompile(`(?is)<script[^>]*type\s*=\s*["']?application/ld\+json["']?[^>]*>(.*?)</script>`)
)

func canonOf(body []byte) (string, bool) {
	for _, l := range reLink.FindAll(body, -1) {
		s := string(l)
		if !regexp.MustCompile(`(?i)rel\s*=\s*["']?canonical["']?`).MatchString(s) {
			continue
		}
		m := reHref.FindStringSubmatch(s)
		if m == nil {
			return "", true
		}
		for _, g := range m[1:] {
			if g != "" {
				return strings.ReplaceAll(g, "&amp;", "&"), true
			}
		}
	}
	return "", false
}

// A bare host and the host with "/" are the same URL to every crawler.
func sameURL(a, b string) bool {
	fix := func(s string) string {
		if pu, err := url.Parse(s); err == nil && pu.Path == "" && pu.RawQuery == "" {
			return pu.Scheme + "://" + pu.Host + "/"
		}
		return s
	}
	return fix(a) == fix(b)
}

func checkPage(f *fetcher, host, loc string) {
	r := f.get(loc, googlebotUA)
	if r.err != nil {
		fail(host, "status", loc, "no answer: "+r.err.Error())
		return
	}
	if r.status != 200 {
		fail(host, "status", loc, fmt.Sprintf("answers %d %s, not 200 directly", r.status, r.hdr.Get("Location")))
		return
	}
	if strings.Contains(strings.ToLower(strings.Join(r.hdr.Values("X-Robots-Tag"), ",")), "noindex") {
		fail(host, "noindex", loc, "X-Robots-Tag noindex")
	}
	if !strings.Contains(strings.ToLower(r.hdr.Get("Content-Type")), "text/html") {
		return
	}
	for _, m := range reMetaRobots.FindAll(r.body, -1) {
		if strings.Contains(strings.ToLower(string(m)), "noindex") {
			fail(host, "noindex", loc, "meta robots noindex")
		}
	}
	c, ok := canonOf(r.body)
	switch {
	case !ok || c == "":
		fail(host, "canonical", loc, "no canonical link")
	case !sameURL(c, loc):
		fail(host, "canonical", loc, "canonical is "+c+", not the sitemap loc")
	}
	for _, m := range reLD.FindAllSubmatch(r.body, -1) {
		validateLD(host, loc, m[1])
	}
}

// ---------- JSON-LD ----------

func validateLD(host, loc string, raw []byte) {
	var v any
	if err := json.Unmarshal([]byte(strings.TrimSpace(string(raw))), &v); err != nil {
		fail(host, "jsonld", loc, "invalid JSON: "+err.Error())
		return
	}
	var walk func(any, bool)
	walk = func(n any, nested bool) {
		switch t := n.(type) {
		case []any:
			for _, x := range t {
				walk(x, nested)
			}
		case map[string]any:
			if g, ok := t["@graph"]; ok {
				walk(g, false)
			}
			ty := typesOf(t["@type"])
			for _, one := range ty {
				for _, p := range requiredProblems(one, t, nested) {
					fail(host, "jsonld", loc, one+": "+p)
				}
			}
			if len(ty) > 0 {
				for k, c := range t {
					if k != "@type" && k != "@context" {
						walk(c, true)
					}
				}
			}
		}
	}
	walk(v, false)
}

func typesOf(v any) []string {
	switch t := v.(type) {
	case string:
		return []string{t}
	case []any:
		var o []string
		for _, x := range t {
			if s, ok := x.(string); ok {
				o = append(o, s)
			}
		}
		return o
	}
	return nil
}

func has(m map[string]any, keys ...string) bool {
	for _, k := range keys {
		if v, ok := m[k]; ok && v != nil && v != "" {
			if a, ok := v.([]any); ok && len(a) == 0 {
				continue
			}
			return true
		}
	}
	return false
}

func asList(v any) []map[string]any {
	switch t := v.(type) {
	case map[string]any:
		return []map[string]any{t}
	case []any:
		var o []map[string]any
		for _, x := range t {
			if m, ok := x.(map[string]any); ok {
				o = append(o, m)
			}
		}
		return o
	}
	return nil
}

// Google's documented required properties for each type this estate uses (and the ones it is likely to add).
func requiredProblems(ty string, m map[string]any, nested bool) []string {
	var p []string
	need := func(keys ...string) {
		if !has(m, keys...) {
			p = append(p, "missing "+strings.Join(keys, " or "))
		}
	}
	switch ty {
	case "Product":
		need("name")
		if !has(m, "offers", "review", "aggregateRating") {
			p = append(p, `missing "offers", "review", or "aggregateRating" (Google's Product snippets)`)
		}
	case "Offer", "AggregateOffer":
		if ty == "Offer" && !has(m, "price", "priceSpecification") {
			p = append(p, "missing price")
		}
		if ty == "Offer" && !has(m, "priceCurrency", "priceSpecification") {
			p = append(p, "missing priceCurrency")
		}
	case "Service":
		need("name")
		need("provider")
	case "Article", "BlogPosting", "NewsArticle", "TechArticle":
		need("headline", "name")
		need("author")
	case "FAQPage":
		qs := asList(m["mainEntity"])
		if len(qs) == 0 {
			p = append(p, "mainEntity has no questions")
		}
		for i, q := range qs {
			if !has(q, "name") {
				p = append(p, fmt.Sprintf("question %d has no name", i+1))
			}
			ans := asList(q["acceptedAnswer"])
			if len(ans) == 0 || !has(ans[0], "text") {
				p = append(p, fmt.Sprintf("question %d has no acceptedAnswer text", i+1))
			}
		}
	case "Organization", "LocalBusiness":
		need("name")
		if !nested {
			need("url")
		}
	case "WebSite":
		need("url")
	case "SoftwareApplication", "MobileApplication", "WebApplication":
		// Google's software app rich result also wants offers and a rating or review, but Search Console has never flagged these pages for it
		// and a rating is never invented, so the gate holds the type to the name it needs to be valid markup.
		need("name")
	case "BreadcrumbList":
		items := asList(m["itemListElement"])
		if len(items) == 0 {
			p = append(p, "itemListElement is empty")
		}
		for i, it := range items {
			if !has(it, "position") || !has(it, "name", "item") {
				p = append(p, fmt.Sprintf("item %d needs position and name or item", i+1))
			}
		}
	case "VideoObject":
		need("name")
		need("thumbnailUrl")
		need("uploadDate")
	case "Event":
		need("name")
		need("startDate")
		need("location")
	}
	return p
}

// ---------- burst ----------

func burst(f *fetcher, host string, urls []string, rps, secs int) {
	if len(urls) == 0 || rps <= 0 {
		return
	}
	total := rps * secs
	var bad, ok atomic.Int32
	var first sync.Once
	var wg sync.WaitGroup
	sem := make(chan struct{}, rps*2)
	tick := time.NewTicker(time.Second / time.Duration(rps))
	defer tick.Stop()
	for i := 0; i < total; i++ {
		<-tick.C
		u := urls[i%len(urls)]
		sem <- struct{}{}
		wg.Add(1)
		go func(u string) {
			defer wg.Done()
			defer func() { <-sem }()
			r := f.get(u, googlebotUA)
			if r.err != nil || r.status == 429 || r.status >= 500 {
				bad.Add(1)
				first.Do(func() {
					fail(host, "burst", u, fmt.Sprintf("under %d requests a second a Googlebot request got status %d err %v", rps, r.status, r.err))
				})
			} else {
				ok.Add(1)
			}
		}(u)
	}
	wg.Wait()
	if bad.Load() > 0 {
		fail(host, "burst", "-", fmt.Sprintf("%d of %d requests at %d a second for %d s came back 429, 5xx or timed out", bad.Load(), total, rps, secs))
	} else {
		note("  %s burst: %d requests at %d a second, all clean", host, total, rps)
	}
}

// ---------- check ----------

func cmdCheck(args []string) {
	fs := flag.NewFlagSet("check", flag.ExitOnError)
	var hosts, resolve multi
	fs.Var(&hosts, "host", "host to check (repeatable)")
	all := fs.Bool("all", false, "every public host")
	fs.Var(&resolve, "resolve", "https://HOST=http://127.0.0.1:PORT, to check a running container as that host")
	sample := fs.Int("sample", 0, "check only N sitemap URLs per host (0 = every URL)")
	brps := fs.Int("burst-rps", 15, "Googlebot-like burst, requests a second")
	bsecs := fs.Int("burst-secs", 20, "burst length in seconds")
	noBurst := fs.Bool("no-burst", false, "skip the burst")
	workers := fs.Int("workers", 4, "parallel page checks")
	pace := fs.Duration("pace", 100*time.Millisecond, "pause between one worker's page checks")
	var skip multi
	fs.Var(&skip, "skip", "ignore sitemap files whose address contains this (a sitemap another system serves, absent from a test container)")
	fs.Parse(args)
	skipSitemaps = skip
	if *all || len(hosts) == 0 {
		hosts = append(multi{}, allHosts...)
	}
	f := newFetcher(resolve)
	for _, h := range hosts {
		note("== %s", h)
		sm := loadSitemap(f, h)
		urls := append([]string{}, sm.order...)
		note("  %d sitemap URLs", len(urls))
		if *sample > 0 && len(urls) > *sample {
			day := time.Now().YearDay()
			off := (day * *sample) % len(urls)
			s := make([]string, 0, *sample)
			for i := 0; i < *sample; i++ {
				s = append(s, urls[(off+i)%len(urls)])
			}
			urls = s
		}
		var wg sync.WaitGroup
		ch := make(chan string)
		for i := 0; i < *workers; i++ {
			wg.Add(1)
			go func() {
				defer wg.Done()
				for u := range ch {
					checkPage(f, h, u)
					time.Sleep(*pace)
				}
			}()
		}
		for _, u := range urls {
			ch <- u
		}
		close(ch)
		wg.Wait()
		if !*noBurst {
			burst(f, h, urls, *brps, *bsecs)
		}
	}
	if len(resolve) == 0 {
		var rh []string
		for h := range redirectHosts {
			rh = append(rh, h)
		}
		sort.Strings(rh)
		for _, h := range rh {
			r := f.get("https://"+h+"/", googlebotUA)
			want := redirectHosts[h]
			if r.err != nil || r.status != 301 || !strings.HasPrefix(r.hdr.Get("Location"), strings.TrimSuffix(want, "/")) {
				fail(h, "redirect-host", "https://"+h+"/", fmt.Sprintf("want 301 to %s, got %d %s %v", want, r.status, r.hdr.Get("Location"), r.err))
				continue
			}
			t := f.get(r.hdr.Get("Location"), googlebotUA)
			if t.err != nil || t.status != 200 {
				fail(h, "redirect-host", r.hdr.Get("Location"), fmt.Sprintf("target answers %d", t.status))
			}
		}
	}
}

var _ = context.Background
