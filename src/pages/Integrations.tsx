import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Plug, Workflow, Zap, ShieldCheck, RefreshCw, BarChart3, Stethoscope, CheckCircle, Eye } from "lucide-react";
import { GradientButton } from "@/components/ui/gradient-button";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import FAQWithSpiral from "@/components/ui/faq-section";

const integrationCategories = [
  {
    icon: Plug,
    title: "CRM & Sales",
    tools: ["HubSpot", "Salesforce", "GoHighLevel", "Pipedrive", "Close.io"],
  },
  {
    icon: Workflow,
    title: "Automation Platforms",
    tools: ["Make.com", "Zapier", "n8n", "Power Automate"],
  },
  {
    icon: Zap,
    title: "Communication",
    tools: ["Slack", "Twilio", "Vapi", "Google Workspace", "Microsoft Teams"],
  },
  {
    icon: BarChart3,
    title: "Analytics & Data",
    tools: ["Google Analytics", "Airtable", "Google Sheets", "PostgreSQL"],
  },
  {
    icon: ShieldCheck,
    title: "AI & ML",
    tools: ["OpenAI", "Anthropic", "Google Gemini", "ElevenLabs"],
  },
  {
    icon: RefreshCw,
    title: "Payments & Commerce",
    tools: ["Stripe", "Shopify", "QuickBooks", "Square"],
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

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen pt-24 relative">
      <AISwarmBackground />

      {/* Hero */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1 mb-6 text-sm font-medium border border-primary/30 rounded-full text-primary bg-primary/10">
              Integrations & FAQ
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Connect <span className="text-primary">Everything.</span>
              <br />
              Automate Anything.
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              We integrate with 100+ tools and platforms to build seamless AI-powered workflows tailored to your business.
            </p>
            <Link to="/contact">
              <GradientButton>
                Get Started <ArrowRight className="ml-2 h-4 w-4 inline" />
              </GradientButton>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Integration Categories */}
      <section className="py-24 bg-background relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tools We Integrate With
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From CRMs to AI models — if it has an API, we can connect it.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {integrationCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 hover:bg-white/[0.04] transition-colors"
              >
                <cat.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-3">{cat.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-3 py-1 rounded-full border border-white/10 text-muted-foreground"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dental CRM & PMS Integrations */}
      <section className="py-24 bg-background relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 mb-6 text-sm font-medium border border-primary/30 rounded-full text-primary bg-primary/10">
              <Stethoscope className="inline h-4 w-4 mr-1 -mt-0.5" /> Dental Industry
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Dental CRM & PMS Integrations
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We connect with dental practice management and CRM systems that offer public APIs — automating patient workflows, scheduling, billing, and more via n8n.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { name: "Open Dental", status: "full", description: "Full REST API for patients, appointments, claims, and more." },
              { name: "Dentrix (via Henry Schein One)", status: "full", description: "API access for scheduling, patient records, and billing integration." },
              { name: "Eaglesoft", status: "full", description: "Patterson's PMS with API support for clinical and administrative data." },
              { name: "CareStack", status: "full", description: "Cloud-native PMS with open APIs for multi-location dental groups." },
              { name: "Curve Dental", status: "full", description: "Cloud-based PMS with RESTful API for patient and practice data." },
              { name: "Denticon (by Planet DDS)", status: "full", description: "Enterprise cloud PMS with comprehensive API partner integrations." },
              { name: "tab32", status: "full", description: "Cloud PMS with API access for scheduling, imaging, and patient engagement." },
              { name: "Dental Intelligence", status: "full", description: "Analytics platform with API for practice performance and patient data." },
              { name: "NexHealth", status: "full", description: "Patient experience platform with robust API for scheduling and communications." },
              { name: "Oryx", status: "readonly", description: "Dental PMS with read-only API access for data extraction and reporting." },
              { name: "SoftDent", status: "readonly", description: "Legacy PMS with read-only API capabilities for data retrieval." },
            ].map((system, i) => (
              <motion.div
                key={system.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold">{system.name}</h3>
                  {system.status === "full" ? (
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                      <CheckCircle className="h-3 w-3" /> Full API
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                      <Eye className="h-3 w-3" /> Read Only
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{system.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section with Spiral */}
      <section className="bg-background relative z-10">
        <FAQWithSpiral />
      </section>
    </div>
  );
}
