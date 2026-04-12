import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import { GradientButton } from "@/components/ui/gradient-button";
import { PlatformLogoIcon } from "@/components/PlatformLogos";
import { services } from "@/data/services";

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
        <div className="relative rounded-2xl border border-white/[0.08] bg-[hsl(220,20%,7%)] overflow-hidden transition-all duration-500 hover:border-primary/30 hover:shadow-[0_0_60px_-15px_hsl(var(--primary)/0.2)]">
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

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(220,20%,7%)]/80 to-[hsl(220,20%,7%)]/95" />

          <div className="relative z-10 p-6 md:p-8">
            {/* Service icon */}
            <div className="relative w-12 h-12 mb-4">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-primary/5 blur-md" />
              <div className="relative w-12 h-12 rounded-full border-2 border-primary/40 bg-background/80 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
            </div>

            {/* Title */}
            <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
              {service.title}
            </h2>

            {/* Description */}
            <p className="text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-3">
              {service.description}
            </p>

            {/* Platform logos grid */}
            <div className="grid grid-cols-4 gap-2 mb-5">
              {service.platforms.slice(0, 7).map((platform) => (
                <div
                  key={platform}
                  className="aspect-square rounded-lg border border-white/[0.08] bg-white/[0.03] flex items-center justify-center hover:border-white/20 transition-all duration-300"
                >
                  <PlatformLogoIcon name={platform} className="w-6 h-6" />
                </div>
              ))}
              <div className="aspect-square rounded-lg border border-dashed border-primary/20 bg-primary/[0.03] flex items-center justify-center">
                <span className="text-[10px] font-medium text-primary">+more</span>
              </div>
            </div>

            {/* Rating & CTA */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">Trusted</span>
              </div>
              <span className="text-xs font-medium text-primary group-hover:translate-x-1 transition-transform">
                Learn more →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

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

      {/* Services list */}
      <section className="py-20 bg-background relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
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
  );
}
