import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import { GradientButton } from "@/components/ui/gradient-button";
import { PlatformLogoIcon } from "@/components/PlatformLogos";
import { services } from "@/data/services";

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

      {/* Services Grid */}
      <section className="py-20 bg-background relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.slug}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                >
                  <Link
                    to={`/services/${service.slug}`}
                    className="group block h-full"
                  >
                    <div className="relative h-full rounded-2xl border border-white/10 bg-card/60 backdrop-blur-md overflow-hidden transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_40px_-10px_hsl(var(--primary)/0.3)]">
                      {/* Fancy gradient background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl -translate-y-10 translate-x-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                      <div className="relative z-10 p-8 flex flex-col h-full">
                        {/* Icon */}
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                          <Icon className="w-7 h-7 text-primary" />
                        </div>

                        {/* Title & tagline */}
                        <h2 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                          {service.title}
                        </h2>
                        <p className="text-sm text-primary/70 font-medium mb-4">
                          {service.tagline}
                        </p>

                        {/* Description */}
                        <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
                          {service.description}
                        </p>

                        {/* Platform logos */}
                        <div className="space-y-3 mb-6">
                          <p className="text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">
                            Integrates with
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {service.platforms.slice(0, 5).map((platform) => (
                              <div
                                key={platform}
                                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-background/60 border border-white/5 text-xs text-muted-foreground"
                              >
                                <PlatformLogoIcon name={platform} className="w-4 h-4" />
                                <span>{platform}</span>
                              </div>
                            ))}
                            {service.platforms.length > 5 && (
                              <div className="flex items-center px-2.5 py-1.5 rounded-lg bg-primary/5 border border-primary/10 text-xs text-primary font-medium">
                                +{service.platforms.length - 5} more
                              </div>
                            )}
                          </div>
                        </div>

                        {/* CTA arrow */}
                        <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all duration-300">
                          Learn more <ArrowRight className="w-4 h-4 shrink-0" />
                        </div>
                      </div>
                    </div>
                  </Link>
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
