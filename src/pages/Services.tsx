import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import { GradientButton } from "@/components/ui/gradient-button";
import { PlatformLogoIcon } from "@/components/PlatformLogos";
import { services } from "@/data/services";
import SEO from "@/components/SEO";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: "easeOut" as const },
  }),
};

function ServiceShowcaseCard({ service, index }: { service: typeof services[0]; index: number }) {
  const Icon = service.icon;

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <Link to={`/services/${service.slug}`} className="group block">
        <div className="relative rounded-3xl border border-white/[0.08] bg-[hsl(220,20%,7%)] overflow-hidden transition-all duration-500 hover:border-primary/30 hover:shadow-[0_0_60px_-15px_hsl(var(--primary)/0.2)]">
          {/* Video background - low opacity */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-[0.07] pointer-events-none"
          >
            <source src={service.video} type="video/mp4" />
          </video>

          {/* Dark overlay on top of video */}
          <div className="absolute inset-0 bg-gradient-to-r from-[hsl(220,20%,7%)]/90 via-[hsl(220,20%,7%)]/70 to-transparent" />

          <div className="relative z-10 flex flex-col lg:flex-row">
            {/* Left side - Main content */}
            <div className="relative flex-1 p-8 md:p-12 overflow-hidden">
              {/* Decorative arcs */}
              <svg className="absolute left-0 bottom-0 w-[320px] h-[320px] opacity-[0.06] pointer-events-none" viewBox="0 0 320 320" fill="none">
                <circle cx="80" cy="240" r="60" stroke="hsl(var(--primary))" strokeWidth="1"/>
                <circle cx="80" cy="240" r="120" stroke="hsl(var(--primary))" strokeWidth="1"/>
                <circle cx="80" cy="240" r="180" stroke="hsl(var(--primary))" strokeWidth="1"/>
                <circle cx="80" cy="240" r="240" stroke="hsl(var(--primary))" strokeWidth="1"/>
              </svg>

              {/* Service icon with glow ring */}
              <div className="relative w-16 h-16 mb-6">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-primary/5 blur-md" />
                <div className="relative w-16 h-16 rounded-full border-2 border-primary/40 bg-background/80 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
              </div>

              {/* Visible title */}
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {service.title}
              </h2>

              {/* Platform logos grid */}
              <div className="grid grid-cols-4 gap-3 my-6 max-w-[320px]">
                {service.platforms.slice(0, 7).map((platform) => (
                  <div
                    key={platform}
                    className="aspect-square rounded-xl border border-white/[0.08] bg-white/[0.03] flex items-center justify-center hover:border-white/20 hover:bg-white/[0.06] transition-all duration-300"
                  >
                    <PlatformLogoIcon name={platform} className="w-8 h-8" />
                  </div>
                ))}
                <div className="aspect-square rounded-xl border border-dashed border-primary/20 bg-primary/[0.03] flex items-center justify-center">
                  <span className="text-xs font-medium text-primary">+more</span>
                </div>
              </div>

              {/* Tagline & description */}
              <h3 className="text-lg font-semibold text-primary/90 mb-2">
                {service.tagline}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
                {service.description}
              </p>
            </div>

            {/* Right side - Video preview panel */}
            <div className="relative lg:w-[340px] xl:w-[380px] shrink-0 p-4 lg:p-6">
              <div className="relative h-full min-h-[280px] rounded-2xl overflow-hidden border border-white/[0.06]">
                {/* Video in the panel */}
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                >
                  <source src={service.video} type="video/mp4" />
                </video>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-3 leading-tight">
                    {service.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, si) => (
                        <Star key={si} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">Trusted by businesses</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ServicesPage() {
  return (
    <>
    <SEO
      title="AI Services — Receptionists, Voice Agents & Automation"
      description="Explore our AI services: AI receptionists, voice agents, lead intake, email and text automation, and fully custom workflow automation for your business."
      path="/services"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `https://themetriclab.ca/services/${s.slug}`,
          name: s.title,
        })),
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

      {/* Services list */}
      <section className="py-20 bg-background relative z-10">
        <div className="container mx-auto px-4">
          <div className="space-y-10 max-w-6xl mx-auto">
            {services.map((service, i) => (
              <ServiceShowcaseCard key={service.slug} service={service} index={i} />
            ))}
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
    </>
  );
}
