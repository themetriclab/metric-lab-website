import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";


const posts: { slug: string; title: string; excerpt: string; date: string; readTime: string; category: string }[] = [];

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
