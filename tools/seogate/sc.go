package main

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"flag"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strings"
	"sync"
	"time"
)

func token() string {
	t := os.Getenv("HEARTH_LIVE_GOOGLE_TOKEN")
	if t == "" {
		fmt.Fprintln(os.Stderr, "run under google-dwd-mint.py (HEARTH_LIVE_GOOGLE_TOKEN not set)")
		os.Exit(2)
	}
	return t
}

func gcall(method, u string, body any) (int, []byte) {
	var rd io.Reader
	if body != nil {
		b, _ := json.Marshal(body)
		rd = bytes.NewReader(b)
	}
	for try := 0; try < 4; try++ {
		req, _ := http.NewRequest(method, u, rd)
		req.Header.Set("Authorization", "Bearer "+token())
		req.Header.Set("Content-Type", "application/json")
		c := &http.Client{Timeout: 90 * time.Second}
		r, err := c.Do(req)
		if err != nil {
			time.Sleep(3 * time.Second)
			continue
		}
		b, _ := io.ReadAll(r.Body)
		r.Body.Close()
		if r.StatusCode == 429 {
			time.Sleep(15 * time.Second)
			if body != nil {
				b2, _ := json.Marshal(body)
				rd = bytes.NewReader(b2)
			}
			continue
		}
		return r.StatusCode, b
	}
	return 0, nil
}

type inspection struct {
	URL, Verdict, Coverage, Fetch, UserCanon, GoogleCanon, Last, Robots, Indexing string
	Err                                                                           string
}

func inspectURL(domain, u string) inspection {
	st, b := gcall("POST", "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
		map[string]string{"inspectionUrl": u, "siteUrl": "sc-domain:" + domain})
	if st != 200 {
		return inspection{URL: u, Err: fmt.Sprintf("HTTP %d %s", st, truncate(string(b), 120))}
	}
	var r struct {
		InspectionResult struct {
			IndexStatusResult struct {
				Verdict, CoverageState, PageFetchState, UserCanonical, GoogleCanonical, LastCrawlTime, RobotsTxtState, IndexingState string
			} `json:"indexStatusResult"`
		} `json:"inspectionResult"`
	}
	json.Unmarshal(b, &r)
	i := r.InspectionResult.IndexStatusResult
	return inspection{URL: u, Verdict: i.Verdict, Coverage: i.CoverageState, Fetch: i.PageFetchState, UserCanon: i.UserCanonical,
		GoogleCanon: i.GoogleCanonical, Last: i.LastCrawlTime, Robots: i.RobotsTxtState, Indexing: i.IndexingState}
}

func truncate(s string, n int) string {
	if len(s) > n {
		return s[:n]
	}
	return s
}

// Not yet known to Google: a brand new URL cannot pass before Google has crawled it.
func notYet(i inspection) bool {
	return strings.Contains(i.Coverage, "unknown to Google") || strings.HasPrefix(i.Coverage, "Discovered")
}

// judge returns the reason an inspection is a failure, or "". In release mode every URL Google already knows must be PASS with one canonical.
// In daily mode the same applies, because a URL Google already crawled and does not index is the signal; URLs Google has not crawled yet are not failures.
func judge(i inspection) string {
	switch {
	case i.Err != "":
		return "inspection failed: " + i.Err
	case notYet(i):
		return ""
	case i.Verdict != "PASS":
		return fmt.Sprintf("verdict %s, %s", i.Verdict, i.Coverage)
	case i.UserCanon != "" && i.GoogleCanon != "" && i.UserCanon != i.GoogleCanon:
		return "Google chose " + i.GoogleCanon + " over the page's " + i.UserCanon
	case i.Fetch != "" && i.Fetch != "SUCCESSFUL" && i.Fetch != "PAGE_FETCH_STATE_UNSPECIFIED":
		return "page fetch " + i.Fetch
	}
	return ""
}

func inspectMany(domain string, urls []string, threads int, release bool) {
	var wg sync.WaitGroup
	ch := make(chan string)
	var mu sync.Mutex
	waiting, pass := 0, 0
	for t := 0; t < threads; t++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for u := range ch {
				i := inspectURL(domain, u)
				if why := judge(i); why != "" {
					fail(hostOf(u), "inspect", u, fmt.Sprintf("%s (last crawl %s)", why, i.Last))
					continue
				}
				mu.Lock()
				if notYet(i) {
					waiting++
				} else {
					pass++
				}
				mu.Unlock()
			}
		}()
	}
	for _, u := range urls {
		ch <- u
	}
	close(ch)
	wg.Wait()
	note("  %s: %d URLs PASS, %d not crawled by Google yet (SEOWAIT, not a failure)", domain, pass, waiting)
	_ = release
}

func hostOf(u string) string {
	if pu, err := url.Parse(u); err == nil {
		return pu.Host
	}
	return "-"
}

func cmdInspect(args []string) {
	fs := flag.NewFlagSet("inspect", flag.ExitOnError)
	domain := fs.String("domain", "", "Search Console domain property, for example embernet.ai")
	file := fs.String("f", "", "file of URLs, one per line")
	threads := fs.Int("threads", 12, "parallel inspections")
	release := fs.Bool("release", true, "release mode: the changed URLs of a release")
	fs.Parse(args)
	b, err := os.ReadFile(*file)
	if err != nil || *domain == "" {
		fmt.Fprintln(os.Stderr, "need -domain and -f FILE")
		os.Exit(2)
	}
	var urls []string
	for _, l := range strings.Split(string(b), "\n") {
		if l = strings.TrimSpace(l); l != "" {
			urls = append(urls, l)
		}
	}
	inspectMany(*domain, urls, *threads, *release)
}

// cmdSC is the daily read: the sitemaps API status for every property and a rotating URL Inspection sample of each site's sitemap URLs.
func cmdSC(args []string) {
	fs := flag.NewFlagSet("sc", flag.ExitOnError)
	var domains multi
	fs.Var(&domains, "domain", "domain property (repeatable); default all four")
	per := fs.Int("per-domain", 120, "URL Inspection sample per domain per day (quota is 2000 a day per property)")
	fs.Parse(args)
	if len(domains) == 0 {
		domains = multi{"embernet.ai", "fireballindustries.com", "hotloop.io", "stablewerx.com"}
	}
	f := newFetcher(nil)
	for _, d := range domains {
		note("== Search Console %s", d)
		st, b := gcall("GET", "https://www.googleapis.com/webmasters/v3/sites/"+url.PathEscape("sc-domain:"+d)+"/sitemaps", nil)
		if st != 200 {
			fail(d, "sc-sitemaps", "-", fmt.Sprintf("sitemaps API HTTP %d", st))
		} else {
			var r struct {
				Sitemap []struct {
					Path, LastDownloaded string
					Errors, Warnings     json.Number
					IsPending            bool
				} `json:"sitemap"`
			}
			json.Unmarshal(b, &r)
			for _, s := range r.Sitemap {
				if s.Errors != "" && s.Errors != "0" {
					fail(d, "sc-sitemaps", s.Path, "Search Console reports "+string(s.Errors)+" sitemap errors")
				}
				if s.Warnings != "" && s.Warnings != "0" {
					fail(d, "sc-sitemaps", s.Path, "Search Console reports "+string(s.Warnings)+" sitemap warnings")
				}
				if t, err := time.Parse(time.RFC3339, s.LastDownloaded); err == nil && time.Since(t) > 7*24*time.Hour {
					fail(d, "sc-sitemaps", s.Path, "Google last read this sitemap "+s.LastDownloaded+", over 7 days ago")
				}
			}
		}
		var urls []string
		for _, h := range allHosts {
			if scDomain[h] == d {
				urls = append(urls, loadSitemap(f, h).order...)
			}
		}
		if len(urls) > *per {
			off := (time.Now().YearDay() * *per) % len(urls)
			s := make([]string, 0, *per)
			for i := 0; i < *per; i++ {
				s = append(s, urls[(off+i)%len(urls)])
			}
			urls = s
		}
		inspectMany(d, urls, 12, false)
	}
}

// cmdMail reads the Search Console mail of the last days and prints one SEOFAIL per reason a message names.
func cmdMail(args []string) {
	fs := flag.NewFlagSet("mail", flag.ExitOnError)
	days := fs.Int("days", 3, "how many days back")
	fs.Parse(args)
	q := url.QueryEscape(fmt.Sprintf("from:sc-noreply@google.com newer_than:%dd", *days))
	st, b := gcall("GET", "https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=50&q="+q, nil)
	if st != 200 {
		fail("-", "sc-mail", "-", fmt.Sprintf("Gmail list HTTP %d", st))
		return
	}
	var l struct{ Messages []struct{ ID string } }
	json.Unmarshal(b, &l)
	note("  %d Search Console messages in the last %d days", len(l.Messages), *days)
	for _, m := range l.Messages {
		st, b := gcall("GET", "https://gmail.googleapis.com/gmail/v1/users/me/messages/"+m.ID+"?format=full", nil)
		if st != 200 {
			continue
		}
		var msg struct {
			Payload struct {
				Headers []struct{ Name, Value string }
				Body    struct{ Data string }
				Parts   []json.RawMessage
			}
		}
		json.Unmarshal(b, &msg)
		subject, date := "", ""
		for _, h := range msg.Payload.Headers {
			switch strings.ToLower(h.Name) {
			case "subject":
				subject = h.Value
			case "date":
				date = h.Value
			}
		}
		text := decodeParts(msg.Payload.Body.Data, msg.Payload.Parts)
		var reasons []string
		for _, line := range strings.Split(text, "\n") {
			if line = strings.TrimSpace(line); strings.HasPrefix(line, "* ") && !strings.Contains(line, "Critical issues") {
				reasons = append(reasons, strings.TrimPrefix(line, "* "))
			}
		}
		site := subject
		if i := strings.LastIndex(subject, " on site "); i >= 0 {
			site = subject[i+9:]
		} else if i := strings.LastIndex(subject, " for "); i >= 0 {
			site = subject[i+5:]
		}
		if len(reasons) == 0 {
			fail(strings.TrimSpace(site), "sc-mail", m.ID, fmt.Sprintf("%s (%s)", subject, date))
			continue
		}
		for _, r := range reasons {
			fail(strings.TrimSpace(site), "sc-mail", m.ID, fmt.Sprintf("%s: %s (%s)", subject, r, date))
		}
	}
}

func decodeParts(data string, parts []json.RawMessage) string {
	var sb strings.Builder
	if data != "" {
		if b, err := base64.URLEncoding.DecodeString(data); err == nil {
			sb.Write(b)
		}
	}
	for _, p := range parts {
		var pp struct {
			MimeType string
			Body     struct{ Data string }
			Parts    []json.RawMessage
		}
		json.Unmarshal(p, &pp)
		if pp.MimeType == "text/plain" || len(pp.Parts) > 0 {
			sb.WriteString(decodeParts(pp.Body.Data, pp.Parts))
		}
	}
	return sb.String()
}
