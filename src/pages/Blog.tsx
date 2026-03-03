import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ShineBorder from "../components/ui/shine-border";
import { Calendar, Clock } from "lucide-react";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";

const postModules = import.meta.glob("../content/blog/*.html", { as: "raw", eager: true });

const posts = Object.entries(postModules).map(([path, html]) => {
  const slug = path.split("/").pop()?.replace(".html", "") ?? "post";

  const h1 = (html.match(/<h1[^>]*>(.*?)<\/h1>/i) || [])[1] || slug.replace(/-/g, " ");
  const title = h1.replace(/<[^>]+>/g, "").trim();

  const p1 = (html.match(/<p[^>]*>(.*?)<\/p>/i) || [])[1] || "";
  const excerpt = p1.replace(/<[^>]+>/g, "").trim();

  return {
    slug,
    title,
    excerpt,
    date: "",
    readTime: "",
    category: "Blog",
  };
});

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-24 relative">
      <AISwarmBackground />
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-foreground mb-6">
              <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Insights on AI automation, workflow optimization, and strategies to help your business grow.
            </p>
          </motion.div>

          {posts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">No posts yet — check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((post, i) => (
                <Link key={post.slug} to={`/blog/${post.slug}`} className="block">
                  <motion.div
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                  >
                    <ShineBorder className="hover:bg-white/10 transition">
                      <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">
                        {post.title}
                      </h2>

                      {post.excerpt && (
                        <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                      )}

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {post.date || "—"}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          {post.readTime || "—"}
                        </span>
                      </div>
                    </ShineBorder>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
