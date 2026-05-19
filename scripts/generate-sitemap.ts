// Runs before `vite dev` and `vite build` (predev/prebuild hooks).
// Writes public/sitemap.xml from static routes + blog post files on disk.

import { readdirSync, statSync, writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://themetriclab.ca";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const staticEntries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/services/ai-receptionist", changefreq: "monthly", priority: "0.8" },
  { path: "/services/workflow-automation", changefreq: "monthly", priority: "0.8" },
  { path: "/services/lead-intake", changefreq: "monthly", priority: "0.8" },
  { path: "/services/custom-ai-builds", changefreq: "monthly", priority: "0.8" },
  { path: "/services/lead-outreach", changefreq: "monthly", priority: "0.8" },
  { path: "/integrations", changefreq: "monthly", priority: "0.8" },
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.9" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
];

const blogDir = resolve("src/content/blog");
const blogEntries: SitemapEntry[] = readdirSync(blogDir)
  .filter((f) => f.endsWith(".html"))
  .map((file) => {
    const slug = file.replace(/\.html$/, "");
    const stat = statSync(resolve(blogDir, file));
    return {
      path: `/blog/${slug}`,
      lastmod: stat.mtime.toISOString().slice(0, 10),
      changefreq: "monthly" as const,
      priority: "0.7",
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

const entries: SitemapEntry[] = [...staticEntries, ...blogEntries];

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
console.log(`sitemap.xml written (${entries.length} entries)`);