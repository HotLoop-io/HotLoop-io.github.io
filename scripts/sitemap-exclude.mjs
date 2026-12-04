// Pages that answer 200 but do not belong in the sitemap: the 404 page and the legal
// boilerplate. The sitemap lists only the pages we want found. Shared by the build and
// by seo-audit, so the audit and the sitemap can never disagree.
export const NOT_IN_SITEMAP = /\/(404|privacy|terms|license|hotloop|hotloop-flow|hotloop-cascade|hotloop-codesys)\/?$/;

// Search Console reads a new domain's crawl budget out on translated copies before the English pages. Until
// the English pages are indexed the sitemap lists only them. When they are, set this to true and the thirteen
// language folders (with their hreflang alternates) join the sitemap again; the pages themselves never change.
export const SITEMAP_LANGUAGES = false;
export const LANGUAGE_FOLDER = /^https:\/\/hotloop\.io\/(es|fr|it|de|nb|bg|el|ko|ja|vi|hi|zh-hans|ar)\//;
