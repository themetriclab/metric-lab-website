/**
 * Post-build step: writes one HTML file per route into dist/, each with that
 * route's own <title>, description, canonical, og:*, twitter:* and JSON-LD
 * baked into the static head. Social crawlers don't run JavaScript, so this is
 * what makes per-page share previews work.
 *
 * Run after `vite build` (wired as "postbuild" in package.json).
 */
import fs from "node:fs";
import path from "node:path";
import {
  SITE_URL,
  DEFAULT_IMAGE,
  staticRoutePaths,
  seoFor,
  serviceSeo,
  serviceJsonLd,
  articleJsonLd,
  blogBreadcrumbJsonLd,
  type RouteMeta,
} from "../src/seo/routes";
import { services } from "../src/data/services";

interface ManifestEntry {
  slug: string;
  title: string;
  excerpt: string;
  image: string | null;
  date?: string;
}

const root = process.cwd();
const distDir = path.join(root, "dist");
const indexPath = path.join(distDir, "index.html");

if (!fs.existsSync(indexPath)) {
  console.error("[prerender-meta] dist/index.html not found — run vite build first.");
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexPath, "utf8");

const manifestPath = path.join(root, "src/content/blog/manifest.json");
const manifest: ManifestEntry[] = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  : [];

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

type Entry = RouteMeta & { jsonLd?: unknown[] };

const entries: Entry[] = [];

// Static pages
for (const p of staticRoutePaths) {
  const meta = seoFor(p);
  const jsonLd: unknown[] = [];
  if (p === "/about") {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About The Metric Lab",
      url: `${SITE_URL}/about`,
      mainEntity: {
        "@type": "Organization",
        name: "The Metric Lab",
        url: SITE_URL,
        email: "themetriclab@gmail.com",
        areaServed: "Canada",
      },
    });
  }
  if (p === "/services") {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: services.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/services/${s.slug}`,
        name: s.title,
      })),
    });
  }
  if (p === "/contact") {
    jsonLd.push(
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact The Metric Lab",
        url: `${SITE_URL}/contact`,
      },
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "The Metric Lab",
        url: SITE_URL,
        email: "themetriclab@gmail.com",
        image: `${SITE_URL}/logo-512.png`,
        areaServed: { "@type": "Country", name: "Canada" },
        address: { "@type": "PostalAddress", addressCountry: "CA" },
        priceRange: "$$",
      }
    );
  }
  entries.push({ ...meta, jsonLd });
}

// Service detail pages
for (const s of services) {
  entries.push({ ...serviceSeo(s), jsonLd: [serviceJsonLd(s)] });
}

// Blog posts
for (const post of manifest) {
  const description =
    (post.excerpt || "").trim() ||
    "Insights on AI automation and workflow optimization from The Metric Lab.";
  entries.push({
    title: `${post.title} | The Metric Lab`,
    description: description.slice(0, 200),
    path: `/blog/${post.slug}`,
    type: "article",
    image: post.image || undefined,
    jsonLd: [
      articleJsonLd({
        slug: post.slug,
        title: post.title,
        description,
        image: post.image,
        date: post.date,
      }),
      blogBreadcrumbJsonLd(post.slug, post.title),
    ],
  });
}

function buildHtml(entry: Entry): string {
  const url = `${SITE_URL}${entry.path === "/" ? "/" : entry.path}`;
  const image = entry.image || DEFAULT_IMAGE;
  const type = entry.type || "website";
  const title = esc(entry.title);
  const description = esc(entry.description.replace(/\s+/g, " ").trim());

  let html = baseHtml;

  // Drop existing head tags we are about to replace.
  html = html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name=["']description["'][^>]*>/gi, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>/gi, "")
    .replace(/<meta\s+property=["']og:(title|description|url|type|image)["'][^>]*>/gi, "")
    .replace(/<meta\s+name=["']twitter:(title|description|image|card)["'][^>]*>/gi, "");

  const jsonLdTags = (entry.jsonLd || [])
    .map(
      (d) =>
        `\n    <script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`
    )
    .join("");

  const head = `
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${esc(image)}" />${jsonLdTags}
  `;

  return html.replace(/<\/head>/i, `${head}</head>`);
}

let written = 0;
for (const entry of entries) {
  const html = buildHtml(entry);
  const outDir = entry.path === "/" ? distDir : path.join(distDir, entry.path.replace(/^\//, ""));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
  written++;
}

console.log(`[prerender-meta] wrote ${written} route HTML files into dist/`);
