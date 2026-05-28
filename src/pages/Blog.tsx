import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import SEO from "@/components/SEO";
import manifest from "@/content/blog/manifest.json";

interface Post {
  slug: string;
  title: string;
  excerpt: string;
  image: string | null;
  date: string;
  addedAt?: string;
  topic?: string;
}

const sorted = (manifest as Post[])
  .slice()
  .sort((a, b) => {
    const aTime = new Date(a.addedAt || a.date).getTime();
    const bTime = new Date(b.addedAt || b.date).getTime();
    return bTime - aTime || a.slug.localeCompare(b.slug);
  });

// Ensure no two cards share the same cover image. The newest post keeps
// the shared URL; older duplicates fall back to the branded gradient cover.
const seenImages = new Set<string>();
const posts: Post[] = sorted.map((p) => {
  if (!p.image) return p;
  if (seenImages.has(p.image)) return { ...p, image: null };
  seenImages.add(p.image);
  return p;
});

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const readingTime = (excerpt: string) => {
  const m = excerpt.match(/(\d+)\s*minute/i);
  return m ? `${m[1]} min read` : null;
};

function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const time = readingTime(post.excerpt);
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = post.image && !imgFailed;
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card/70 hover:shadow-[0_20px_50px_-20px_hsl(var(--primary)/0.4)]"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
        {showImage ? (
          <img
            src={post.image!}
            alt={post.title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-primary/30 via-accent/15 to-background">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 30%, hsl(var(--primary)/0.5), transparent 45%), radial-gradient(circle at 80% 70%, hsl(var(--accent)/0.4), transparent 50%)",
              }}
            />
            <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
              <Sparkles className="h-8 w-8 text-primary/80" />
              <span className="font-heading text-lg font-semibold text-foreground/90 line-clamp-2">
                {post.topic || "The Metric Lab"}
              </span>
            </div>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
        {post.topic && (
          <span className="absolute left-4 top-4 rounded-full border border-primary/30 bg-background/70 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary backdrop-blur-md">
            {post.topic}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
          <time dateTime={post.date}>{fmt(post.date)}</time>
          {time && (
            <>
              <span className="opacity-50">·</span>
              <span>{time}</span>
            </>
          )}
        </div>

        <h3
          className={`font-heading font-semibold text-foreground transition-colors group-hover:text-primary ${
            featured ? "text-2xl leading-snug" : "text-xl leading-snug"
          } line-clamp-2`}
        >
          {post.title}
        </h3>

        {post.excerpt && (
          <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
            {post.excerpt}
          </p>
        )}

        <div className="mt-auto flex items-center gap-2 pt-6 text-sm font-medium text-primary">
          Read article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

const TOPIC_ORDER = [
  "AI Receptionists",
  "AI Agents",
  "AI Automation",
  "Generative AI",
  "AI for Business",
  "Learning & Resources",
  "AI Insights",
];

export default function BlogPage() {
  const featured = posts.slice(0, 3);
  const rest = posts.slice(3);

  const grouped = rest.reduce<Record<string, Post[]>>((acc, p) => {
    const t = p.topic || "AI Insights";
    (acc[t] ||= []).push(p);
    return acc;
  }, {});

  const topics = Object.keys(grouped).sort((a, b) => {
    const ai = TOPIC_ORDER.indexOf(a);
    const bi = TOPIC_ORDER.indexOf(b);
    if (ai === -1 && bi === -1) return grouped[b].length - grouped[a].length;
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });

  return (
    <>
      <SEO
        title="Blog — AI Automation Insights | The Metric Lab"
        description="Insights on AI automation, AI receptionists, workflow optimization, and practical strategies to help service businesses grow with AI."
        path="/blog"
      />
      <div className="relative min-h-screen pt-24">
        <AISwarmBackground />
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-16 max-w-3xl"
            >
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-primary">
                The Metric Lab Journal
              </p>
              <h1 className="mb-6 font-heading text-5xl font-bold text-foreground md:text-6xl">
                <span className="gradient-text">Blog</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Insights on AI automation, workflow optimization, and strategies to help your business grow.
              </p>
            </motion.div>

            {posts.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-lg text-muted-foreground">No posts yet — check back soon!</p>
              </div>
            ) : (
              <>
                {featured.length > 0 && (
                  <div className="mb-20">
                    <div className="mb-8 flex items-end justify-between">
                      <h2 className="font-heading text-2xl font-semibold text-foreground md:text-3xl">
                        Latest
                      </h2>
                      <span className="text-xs uppercase tracking-wider text-muted-foreground">
                        Most recent
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                      {featured.map((post, i) => (
                        <motion.div
                          key={post.slug}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.08, duration: 0.5 }}
                          className="h-full"
                        >
                          <PostCard post={post} featured />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {topics.map((topic) => (
                  <div key={topic} className="mb-20 last:mb-0">
                    <div className="mb-8 flex items-end justify-between border-b border-border/60 pb-4">
                      <h2 className="font-heading text-2xl font-semibold text-foreground md:text-3xl">
                        {topic}
                      </h2>
                      <span className="rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs text-muted-foreground">
                        {grouped[topic].length} {grouped[topic].length === 1 ? "post" : "posts"}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                      {grouped[topic].map((post, i) => (
                        <motion.div
                          key={post.slug}
                          initial={{ opacity: 0, y: 24 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ delay: i * 0.05, duration: 0.45 }}
                          className="h-full"
                        >
                          <PostCard post={post} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
