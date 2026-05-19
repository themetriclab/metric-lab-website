## SEO optimization plan

### 1. Auto-generate sitemap + llms.txt from filesystem
Replace hand-edited `public/sitemap.xml` (currently drifts whenever a new blog post is added) with a generator script.

- Create `scripts/generate-sitemap.ts` that:
  - Reads static routes from a const array (matches `src/App.tsx`)
  - Globs `src/content/blog/*.html` for blog slugs
  - Pulls `<meta name="date">` (or file mtime as fallback) for `lastmod`
  - Writes `public/sitemap.xml`
- Create `scripts/generate-llms-txt.ts` doing the same for `public/llms.txt`
- Wire `predev` + `prebuild` hooks in `package.json`

Result: drop a new `.html` blog file → sitemap and llms.txt update automatically on next build.

### 2. Blog post metadata upgrade
Currently `BlogPost.tsx` extracts title/excerpt with regex and has no dates, authors, or images in JSON-LD.

- Add a small frontmatter convention in blog `.html` files via `<meta>` tags in `<head>` (`date`, `author`, `image`, `description`, `keywords`)
- Parse them in `BlogPost.tsx` and feed into:
  - `<SEO>` description + image (per-post OG image instead of sitewide default)
  - `Article` JSON-LD with `datePublished`, `dateModified`, `image`, `keywords`
- Add `BreadcrumbList` JSON-LD (Home → Blog → Post)
- Compute reading time and inject it into the article header

### 3. Clean up `index.html` head
- Remove the stale `<!-- TODO: Update og:title -->` comment
- Remove `<meta name="twitter:site" content="@Lovable">` (wrong handle) or replace with your real handle / delete
- Add `og:url`, `og:site_name`, `og:locale` (en_CA)
- Add `<link rel="canonical" href="https://themetriclab.ca/">`
- Replace `logo: favicon.ico` references with a real 512×512 PNG logo URL (Google requires ≥112px; favicon often fails Rich Results)

### 4. Per-page JSON-LD on key routes
- `Services.tsx`: `ItemList` of services
- `ServiceDetail.tsx`: already has `Service` — add `Offer` + `AggregateRating` placeholders only if you have real data (skip if not)
- `Contact.tsx`: `ContactPage` + `LocalBusiness` (since you serve Canada — adds local SEO signal)
- `About.tsx`: `AboutPage`

### 5. Image SEO sweep
- Audit every `<img>` for descriptive `alt` (not "logo", not empty unless decorative)
- Add `width` / `height` attributes to prevent CLS
- Add `loading="lazy"` to below-fold images, `fetchpriority="high"` to LCP image
- Convert blog post `<img>` references (if any) to use the same pattern

### 6. Internal linking
- Add a "Related posts" section at the bottom of each blog post (3 posts, same-category or recent) — boosts crawl depth and average session
- Add contextual links from service pages → relevant blog posts and vice versa

### 7. Performance signals (LCP/CLS/INP)
- Preload Space Grotesk font with `<link rel="preload" as="font" crossorigin>`
- Lazy-load Three.js hero background (dynamic import) so it doesn't block LCP
- Add `loading="lazy"` + `decoding="async"` to non-hero images

### 8. Verification + monitoring
- Submit updated sitemap to Google Search Console (already connected) after deploy
- Add Bing Webmaster Tools verification meta tag (optional, takes 30 sec)

---

### Technical notes
- Sitemap script uses `globSync` from `fs` (node 22) — no new deps
- Frontmatter parsing stays regex-based (same approach as current `BlogPost.tsx`)
- LocalBusiness schema needs: legal name, address (or "service area" if no physical office), phone, hours — will use what's in the footer / contact page
- All changes are additive; no breaking changes to routing or component APIs

### Out of scope (mentioned but skipped unless asked)
- SSR / static prerendering (would dramatically improve social previews but requires moving off Vite SPA)
- Per-post OG image generation (large effort — would need to generate 13 images now + 1 per future post)
- Backlink / off-page SEO work
