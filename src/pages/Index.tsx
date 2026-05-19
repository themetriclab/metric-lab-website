import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { Phone, Workflow, UserCheck, Wrench, MessageSquare, Mail, ArrowRight, Sparkles, Shield, TrendingUp } from "lucide-react";
import { PremiumTestimonials } from "@/components/ui/premium-testimonials";
import { LogoMarquee } from "@/components/LogoMarquee";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import AutomationShowcase from "@/components/automations/AutomationShowcase";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { GradientButton } from "@/components/ui/gradient-button";
import AIAdoptionChart from "@/components/AIAdoptionChart";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import SEO from "@/components/SEO";

// Lazy-load the Three.js hero background so the initial paint isn't
// blocked by ~600KB of WebGL/shader code. The fallback keeps the hero
// content interactive immediately; the WebGL layer fades in once loaded.
const TubesBackground = lazy(() =>
  import("@/components/ui/neon-flow").then((m) => ({ default: m.TubesBackground })),
);

function HeroBackgroundFallback({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card/40">
      {children}
    </div>
  );
}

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
    icon: Mail,
    title: "AI-Powered Lead Outreach",
    description: "Automate your email and text outreach using AI-driven messages that contact prospects instantly, personalize every interaction, and follow up automatically — nurturing warm leads without manual effort.",
    cta: "Explore Outreach",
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
    <>
    <SEO
      title="The Metric Lab — AI Receptionist & Workflow Automation"
      description="Custom AI receptionists, voice agents, and workflow automation that capture more leads, book more jobs, and save your team hours every week."
      path="/"
    />
    <div className="min-h-screen relative">
      <AuroraBackground />
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden z-10">
        <Suspense fallback={<HeroBackgroundFallback>{heroContent}</HeroBackgroundFallback>}>
          <TubesBackground className="absolute inset-0" enableClickInteraction>
            {heroContent}
          </TubesBackground>
        </Suspense>
      </section>

      {/* Logo Marquee */}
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

              <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-6 leading-tight animate-float">
                AI Automations That
                <br />
                <span className="gradient-text">Work While You Sleep</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-float-delayed">
                The Metric Lab builds custom AI automation and workflow systems that help businesses save time, reduce costs, and operate more efficiently.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <GradientButton asChild>
                  <Link to="/services" className="inline-flex items-center gap-2 whitespace-nowrap">
                    Explore AI Solutions <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </GradientButton>
                <GradientButton variant="variant" asChild>
                  <Link to="/about" className="gap-2">
                    Learn More
                  </Link>
                </GradientButton>
              </div>
            </motion.div>
          </div>
        </TubesBackground>
      </section>

      {/* Logo Marquee */}
      <section className="relative z-10 py-10 bg-card/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4">
          <LogoMarquee />
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 py-20 border-y border-border bg-card/80 backdrop-blur-sm">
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
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={3500} />
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Adoption Chart */}
      <section className="relative z-10 py-24 bg-background/80 backdrop-blur-sm border-t border-border">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4 animate-float">
              The Rise of <span className="gradient-text">AI in Local Business</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              The data speaks for itself — businesses adopting AI are growing faster than ever.
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            <AIAdoptionChart />
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="relative z-10 py-24 bg-background/80 backdrop-blur-sm overflow-hidden">
        <AISwarmBackground />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4 animate-float">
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
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-3 animate-float">{service.title}</h3>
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
      <section className="relative z-10 py-24 bg-background/80 backdrop-blur-sm border-t border-border">
        <div className="container mx-auto px-4">
          <PremiumTestimonials />
        </div>
      </section>

      <section className="relative z-10 py-24 bg-card/80 backdrop-blur-sm border-t border-border">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4 animate-float">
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
      <section className="relative z-10 py-24 bg-card/80 backdrop-blur-sm border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <Shield className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4 animate-float">
              Transform Your Business with <span className="gradient-text">Proven AI Automation</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Our service is designed to help your business save time, reduce costs, and operate more efficiently using advanced AI automations. From workflow design to full system setup and ongoing optimization, we handle everything — so you can focus on running and growing your business.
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
    </>
  );
}
