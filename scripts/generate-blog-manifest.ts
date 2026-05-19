// Runs before `vite dev` and `vite build`.
// Scans src/content/blog/*.html and writes src/content/blog/manifest.json
// with { slug, title, excerpt, image, date } for each post — used for
// Article JSON-LD (datePublished/dateModified), visible publish dates,
// and the Related Posts module.

import { readdirSync, readFileSync, statSync, writeFileSync } from "fs";
import { resolve } from "path";

const blogDir = resolve("src/content/blog");

interface BlogManifestEntry {
  slug: string;
  title: string;
  excerpt: string;
  image: string | null;
  date: string; // ISO date (YYYY-MM-DD)
}

const entries: BlogManifestEntry[] = readdirSync(blogDir)
  .filter((f) => f.endsWith(".html"))
  .map((file) => {
    const slug = file.replace(/\.html$/, "");
    const raw = readFileSync(resolve(blogDir, file), "utf8");
    const stat = statSync(resolve(blogDir, file));

    const titleMatch = raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const title = (titleMatch?.[1] || slug.replace(/-/g, " "))
      .replace(/<[^>]+>/g, "")
      .trim();

    const pMatch = raw.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const excerpt = (pMatch?.[1] || "")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 200);

    const imgMatch = raw.match(/<img[^>]+src=["']([^"']+)["']/i);
    const image = imgMatch?.[1] ?? null;

    // Prefer explicit <meta name="date"> if present, else file mtime.
    const metaDate = raw.match(/<meta\s+name=["']date["']\s+content=["']([^"']+)["']/i);
    const date = (metaDate?.[1] || stat.mtime.toISOString()).slice(0, 10);

    return { slug, title, excerpt, image, date };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

writeFileSync(
  resolve("src/content/blog/manifest.json"),
  JSON.stringify(entries, null, 2) + "\n",
);
console.log(`blog manifest.json written (${entries.length} posts)`);