# Markdown pages

The site lists its plain Markdown pages in `/llms.txt` for LLMs and other plain-text readers (see [llmstxt.org](https://llmstxt.org/)).

- The files live in [public/](../../public/) and are served as-is at the page URL plus `.md`: `/` is `/index.md`, `/about/` is `/about.md`. [llms.txt](../../public/llms.txt) is at the site root.
- They are written by hand. They are not generated from the HTML, from `src/data/` or from `src/content/`, and they do not depend on which homepage design is live.
- The exception is `/faq.md`, generated at build time by [faq.md.ts](../../src/pages/faq.md.ts) from the same entries as `/faq/` ([FAQ](faq.md)), so it changes with the page and follows the `products.ts` switches. It leaves out the review flags, and its few inline links follow the conventions below: ↗ on off-site links, and links to other pages' `.md` files where they exist.
- A copy change on a page needs the same change in its `.md`. A new listed page needs its `.md` and a line in `llms.txt`. Unlisted pages such as the CoinMarketCap verification page omit both.
- The `.md` keeps the page's wording and the ↗ mark on off-site links. It publishes no review flags (`needsReview`, draft copy and unsourced claims): they stay in the data files, for the team (melo, 6 December 2026). Links between pages point at the other `.md` files.
- Pages ported from the old augur.net ([ported content](ported-content.md)) have no hand-written `.md` and no line in `llms.txt`, as they are kept reachable but not listed. A `.md` that links to one uses the page URL (`/blog/q2-2026-progress-report/`) without ↗. The Augur v2 whitepaper's own Markdown sources are served at `/whitepapers/augur-v2/<file>.md` by an endpoint, as on the old site; they are not in `public/`, so they get no alternate link.
- [PageLayout.astro](../../src/layouts/PageLayout.astro) adds `<link rel="alternate" type="text/markdown">` when a file for the page's path exists in `public/`, or a non-dynamic endpoint for it exists in `src/pages/` (`faq.md.ts`). The newsletter and contact result pages (`bare` or `noindex`) get no link.
