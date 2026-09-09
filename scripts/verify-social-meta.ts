/**
 * Verify OG/Twitter/canonical meta tags on the deployed site.
 *
 * Usage:
 *   bunx tsx scripts/verify-social-meta.ts
 *   bunx tsx scripts/verify-social-meta.ts --base https://themetriclab.lovable.app
 *
 * Exit code 0 = all routes pass, 1 = at least one failure.
 *
 * Each route is prerendered at build time (scripts/prerender-meta.ts) with its
 * own title/description/canonical/og/twitter tags, so this script asserts the
 * PER-ROUTE values, not a shared baseline.
 */

import { SITE_URL, staticRoutePaths, seoFor, serviceSeo } from "../src/seo/routes";
import { services } from "../src/data/services";
import manifest from "../src/content/blog/manifest.json";

const DEFAULT_BASE = SITE_URL;
const args = process.argv.slice(2);
const baseIdx = args.indexOf("--base");
const BASE = baseIdx >= 0 ? args[baseIdx + 1] : DEFAULT_BASE;

type Expectation = {
  path: string;
  // Substring matches (case-insensitive). Use null to require presence only.
  title?: string | null;
  description?: string | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  ogImage?: string | null;
  ogType?: string | null;
  twitterCard?: string | null;
  twitterTitle?: string | null;
  twitterDescription?: string | null;
  twitterImage?: string | null;
  canonical?: string | null;
};

function expectationFor(meta: { title: string; description: string; path: string; type?: string }): Expectation {
  return {
    path: meta.path,
    title: meta.title,
    description: meta.description.slice(0, 60),
    ogTitle: meta.title,
    ogDescription: meta.description.slice(0, 60),
    ogImage: "https://",
    ogType: meta.type ?? "website",
    twitterCard: "summary_large_image",
    twitterTitle: meta.title,
    twitterDescription: meta.description.slice(0, 60),
    twitterImage: "https://",
    canonical: `${SITE_URL}${meta.path}`,
  };
}

const ROUTES: Expectation[] = [
  ...staticRoutePaths.map((p) => expectationFor(seoFor(p))),
  ...services.map((s) => expectationFor(serviceSeo(s))),
  ...(manifest as { slug: string; title: string }[]).slice(0, 3).map((post) =>
    expectationFor({
      title: `${post.title} | The Metric Lab`,
      description: "",
      path: `/blog/${post.slug}`,
      type: "article",
    })
  ),
];

const BASELINE: Partial<Expectation> = {};

function decode(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function pick(html: string, regex: RegExp): string | null {
  const m = html.match(regex);
  return m ? decode(m[1].trim()) : null;
}

function parseHead(html: string) {
  const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  const head = headMatch ? headMatch[1] : html;
  return {
    title: pick(head, /<title[^>]*>([\s\S]*?)<\/title>/i),
    description: pick(head, /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i),
    ogTitle: pick(head, /<meta\s+property=["']og:title["']\s+content=["']([^"']*)["']/i),
    ogDescription: pick(head, /<meta\s+property=["']og:description["']\s+content=["']([^"']*)["']/i),
    ogImage: pick(head, /<meta\s+property=["']og:image["']\s+content=["']([^"']*)["']/i),
    ogType: pick(head, /<meta\s+property=["']og:type["']\s+content=["']([^"']*)["']/i),
    twitterCard: pick(head, /<meta\s+name=["']twitter:card["']\s+content=["']([^"']*)["']/i),
    twitterTitle: pick(head, /<meta\s+name=["']twitter:title["']\s+content=["']([^"']*)["']/i),
    twitterDescription: pick(head, /<meta\s+name=["']twitter:description["']\s+content=["']([^"']*)["']/i),
    twitterImage: pick(head, /<meta\s+name=["']twitter:image["']\s+content=["']([^"']*)["']/i),
    canonical: pick(head, /<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i),
  };
}

type Found = ReturnType<typeof parseHead>;

function check(field: keyof Found, actual: string | null, expected: string | null | undefined) {
  if (expected === undefined) return null;
  if (expected === null) {
    return actual ? null : { field, reason: "missing (required to be present)" };
  }
  if (!actual) return { field, reason: `missing — expected to contain "${expected}"` };
  if (!actual.toLowerCase().includes(expected.toLowerCase())) {
    return { field, reason: `"${actual}" does not contain "${expected}"` };
  }
  return null;
}

async function verifyRoute(route: Expectation) {
  const url = `${BASE}${route.path}`;
  const expectations: Expectation = { ...BASELINE, ...route, path: route.path };
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "MetricLab-SocialMetaVerifier/1.0" },
      redirect: "follow",
    });
    if (!res.ok) {
      return { url, ok: false, errors: [{ field: "http" as const, reason: `HTTP ${res.status}` }], found: null };
    }
    const html = await res.text();
    const found = parseHead(html);
    const fields: (keyof Found)[] = [
      "title", "description",
      "ogTitle", "ogDescription", "ogImage", "ogType",
      "twitterCard", "twitterTitle", "twitterDescription", "twitterImage",
      "canonical",
    ];
    const errors = fields
      .map((f) => check(f, found[f], expectations[f as keyof Expectation] as string | null | undefined))
      .filter((e): e is { field: keyof Found; reason: string } => e !== null);
    return { url, ok: errors.length === 0, errors, found };
  } catch (err) {
    return {
      url,
      ok: false,
      errors: [{ field: "fetch" as const, reason: (err as Error).message }],
      found: null,
    };
  }
}

(async () => {
  console.log(`\nVerifying social meta tags on ${BASE}\n${"=".repeat(60)}`);
  const results = await Promise.all(ROUTES.map(verifyRoute));
  let failed = 0;
  for (const r of results) {
    if (r.ok) {
      console.log(`✅ ${r.url}`);
    } else {
      failed++;
      console.log(`❌ ${r.url}`);
      for (const e of r.errors) console.log(`     - ${e.field}: ${e.reason}`);
    }
  }
  console.log(`${"=".repeat(60)}\n${results.length - failed}/${results.length} routes passed`);
  process.exit(failed > 0 ? 1 : 0);
})();