import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Phone, Workflow, UserCheck, Wrench, MessageSquare, Mail, ArrowRight, Sparkles, Shield, TrendingUp, Star } from "lucide-react";
import { TubesBackground } from "@/components/ui/neon-flow";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import AutomationShowcase from "@/components/automations/AutomationShowcase";

function AnimatedCounter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = Math.round(eased * end);
      setCount(current);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const services = [
  {
    icon: Phone,
    title: "AI Receptionist & Call Handling",
    description: "An AI receptionist that answers instantly 24/7, handles customer questions, books appointments, qualifies leads, routes calls, and blocks spam — saving you money and ensuring no leads are ever missed.",
    cta: "Learn More",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Automate your scheduling, reminders, follow-ups, payments, onboarding, and internal alerts so your operations run themselves. Cut down on manual work, prevent mistakes, and reduce no-shows.",
    cta: "Automate This",
  },
  {
    icon: UserCheck,
    title: "Lead Intake Automation",
    description: "Capture every lead instantly with automated intake that collects required details and sends them straight to your CRM, email, phone, or booking system. Faster responses mean higher conversions.",
    cta: "Capture More Leads",
  },
  {
    icon: Wrench,
    title: "Custom AI Builds",
    description: "We build fully tailored AI systems — from internal operations and client communication to complex multi-step processes or even outbound calling AI agents. Custom automation removes bottlenecks and lowers labor costs.",
    cta: "Build Something Custom",
  },
  {
    icon: MessageSquare,
    title: "AI Website Chatbot",
    description: "Give your website a smart 24/7 AI chatbot that instantly answers questions, guides visitors, qualifies leads, books appointments, and connects to your real data — fully custom and integrated with your tools.",
    cta: "Add a Chatbot",
  },
  {
    icon: Mail,
    title: "AI-Powered Lead Outreach",
    description: "Automate your email and text outreach using AI-driven messages that contact prospects instantly, personalize every interaction, and follow up automatically — nurturing warm leads without manual effort.",
    cta: "Explore Outreach",
  },
];

const reviews = [
  {
    name: "James Harrington",
    business: "Harrington Plumbing & Heating",
    review: "We were losing calls left and right during busy seasons. Since The Metric Lab set up our AI receptionist, every single call gets answered and leads go straight into our system. We've booked 30% more jobs without hiring anyone new.",
    initials: "JH",
  },
  {
    name: "Sarah Mitchell",
    business: "Mitchell Electrical Services",
    review: "The automated follow-ups and lead intake have been a game changer. Before, we'd forget to chase up quotes — now the AI handles it all. Our close rate has nearly doubled and the team can focus on the actual work.",
    initials: "SM",
  },
  {
    name: "Dan Cooper",
    business: "Cooper Roofing & Exteriors",
    review: "I was skeptical about AI, but these guys built something completely tailored to how we operate. From the chatbot on our website to the automated scheduling, it just works. Best investment we've made this year.",
    initials: "DC",
  },
];

const stats = [
  { value: 50, suffix: "+", label: "AI Workflows Automated" },
  { value: 1000, suffix: "+ hrs", label: "Saved for Clients" },
  { value: 10, suffix: "+", label: "Industries Served" },
  { value: 24, suffix: "/7", label: "Industry-trained AI Responses" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <TubesBackground className="absolute inset-0" enableClickInteraction>
          <div className="flex items-center justify-center h-full px-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center max-w-4xl"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">AI-Powered Automation</span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-6 leading-tight">
                AI Automations That
                <br />
                <span className="gradient-text">Work While You Sleep</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                The Metric Lab builds custom AI automation and workflow systems that help businesses save time, reduce costs, and operate more efficiently.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-heading font-semibold hover:opacity-90 transition-opacity glow-blue"
                >
                  Explore AI Solutions <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg glass-card text-foreground font-heading font-medium hover:border-primary/50 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          </div>
        </TubesBackground>
      </section>

      {/* Stats */}
      <section className="py-20 border-y border-border bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-heading font-bold gradient-text mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Everything You Need to <span className="gradient-text">Automate, Streamline, and Grow</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From AI receptionists to custom automation builds — we handle everything so you can focus on growing your business.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative rounded-xl group flex flex-col"
              >
                <GlowingEffect
                  spread={40}
                  glow
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={2}
                />
                <div className="relative glass-card rounded-xl p-8 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-blue transition-shadow">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-3">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{service.description}</p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-primary hover:underline"
                  >
                    {service.cta} <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Automation Flows Showcase */}

      {/* Reviews */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              What Our <span className="gradient-text">Clients Say</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Real results from real businesses we've helped automate.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {reviews.map((review, i) => (
              <motion.div
                key={review.name}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="glass-card rounded-xl p-8 flex flex-col"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">
                  "{review.review}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-heading font-semibold text-primary">
                    {review.initials}
                  </div>
                  <div>
                    <p className="text-sm font-heading font-semibold text-foreground">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.business}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              See How Your <span className="gradient-text">Automation Could Work</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Explore the visual flow of each AI-powered automation — from trigger to result.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            <AutomationShowcase />
          </motion.div>
        </div>
      </section>
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <Shield className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Transform Your Business with <span className="gradient-text">Proven AI Automation</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Our service is designed to help your business save time, reduce costs, and operate more efficiently using advanced AI automations. From workflow design to full system setup and ongoing optimization, we handle everything — so you can focus on running and growing your business.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-heading font-semibold hover:opacity-90 transition-opacity glow-blue"
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
