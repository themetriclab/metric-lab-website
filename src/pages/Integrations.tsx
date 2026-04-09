import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Plug, Workflow, Zap, ShieldCheck, RefreshCw, BarChart3, Stethoscope, Calendar, Mail, MessageSquare, Database, FileText, Globe } from "lucide-react";
import { GradientButton } from "@/components/ui/gradient-button";
import { ParticleNetworkBackground } from "@/components/ui/particle-network-background";
import { FAQ } from "@/components/ui/faq-tabs";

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
      <ParticleNetworkBackground opacity={0.15} />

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
      <section className="py-24 relative z-10">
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
      <section className="py-24 relative z-10">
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

      {/* FAQ Section */}
      <section className="relative z-10 pb-24">
        <FAQ
          title="FAQ's"
          subtitle="Frequently Asked Questions"
          categories={{
            "general": "General",
            "integrations": "Integrations",
            "ai-automation": "AI & Automation",
            "pricing": "Pricing & Process",
          }}
          faqData={{
            "general": [
              { question: "What does The Metric Lab do?", answer: "We help businesses automate repetitive tasks, streamline workflows, and leverage AI to save time and increase efficiency. From CRM automation to AI-powered customer interactions, we build custom solutions tailored to your needs." },
              { question: "Who is this for?", answer: "Our services are designed for small to mid-sized businesses, dental practices, service-based companies, and any organization looking to reduce manual work and scale operations with AI and automation." },
              { question: "Do I need technical expertise to use your solutions?", answer: "Not at all. We handle the entire setup, integration, and maintenance. Our solutions are designed to be user-friendly and require no coding knowledge on your end." },
              { question: "How long does it take to get started?", answer: "Most projects are scoped and started within 1–2 weeks. Simpler automations can be live within days, while more complex AI workflows may take 3–6 weeks depending on scope." },
            ],
            "integrations": [
              { question: "What tools and platforms do you integrate with?", answer: "We integrate with 100+ tools including HubSpot, Salesforce, Google Calendar, Outlook, Slack, Twilio, Stripe, OpenAI, and many more. If it has an API, we can likely connect it." },
              { question: "Do you work with dental practice management systems?", answer: "Yes! We specialize in dental PMS integrations and support 50+ systems including Dentrix, Open Dental, EagleSoft, Curve Hero, and many others." },
              { question: "Can you connect tools that aren't listed?", answer: "Absolutely. We use n8n and custom API integrations to connect virtually any platform. If your tool has an API or webhook support, we can build a connection." },
              { question: "What if my current software doesn't have an API?", answer: "We can explore alternative approaches such as browser automation, email parsing, or intermediary tools to bridge the gap. We'll find a solution that works." },
            ],
            "ai-automation": [
              { question: "What kind of AI solutions do you offer?", answer: "We offer AI-powered chatbots, voice agents, document processing, lead scoring, content generation, sentiment analysis, and custom AI workflows using models from OpenAI, Google, and more." },
              { question: "What is an AI voice agent?", answer: "An AI voice agent is an automated phone system that can answer calls, schedule appointments, answer FAQs, and route calls — all using natural language processing so callers feel like they're talking to a real person." },
              { question: "Can AI really replace manual data entry?", answer: "Yes. AI can extract data from documents, emails, and forms, then automatically populate your CRM, spreadsheets, or database — reducing errors and freeing up your team's time." },
              { question: "Is my data safe with AI automation?", answer: "Absolutely. We follow industry best practices for data security, use encrypted connections, and ensure compliance with relevant regulations. Your data never leaves your authorized platforms." },
            ],
            "pricing": [
              { question: "How much do your services cost?", answer: "Pricing varies based on project scope and complexity. We offer both project-based pricing and monthly retainer plans. Contact us for a free consultation and custom quote." },
              { question: "Do you offer ongoing support?", answer: "Yes. We offer maintenance and support plans to keep your automations running smoothly, make updates as your business evolves, and add new workflows as needed." },
              { question: "What's the ROI on AI automation?", answer: "Most clients see significant time savings within the first month. Businesses typically save 10–30 hours per week on manual tasks, which translates to thousands of dollars in labor costs." },
              { question: "Can I start small and scale up?", answer: "Absolutely. We recommend starting with one or two high-impact automations, measuring results, and then expanding. This approach minimizes risk and maximizes value." },
            ],
          }}
        />
      </section>
    </div>
  );
}
