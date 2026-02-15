import { motion } from "framer-motion";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const posts = [
  {
    slug: "future-of-ai-agents",
    title: "The Future of AI Agents in Enterprise",
    excerpt: "How autonomous AI agents are reshaping business operations and what it means for the next decade.",
    date: "Feb 10, 2026",
    readTime: "5 min",
    category: "AI Trends",
  },
  {
    slug: "automation-roi",
    title: "Measuring ROI on AI Automation",
    excerpt: "A practical framework for calculating the return on investment from AI-powered automation projects.",
    date: "Jan 28, 2026",
    readTime: "7 min",
    category: "Strategy",
  },
  {
    slug: "building-custom-agents",
    title: "Building Custom AI Agents: A Technical Overview",
    excerpt: "Under the hood of our agent architecture — from LLM orchestration to tool-calling patterns.",
    date: "Jan 15, 2026",
    readTime: "10 min",
    category: "Engineering",
  },
  {
    slug: "ai-customer-support",
    title: "AI-Powered Customer Support That Actually Works",
    excerpt: "Lessons learned deploying AI agents for customer-facing workflows across 20+ companies.",
    date: "Jan 5, 2026",
    readTime: "6 min",
    category: "Case Study",
  },
  {
    slug: "data-pipeline-automation",
    title: "Automating Data Pipelines with Intelligent Agents",
    excerpt: "How we reduced data processing time by 90% for a Fortune 500 client using AI orchestration.",
    date: "Dec 20, 2025",
    readTime: "8 min",
    category: "Case Study",
  },
  {
    slug: "ethical-ai-automation",
    title: "Ethics in AI Automation: Our Approach",
    excerpt: "Building responsible AI systems that are transparent, fair, and aligned with human values.",
    date: "Dec 10, 2025",
    readTime: "4 min",
    category: "Company",
  },
];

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
              Insights on AI agents, automation, and the future of work from our team.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <motion.article
                key={post.slug}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="glass-card rounded-xl p-6 flex flex-col hover:border-primary/30 transition-colors group cursor-pointer"
              >
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
                    {post.category}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
