# Per-page social previews (prerendered meta)

Today every page has its own address, and Google can read each one properly. The gap is Facebook, LinkedIn, X and iMessage: they don't run the page's code, so they always show the same generic title, description and image no matter which page is shared.

This plan fixes that by baking each page's title, description and share image into a real HTML file for that address at build time.

## What you get

- Sharing `/services/ai-receptionist` shows the AI Receptionist title and description.
- Sharing a blog post shows that post's title, excerpt, date and cover image.
- Every static page (home, about, services, each service, integrations, blog, contact, privacy) gets its own preview.
- New blog posts added through GitHub are picked up automatically on the next publish — no manual step.

## How it works

1. **One source of truth for page metadata.** A new `src/seo/routes.ts` holds title, description, share image and type per route. The existing `SEO` component reads from it, so the browser view and the shared preview can never drift apart.
2. **Blog routes come from the manifest.** The existing `src/content/blog/manifest.json` (already regenerated on every dev start and build) supplies slug, title, excerpt, date and cover image.
3. **A build step writes one HTML file per route.** New `scripts/prerender-meta.ts` runs after `vite build`: for each route it copies `dist/index.html`, swaps in that route's `<title>`, description, canonical, `og:*`, `twitter:*` and JSON-LD, and writes it to `dist/<route>/index.html`. Wired as a `postbuild` script in `package.json`.
4. **No change to how the site behaves for visitors.** The React app still boots and takes over routing; only the initial HTML head differs per address.

## Technical notes

- String injection into the built `index.html`, not server-side rendering — so nothing in the app (Three.js hero, window access, framer-motion) needs to be made SSR-safe. Low risk, no runtime cost.
- Route list: `/`, `/about`, `/services`, the five `/services/:slug` pages, `/integrations`, `/blog`, `/contact`, `/privacy`, plus every `/blog/:slug` from the manifest.
- JSON-LD already produced per page (Organization, WebSite, Service, ItemList, Article, BreadcrumbList, FAQPage, ContactPage, LocalBusiness) is emitted into the static head as well, so non-JS crawlers see it too.
- `scripts/verify-social-meta.ts` gets updated to assert per-route values instead of the shared baseline, so a regression fails loudly.
- Blog cover images are external URLs today; where a post has none the share image falls back to the site default.

## One caveat to confirm after publishing

This only works if hosting serves `dist/about/index.html` for `/about` rather than always returning the root `index.html`. Most static hosts do this by default. After the first publish I'll fetch a few live routes and confirm the per-page tags are actually served; if the host always returns the root file, the alternative is upgrading to Lovable's server-rendered template, which solves it structurally.
