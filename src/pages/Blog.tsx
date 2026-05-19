import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ShineBorder from "../components/ui/shine-border";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import SEO from "@/components/SEO";
import manifest from "@/content/blog/manifest.json";

const posts = (manifest as Array<{
  slug: string;
  title: string;
  excerpt: string;
  date: string;
}>);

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
    <>
    <SEO
      title="Blog — AI Automation Insights | The Metric Lab"
      description="Insights on AI automation, AI receptionists, workflow optimization, and practical strategies to help service businesses grow with AI."
      path="/blog"
    />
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
                      <p className="text-xs text-muted-foreground mb-2">
                        <time dateTime={post.date}>
                          {new Date(post.date).toLocaleDateString("en-CA", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </time>
                      </p>

                      {post.excerpt && (
                        <p className="text-muted-foreground">{post.excerpt}</p>
                      )}
                    </ShineBorder>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
    </>
  );
}
