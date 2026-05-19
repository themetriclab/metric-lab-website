import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Target, Lightbulb, Users, Award, ArrowRight, Clock, Zap, Shield } from "lucide-react";
import { GradientButton } from "@/components/ui/gradient-button";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import SEO from "@/components/SEO";

const values = [
  { icon: Clock, title: "24/7 Availability", description: "Our AI solutions work around the clock — answering calls, capturing leads, and running workflows while you sleep." },
  { icon: Zap, title: "Efficiency First", description: "We eliminate manual bottlenecks so your team can focus on what matters: growing the business." },
  { icon: Users, title: "Client-Centric", description: "Every automation is custom-built around your specific challenges, goals, and existing systems." },
  { icon: Shield, title: "Proven Results", description: "1,000+ hours saved for clients across 10+ industries with reliable, battle-tested AI workflows." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function AboutPage() {
  return (
    <>
    <SEO
      title="About The Metric Lab — Custom AI Automation Team"
      description="Meet The Metric Lab: a team building custom AI agents and automated workflows that save service businesses hours every week and capture more revenue."
      path="/about"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About The Metric Lab",
        url: "https://themetriclab.ca/about",
        mainEntity: {
          "@type": "Organization",
          name: "The Metric Lab",
          url: "https://themetriclab.ca",
          email: "themetriclab@gmail.com",
          areaServed: "Canada",
        },
      }}
    />
    <div className="min-h-screen pt-24 relative">
      <AISwarmBackground />
      {/* Hero */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-foreground mb-6">
              About <span className="gradient-text">The Metric Lab</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're an AI automation company that helps businesses save time, reduce costs, and scale operations using custom-built AI systems. From AI receptionists to full workflow automation — we handle it all so you can focus on growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} custom={0}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Our <span className="gradient-text">Mission</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  At The Metric Lab, we believe that every business — from local service companies to growing enterprises — should have access to powerful AI automation without the complexity.
                </p>
                <p>
                  We design and build custom AI systems that automate repetitive tasks, streamline communication, and keep your entire operation running smoothly. Whether it's an AI receptionist handling calls 24/7, automated lead intake, or multi-step workflow automation, we tailor everything to fit your business.
                </p>
                <p>
                  Our goal is simple: help you work smarter, respond faster, and grow without adding overhead.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} custom={1}
              className="glass-card rounded-2xl p-8"
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "50+", label: "AI Workflows Automated" },
                  { value: "1,000+", label: "Hours Saved" },
                  { value: "10+", label: "Industries Served" },
                  { value: "24/7", label: "AI Availability" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-3xl font-heading font-bold gradient-text">{stat.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
            className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center"
          >
            Why Choose <span className="gradient-text">The Metric Lab</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                custom={i + 1}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp}
                className="glass-card rounded-xl p-6 text-center"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Ready to <span className="gradient-text">Get Started</span>?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Fill out our quick intake form so we can understand your goals, challenges, and current processes — then we'll design a customized automation strategy that delivers real results.
            </p>
            <GradientButton asChild>
              <Link to="/contact" className="gap-2">
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
            </GradientButton>
          </motion.div>
        </div>
      </section>
    </div>
    </>
  );
}
