import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Phone, Workflow, UserCheck, Wrench, MessageSquare, Mail, ArrowRight, CheckCircle } from "lucide-react";
import { GradientButton } from "@/components/ui/gradient-button";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import { GlowingEffect } from "@/components/ui/glowing-effect";

const services = [
  {
    icon: Phone,
    title: "AI Receptionist & Call Handling",
    description: "An AI receptionist that answers instantly 24/7, handles customer questions, books appointments, qualifies leads, routes calls, and blocks spam — saving you money and ensuring no leads are ever missed.",
    features: [
      "24/7 instant call answering",
      "Appointment booking & scheduling",
      "Lead qualification & routing",
      "Spam call blocking",
      "Custom greeting & scripts",
      "Call summaries & transcripts",
    ],
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Automate your scheduling, reminders, follow-ups, payments, onboarding, and internal alerts so your operations run themselves. Cut down on manual work, prevent mistakes, and reduce no-shows.",
    features: [
      "Automated scheduling & reminders",
      "Payment processing workflows",
      "Client onboarding sequences",
      "Internal team alerts",
      "Follow-up automation",
      "Error prevention & logging",
    ],
  },
  {
    icon: UserCheck,
    title: "Lead Intake Automation",
    description: "Capture every lead instantly with automated intake that collects required details and sends them straight to your CRM, email, phone, or booking system. Faster responses mean higher conversions.",
    features: [
      "Instant lead capture forms",
      "CRM & email integration",
      "Auto-assignment to team members",
      "Custom intake questionnaires",
      "Real-time notifications",
      "Lead scoring & prioritization",
    ],
  },
  {
    icon: Wrench,
    title: "Custom AI Builds",
    description: "We build fully tailored AI systems — from internal operations and client communication to complex multi-step processes or even outbound calling AI agents. Custom automation removes bottlenecks and lowers labor costs.",
    features: [
      "Fully tailored AI solutions",
      "Multi-step process automation",
      "Outbound AI calling agents",
      "Internal operations tools",
      "API & system integrations",
      "Ongoing support & iteration",
    ],
  },
  {
    icon: MessageSquare,
    title: "AI Website Chatbot",
    description: "Give your website a smart 24/7 AI chatbot that instantly answers questions, guides visitors, qualifies leads, books appointments, and connects to your real data — fully custom and integrated with your tools.",
    features: [
      "24/7 visitor engagement",
      "Lead qualification & capture",
      "Appointment booking via chat",
      "Custom knowledge base training",
      "Multi-language support",
      "Analytics & conversation insights",
    ],
  },
  {
    icon: Mail,
    title: "AI-Powered Lead Outreach",
    description: "Automate your email and text outreach using AI-driven messages that contact prospects instantly, personalize every interaction, and follow up automatically — nurturing warm leads without manual effort.",
    features: [
      "Personalized AI-driven messaging",
      "Automated email & SMS sequences",
      "Smart follow-up scheduling",
      "A/B testing & optimization",
      "CRM integration & tracking",
      "Warm lead nurturing flows",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-24 relative">
      <AISwarmBackground />

      {/* Hero */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium mb-6">
              Our Services
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              AI Solutions That{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Work For You
              </span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From AI receptionists to custom automation builds, we create intelligent systems
              that save time, reduce costs, and help your business operate at its best — 24/7.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 bg-background relative z-10">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, i) => {
              const Icon = service.icon;
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={service.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 lg:gap-16 items-center`}
                >
                  {/* Info side */}
                  <div className="flex-1 space-y-6">
                    <div className="inline-flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-foreground">{service.title}</h2>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {service.description}
                    </p>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 whitespace-nowrap text-primary hover:text-primary/80 font-medium transition-colors"
                    >
                      Get Started <ArrowRight className="w-4 h-4 shrink-0" />
                    </Link>
                  </div>

                  {/* Features card */}
                  <div className="flex-1 w-full">
                    <div className="relative rounded-2xl border border-white/10 bg-card/50 backdrop-blur-sm p-8">
                      <GlowingEffect spread={60} glow={true} disabled={false} proximity={100} borderWidth={1.5} />
                      <h3 className="text-lg font-semibold text-foreground mb-5">What's Included</h3>
                      <ul className="space-y-3">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background relative z-10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Not Sure Which Service Is Right?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Book a free consultation and we'll help you identify the best AI solutions for your business.
            </p>
            <GradientButton asChild>
              <Link to="/contact" className="inline-flex items-center gap-2 whitespace-nowrap">
                Contact Us <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </GradientButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
