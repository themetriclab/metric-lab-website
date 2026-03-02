import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";


const postModules = import.meta.glob("../content/blog/*.html", { as: "raw", eager: true });

const posts = Object.entries(postModules).map(([path, html]) => {
  const slug = path.split("/").pop()?.replace(".html", "") ?? "post";

  // Very simple title guess: first <h1>...</h1>
  const h1 = (html.match(/<h1[^>]*>(.*?)<\/h1>/i) || [])[1] || slug.replace(/-/g, " ");
  const title = h1.replace(/<[^>]+>/g, "").trim();

  // Very simple excerpt: first <p>...</p>
  const p1 = (html.match(/<p[^>]*>(.*?)<\/p>/i) || [])[1] || "";
  const excerpt = p1.replace(/<[^>]+>/g, "").trim();

  return {
    slug,
    title,
    excerpt,
    date: "",       // optional: you can add later
    readTime: "",   // optional: you can add later
    category: "Blog",
  };
});

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-24">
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

          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">No posts yet — check back soon!</p>
          </div>
        </div>
      </section>
    </div>
  );
}
