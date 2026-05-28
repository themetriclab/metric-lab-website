// Runs before `vite dev` and `vite build`.
// Scans src/content/blog/*.html and writes src/content/blog/manifest.json
// with { slug, title, excerpt, image, date } for each post — used for
// Article JSON-LD (datePublished/dateModified), visible publish dates,
// and the Related Posts module.

import { execSync } from "child_process";
import { readdirSync, readFileSync, statSync, writeFileSync } from "fs";
import { resolve } from "path";

const blogDir = resolve("src/content/blog");

interface BlogManifestEntry {
  slug: string;
  title: string;
  excerpt: string;
  image: string | null;
  date: string; // ISO date (YYYY-MM-DD)
  addedAt: string; // Full ISO timestamp for stable newest-first sorting
  topic: string;
}

function gitFirstCommitDate(filePath: string): string | null {
  try {
    const out = execSync(
      `git log --diff-filter=A --follow --format=%aI -- "${filePath}"`,
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    if (!out) return null;
    const lines = out.split("\n").filter(Boolean);
    return lines[lines.length - 1] || null;
  } catch {
    return null;
  }
}

function inferTopic(slug: string, title: string): string {
  const s = `${slug} ${title}`.toLowerCase();
  if (s.includes("receptionist")) return "AI Receptionists";
  if (s.includes("generative")) return "Generative AI";
  if (
    s.includes("agent") ||
    s.includes("orchestrator") ||
    s.includes("hugging-face") ||
    s.includes("hugging face")
  )
    return "AI Agents";
  if (
    s.includes("financial") ||
    s.includes("services-company") ||
    s.includes("services company")
  )
    return "AI for Business";
  if (s.includes("bootcamp") || s.includes("course")) return "Learning & Resources";
  if (s.includes("automation") || s.includes("roi")) return "AI Automation";
  return "AI Insights";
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

    // Use the GitHub/Git-added timestamp first so newest committed posts sort first.
    const metaDate = raw.match(/<meta\s+name=["']date["']\s+content=["']([^"']+)["']/i);
    const gitDate = gitFirstCommitDate(resolve(blogDir, file));
    const addedAt = gitDate || metaDate?.[1] || stat.mtime.toISOString();
    const date = addedAt.slice(0, 10);
    const topic = inferTopic(slug, title);

    return { slug, title, excerpt, image, date, addedAt, topic };
  })
  .sort((a, b) => {
    const byAddedAt = new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
    return byAddedAt || a.slug.localeCompare(b.slug);
  });

writeFileSync(
  resolve("src/content/blog/manifest.json"),
  JSON.stringify(entries, null, 2) + "\n",
);
console.log(`blog manifest.json written (${entries.length} posts)`);