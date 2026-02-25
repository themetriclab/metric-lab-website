import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";


const posts = [
  {
    slug: "ai-receptionist-benefits",
    title: "Why Every Business Needs an AI Receptionist in 2026",
    excerpt: "Discover how AI receptionists are revolutionizing customer service — answering calls 24/7, booking appointments, and never missing a lead.",
    date: "Feb 12, 2026",
    readTime: "5 min",
    category: "AI Automation",
  },
  {
    slug: "workflow-automation-guide",
    title: "The Complete Guide to Workflow Automation for Small Businesses",
    excerpt: "Learn how to automate scheduling, reminders, follow-ups, and payments to eliminate manual work and reduce costly mistakes.",
    date: "Feb 5, 2026",
    readTime: "7 min",
    category: "Workflow",
  },
  {
    slug: "lead-intake-automation",
    title: "How Automated Lead Intake Can Double Your Conversion Rate",
    excerpt: "Faster response times mean higher conversions. See how automated lead capture sends prospects straight to your CRM instantly.",
    date: "Jan 28, 2026",
    readTime: "6 min",
    category: "Lead Generation",
  },
  {
    slug: "ai-chatbot-vs-live-chat",
    title: "AI Chatbot vs Live Chat: Which Is Right for Your Website?",
    excerpt: "Compare the pros and cons of AI chatbots and live chat support — and learn why a smart hybrid approach wins every time.",
    date: "Jan 20, 2026",
    readTime: "5 min",
    category: "AI Chatbots",
  },
  {
    slug: "outbound-ai-outreach",
    title: "AI-Powered Outreach: Automating Email & Text Campaigns That Convert",
    excerpt: "How to use AI-driven messaging to contact prospects instantly, personalize every interaction, and follow up automatically.",
    date: "Jan 10, 2026",
    readTime: "8 min",
    category: "Outreach",
  },
  {
    slug: "custom-ai-builds",
    title: "When Off-the-Shelf Isn't Enough: The Case for Custom AI Builds",
    excerpt: "From internal ops to outbound calling agents — learn when it makes sense to invest in a fully tailored AI system for your business.",
    date: "Dec 28, 2025",
    readTime: "6 min",
    category: "Custom Builds",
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
              Insights on AI automation, workflow optimization, and strategies to help your business grow.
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
