import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle, Check } from "lucide-react";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import { GradientButton } from "@/components/ui/gradient-button";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { PlatformLogoIcon } from "@/components/PlatformLogos";
import { services } from "@/data/services";
import MissedRevenueCalculator from "@/components/MissedRevenueCalculator";
import SEO from "@/components/SEO";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) return <Navigate to="/services" replace />;

  const Icon = service.icon;

  return (
    <>
    <SEO
      title={`${service.title} | The Metric Lab`}
      description={service.description.slice(0, 160)}
      path={`/services/${service.slug}`}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        description: service.description,
        serviceType: service.tagline,
        url: `https://themetriclab.ca/services/${service.slug}`,
        provider: {
          "@type": "Organization",
          name: "The Metric Lab",
          url: "https://themetriclab.ca",
          logo: "https://themetriclab.ca/logo-512.png",
        },
        areaServed: { "@type": "Country", name: "Canada" },
      }}
    />
    <div className="min-h-screen pt-24 relative [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#1e3a8a_100%)]">
      <div className="absolute inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:6rem_4rem] pointer-events-none" />

      {/* Back link */}
      <div className="container mx-auto px-4 pt-8 relative z-10">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Services
        </Link>
      </div>

      {/* Hero */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Icon className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-sm text-primary/70 font-medium">{service.tagline}</p>
                <h1 className="text-3xl md:text-5xl font-bold text-foreground">{service.title}</h1>
              </div>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              {service.description}
            </p>
          </motion.div>
        </div>
      </section>



      {/* Platforms */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-foreground mb-2">Platforms & Integrations</h2>
            <p className="text-muted-foreground mb-8">Connects seamlessly with the tools you already use.</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {service.platforms.map((platform, idx) => (
                <motion.div
                  key={platform}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  className="group relative rounded-xl border border-white/10 bg-card/60 backdrop-blur-sm p-5 flex items-center gap-3 hover:border-primary/30 hover:bg-card/80 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <PlatformLogoIcon name={platform} className="w-7 h-7 relative z-10" />
                  <span className="text-sm font-medium text-foreground relative z-10">{platform}</span>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: service.platforms.length * 0.05, duration: 0.4 }}
                className="rounded-xl border border-dashed border-primary/20 bg-primary/5 p-5 flex items-center justify-center"
              >
                <span className="text-sm font-medium text-primary">+ Many more</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-8">Key Capabilities</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.benefits.map((benefit, idx) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="group relative rounded-2xl border border-white/10 bg-card/60 backdrop-blur-sm p-6 hover:border-primary/30 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Content Sections */}
      {service.content && service.content.length > 0 && (
        <section className="py-16 relative z-10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-16">
              {service.content.map((section, idx) => (
                <div key={idx}>
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  >
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                      {section.heading}
                    </h2>
                    {section.body && (
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {section.body}
                      </p>
                    )}
                    {section.bullets && section.bullets.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {section.bullets.map((bullet, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-3">
                            <div className="mt-1.5 w-5 h-5 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3 text-primary" />
                            </div>
                            <span className="text-muted-foreground text-sm leading-relaxed">{bullet}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>

                  {/* Insert calculator right after "What an AI Receptionist Can Do" */}
                  {service.slug === "ai-receptionist" && section.heading === "What an AI Receptionist Can Do" && (
                    <div className="mt-12">
                      <MissedRevenueCalculator />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What's included */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl border border-white/10 bg-card/50 backdrop-blur-sm p-8"
            >
              
              <h2 className="text-2xl font-bold text-foreground mb-6">What's Included</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Businesses Choose The Metric Lab */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card/80 to-card/50 backdrop-blur-sm p-8 md:p-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Why Businesses Choose The Metric Lab
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {service.slug === "ai-receptionist" &&
                  "We do not build generic systems. We design AI receptionists around the real workflow of your business, the way your team operates, and the customer experience you want to create. A well-built AI receptionist does more than answer calls — it helps protect revenue, improve response time, reduce administrative friction, and create a more scalable front-end system."}
                {service.slug === "workflow-automation" &&
                  "We design workflow automation around the real operational needs of your business. Rather than layering automation on top of chaos, we help create cleaner systems that save time, improve consistency, and support growth in a more controlled way."}
                {service.slug === "lead-intake" &&
                  "We build lead intake automation around the actual way your business handles opportunities. The result is a cleaner, faster, more scalable intake process that helps your team stay organized and convert more of the demand you are already generating."}
                {service.slug === "custom-ai-builds" &&
                  "We approach automation with a business-first mindset. We focus on what is practical, what creates measurable value, and what actually fits the way your company runs. The result is a more refined, more efficient operation supported by automation that feels purposeful rather than forced."}
                {service.slug === "lead-outreach" &&
                  "We build outreach systems that reflect how your business generates and nurtures opportunities. The goal is to create a more scalable, consistent outreach engine that works alongside your team — not replace them."}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Let's discuss how {service.title.toLowerCase()} can transform your business.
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
