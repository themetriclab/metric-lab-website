import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Plug, Workflow, Zap, ShieldCheck, RefreshCw, BarChart3, Stethoscope, Calendar, Mail, MessageSquare, Database, FileText, Globe } from "lucide-react";
import { GradientButton } from "@/components/ui/gradient-button";
import { ParticleNetworkBackground } from "@/components/ui/particle-network-background";
import FAQWithSpiral from "@/components/ui/faq-section";

const integrationCategories = [
  {
    icon: Plug,
    title: "CRM & Sales",
    tools: ["HubSpot", "Salesforce", "GoHighLevel", "Pipedrive", "Close.io", "Zoho CRM", "Freshsales", "Copper"],
  },
  {
    icon: Calendar,
    title: "Calendars & Scheduling",
    tools: ["Google Calendar", "Outlook Calendar", "Apple Calendar", "CalDAV", "Zoho Calendar", "Amie", "Vimcal", "Microsoft Exchange", "Lark Calendar", "ICS Feed", "Cal.com", "Calendly"],
  },
  {
    icon: Workflow,
    title: "Automation Platforms",
    tools: ["Make.com", "Zapier", "n8n", "Power Automate", "IFTTT"],
  },
  {
    icon: Zap,
    title: "Communication",
    tools: ["Slack", "Twilio", "Vapi", "Google Workspace", "Microsoft Teams", "Discord", "Telegram", "WhatsApp Business"],
  },
  {
    icon: Mail,
    title: "Email & Marketing",
    tools: ["Mailchimp", "SendGrid", "ActiveCampaign", "Brevo", "ConvertKit", "Gmail", "Outlook"],
  },
  {
    icon: BarChart3,
    title: "Analytics & Data",
    tools: ["Google Analytics", "Airtable", "Google Sheets", "PostgreSQL", "MySQL", "MongoDB", "Notion"],
  },
  {
    icon: ShieldCheck,
    title: "AI & ML",
    tools: ["OpenAI", "Anthropic", "Google Gemini", "ElevenLabs", "Hugging Face", "Replicate"],
  },
  {
    icon: RefreshCw,
    title: "Payments & Commerce",
    tools: ["Stripe", "Shopify", "QuickBooks", "Square", "PayPal", "WooCommerce"],
  },
  {
    icon: FileText,
    title: "Forms & Documents",
    tools: ["Typeform", "JotForm", "Google Forms", "Google Docs", "DocuSign", "PandaDoc"],
  },
  {
    icon: Globe,
    title: "Social & Web",
    tools: ["Facebook", "Instagram", "LinkedIn", "X (Twitter)", "YouTube", "WordPress", "Webflow"],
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
      <ParticleNetworkBackground opacity={0.35} />

      {/* Hero */}
      <section className="py-24 relative z-10">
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

      {/* Dental PMS Integrations */}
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
              PMS We Integrate With
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We connect with dental practice management systems to automate patient workflows, scheduling, billing, and more.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-w-5xl mx-auto">
            {[
              "AbelDent", "AkituOne", "Autopia", "Axxium VisionR",
              "ClearDent", "Curve Hero",
              "DentalVision", "Dentech", "DentiMax", "DentiTek", "Dentonovo", "Dentrix", "Dolphin Management", "Domtrak", "Dox Pedo", "DSN-Dental", "DSN-OMS", "DSN-Perio",
              "EagleSoft", "Easy Dental", "EndoVision", "Exceldent",
              "Genesis", "Gold",
              "iDentalSoft",
              "LiveDDM",
              "MacPractice", "Maxident", "MediaDent", "Mogo",
              "OCS-Office Partner", "OmegaPrax", "OMSVision", "OpenDental", "Opes", "Ortho2 ViewPoint", "Ortho2Edge", "OrthoTrac", "Oryx",
              "Paradigm", "PBS Endo", "PerioVision", "PracticeWeb", "PracticeWorks", "Private Practice Software", "Progident",
              "QSIDental Web", "Quadra",
              "Sensei Cloud", "SoftDent", "Software of Excellence", "SuzyDental",
              "TDO", "Total Dental", "Tracker",
              "WinDent", "WinDentSQL", "WinOMS",
              "XLDent",
            ].map((name, i) => (
              <motion.div
                key={name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-center hover:border-white/20 hover:bg-white/[0.04] transition-colors"
              >
                <span className="text-sm font-medium">{name}</span>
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
