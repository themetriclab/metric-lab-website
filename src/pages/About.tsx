import { motion } from "framer-motion";
import { Users, Target, Lightbulb, Award } from "lucide-react";

const values = [
  { icon: Target, title: "Mission-Driven", description: "We exist to make AI accessible and impactful for businesses of every size." },
  { icon: Lightbulb, title: "Innovation First", description: "We stay at the cutting edge, constantly exploring new AI capabilities." },
  { icon: Users, title: "Client-Centric", description: "Every solution is custom-built around your specific challenges and goals." },
  { icon: Award, title: "Excellence", description: "We deliver enterprise-grade quality with startup-level agility and speed." },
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
    <div className="min-h-screen pt-24">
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
              About <span className="gradient-text">Metric Lab</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're a team of AI engineers, data scientists, and automation experts building the next generation of intelligent business systems. Founded with the belief that AI should work for you — not the other way around.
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
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Metric Lab was born from a simple observation: businesses were drowning in repetitive tasks while powerful AI technology sat underutilized in research labs.
                </p>
                <p>
                  We bridge that gap. Our team takes cutting-edge AI models and transforms them into practical, deployable agents that handle real business workflows — from customer support to data analysis, from lead generation to compliance monitoring.
                </p>
                <p>
                  Today, we serve companies across industries, helping them unlock the full potential of AI-powered automation.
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
                  { value: "2022", label: "Founded" },
                  { value: "30+", label: "Team Members" },
                  { value: "100+", label: "Projects Delivered" },
                  { value: "15+", label: "Industries Served" },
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
            Our <span className="gradient-text">Values</span>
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
    </div>
  );
}
