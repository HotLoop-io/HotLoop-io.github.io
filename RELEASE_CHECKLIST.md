# Release checklist

This site ships as a container image. A version tag `v*` runs `.github/workflows/release.yml`, which builds the site, runs every audit, builds the image, checks the running container against the build, and pushes `ghcr.io/hotloop-io/hotloop-io-site`. A pull request to `Embernet-ai/embernet-iac` that changes the hotloop image in `sites.tf` rolls it. Nothing in this repository deploys. Written from the fireball-website checklist and this repository's own release workflow.

## Before the pull request

1. `npm ci && npm run build` passes, including the SEO audit , the sales-lens check and the voice gate.
2. The Language Guide gate tests pass, and `scripts/serve-check.sh` passes against the built container with `-H "Host: hotloop.io"`.
3. Every wording change keeps every title, description, H1, and search term that was there before, unless the change is meant to remove it. Compare the built pages, every language before and after: headings, links, images, scripts, and the Clarity and Google Analytics tags.
4. Run `secrets/access/keyword-coverage` in the codex before and after, and read the misses.
5. A new page is in the sitemap, has its social card, and keeps the Talk to an engineer and Request a quote links.

## Landing it

1. Open a pull request against `main`. The release workflow runs the same build, audits, image build and container check without pushing, which is the rehearsal.
2. When every check is green, squash merge: `gh pr merge --squash --author-email patrick@fireballz.ai --subject ... --body ...`.
3. Commits and the pull request text are written as Patrick, with no em or en dashes. A pull request that carries someone else's commits is squashed locally and re-filed under the configured identity first.

## The release

1. Tag the merge commit on `main` with the next `v*` version and push the tag. Only the lead tags.
2. The tag run pushes `ghcr.io/hotloop-io/hotloop-io-site:<version>` and `:<sha>`. Read the image digest from ghcr.
3. Open a pull request to `Embernet-ai/embernet-iac` that changes the hotloop image in `sites.tf` to the new version and digest. The lead reads the plan and merges it, one apply at a time. CI applies it.

## After the apply

1. Every changed URL answers 200 on `https://hotloop.io`, with the planned title, meta description, H1, and H2s.
2. `https://hotloop.io/docs/` and `https://hotloop.io/docs/edge/install/` answer 200 and carry the hotloop.io canonical, and `https://docs.hotloop.io/edge/install/` answers 301 to `https://hotloop.io/docs/edge/install/`.
3. New pages are in `/sitemap.xml`.
4. The Google Analytics and Clarity tags are on every changed page.
5. Run `secrets/access/keyword-coverage` again, read the IndexNow ping, and send the list of shipped URLs to Scout, who re-checks them live.
6. Read the production logs of the new pods once.
7. The SEO gate reads clean live and blocks the release when it does not. From the codex, `secrets/access/seogate`: `go run . check -host hotloop.io` prints SEOOK (every sitemap URL answers 200 itself, its canonical is the sitemap loc, nothing is noindex, no URL sits in two sitemaps, the JSON-LD is valid, and a Googlebot-like burst never gets a 429 or 5xx). CI ran the same check against the container before the tag.
8. Search Console's own verdict: `reindex-all.sh apply`, then once Google has recrawled, `seogate inspect -domain hotloop.io -f <the changed URLs>` under a minted token reads SEOOK. A URL Google has not crawled yet reads SEOWAIT; any other verdict that is not PASS, or a Google canonical that is not the page's own, is a failure and the release is not done.
