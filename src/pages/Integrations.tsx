import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Plug, Workflow, Zap, ShieldCheck, RefreshCw, BarChart3, Stethoscope, Calendar, Mail, MessageSquare, Database, FileText, Globe } from "lucide-react";
import { GradientButton } from "@/components/ui/gradient-button";
import { ParticleNetworkBackground } from "@/components/ui/particle-network-background";
import { FAQ } from "@/components/ui/faq-tabs";
import SEO from "@/components/SEO";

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

const pmsSystemsList: { name: string; domain: string }[] = [
  { name: "AbelDent", domain: "abeldent.com" },
  { name: "AkituOne", domain: "akituone.com" },
  { name: "Autopia", domain: "autopia.com" },
  { name: "Axxium VisionR", domain: "axxium.ca" },
  { name: "ClearDent", domain: "cleardent.com" },
  { name: "Curve Hero", domain: "curvedental.com" },
  { name: "DentalVision", domain: "henryscheinone.com" },
  { name: "Dentech", domain: "dentech.com" },
  { name: "DentiMax", domain: "dentimax.com" },
  { name: "DentiTek", domain: "dentitek.ca" },
  { name: "Dentonovo", domain: "dentonovo.com" },
  { name: "Dentrix", domain: "dentrix.com" },
  { name: "Dolphin Management", domain: "dolphinimaging.com" },
  { name: "Domtrak", domain: "domtrak.com" },
  { name: "Dox Pedo", domain: "doxpedo.com" },
  { name: "DSN-Dental", domain: "dsnsoft.com" },
  { name: "DSN-OMS", domain: "dsnsoft.com" },
  { name: "DSN-Perio", domain: "dsnsoft.com" },
  { name: "EagleSoft", domain: "eaglesoft.net" },
  { name: "Easy Dental", domain: "henryscheinone.com" },
  { name: "EndoVision", domain: "henryscheinone.com" },
  { name: "Exceldent", domain: "exceldent.com" },
  { name: "Genesis", domain: "genesisdental.com" },
  { name: "Gold", domain: "golddentalsoftware.ca" },
  { name: "iDentalSoft", domain: "identalsoft.com" },
  { name: "LiveDDM", domain: "liveddm.com" },
  { name: "MacPractice", domain: "macpractice.com" },
  { name: "Maxident", domain: "maxident.com" },
  { name: "MediaDent", domain: "mediadentusa.com" },
  { name: "Mogo", domain: "maboreal.com" },
  { name: "OCS-Office Partner", domain: "ocshealth.com" },
  { name: "OmegaPrax", domain: "omegaprax.com" },
  { name: "OMSVision", domain: "omsvision.com" },
  { name: "OpenDental", domain: "opendental.com" },
  { name: "Opes", domain: "opesconsulting.com" },
  { name: "Ortho2 ViewPoint", domain: "ortho2.com" },
  { name: "Ortho2Edge", domain: "ortho2.com" },
  { name: "OrthoTrac", domain: "henryscheinone.com" },
  { name: "Oryx", domain: "oryxdental.com" },
  { name: "Paradigm", domain: "paradigmclinical.com" },
  { name: "PBS Endo", domain: "pbsendo.com" },
  { name: "PerioVision", domain: "henryscheinone.com" },
  { name: "PracticeWeb", domain: "practiceweb.com" },
  { name: "PracticeWorks", domain: "henryscheinone.com" },
  { name: "Private Practice Software", domain: "privatepracticesoftware.com" },
  { name: "Progident", domain: "progident.com" },
  { name: "QSIDental Web", domain: "nextgen.com" },
  { name: "Quadra", domain: "quadradental.com" },
  { name: "Sensei Cloud", domain: "gosensei.com" },
  { name: "SoftDent", domain: "caaboreal.com" },
  { name: "Software of Excellence", domain: "softwareofexcellence.com" },
  { name: "SuzyDental", domain: "suzydental.com" },
  { name: "TDO", domain: "tdortho.com" },
  { name: "Total Dental", domain: "totaldental.com" },
  { name: "Tracker", domain: "gotracker.com" },
  { name: "WinDent", domain: "windent.com" },
  { name: "WinDentSQL", domain: "windent.com" },
  { name: "WinOMS", domain: "winoms.com" },
  { name: "XLDent", domain: "xldent.com" },
];

// Group PMS systems by first letter
const pmsGrouped = pmsSystemsList.reduce<Record<string, { name: string; domain: string }[]>>((acc, pms) => {
  const letter = pms.name[0].toUpperCase();
  if (!acc[letter]) acc[letter] = [];
  acc[letter].push(pms);
  return acc;
}, {});

const pmsLetters = Object.keys(pmsGrouped).sort();

const getPmsLogoCandidates = (domain: string) => [
  `https://${domain}/favicon.ico`,
  `https://www.google.com/s2/favicons?sz=128&domain_url=https://${domain}`,
  `https://icons.duckduckgo.com/ip3/${domain}.ico`,
];

const PMSItem = ({ pms }: { pms: { name: string; domain: string } }) => {
  const [logoIndex, setLogoIndex] = useState(0);
  const initials = pms.name.replace(/[^A-Z]/g, '').slice(0, 2) || pms.name.slice(0, 2).toUpperCase();
  const hue = (pms.name.charCodeAt(0) * 47 + (pms.name.charCodeAt(1) || 0) * 13) % 360;
  const logoCandidates = getPmsLogoCandidates(pms.domain);
  const logoSrc = logoCandidates[logoIndex];
  const hasLogoCandidate = logoIndex < logoCandidates.length;

  return (
    <li className="flex items-center gap-2 text-sm text-muted-foreground">
      <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center overflow-hidden rounded border border-white/10 bg-white">
        {hasLogoCandidate ? (
          <img
            src={logoSrc}
            alt={`${pms.name} logo`}
            className="h-4 w-4 object-contain"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setLogoIndex((c) => c + 1)}
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center text-[8px] font-bold text-white"
            style={{ backgroundColor: `hsl(${hue}, 50%, 35%)` }}
          >
            {initials}
          </div>
        )}
      </div>
      {pms.name}
    </li>
  );
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function IntegrationsPage() {
  const faqData: Record<string, Array<{ question: string; answer: string }>> = {
    "general": [
      { question: "What does The Metric Lab do?", answer: "We help businesses automate repetitive tasks, streamline workflows, and use AI to save time, reduce missed opportunities, and improve day-to-day operations." },
      { question: "Who is this for?", answer: "Our solutions are built for service businesses, dental practices, clinics, offices, and growing companies that want to reduce manual work and improve how they handle leads, calls, scheduling, and follow-up." },
      { question: "Do I need technical expertise to use your solutions?", answer: "No. We handle the setup, workflow design, integrations, testing, and ongoing management so your team can focus on running the business." },
      { question: "Are your automations custom or prebuilt templates?", answer: "Every automation is customized to your business, your workflow, and the systems you already use. We build around how your team operates." },
      { question: "What types of problems can you help solve?", answer: "We help with missed calls, manual admin work, slow lead follow-up, appointment handling, intake processes, internal workflow bottlenecks, and repetitive tasks that take time away from your team." },
      { question: "What industries do you work with?", answer: "We work across multiple industries, especially service-based businesses and businesses with high volumes of calls, bookings, follow-ups, and admin tasks." },
      { question: "Can your solutions help us save time?", answer: "Yes. The goal of automation is to reduce repetitive work, speed up response times, and make sure important tasks are handled consistently." },
      { question: "Can your automations help us capture more leads or revenue?", answer: "Yes. Faster response times, better call handling, and stronger follow-up systems can help reduce missed opportunities and improve conversion." },
      { question: "Do you offer one service or multiple types of automations?", answer: "We do more than one thing. We build a range of custom automations including AI receptionists, workflow automations, system integrations, lead handling, scheduling flows, and other operational solutions." },
      { question: "How do I know if my business is a good fit?", answer: "If your business deals with repetitive tasks, missed calls, scheduling, lead management, or manual processes that slow your team down, there's a good chance we can help." },
    ],
    "integrations": [
      { question: "What tools and platforms do you integrate with?", answer: "We work with a wide range of CRMs, calendars, phone systems, email tools, forms, spreadsheets, practice management systems, and other business software." },
      { question: "Can you integrate with the systems we already use?", answer: "In many cases, yes. We first review your current software stack and then determine the best way to connect everything together." },
      { question: "Do you work with dental practice management systems?", answer: "Yes. We can work with many dental CRMs and PMS platforms. In some systems we may be able to read data but not fully write back, depending on the software's limitations." },
      { question: "Can you connect tools that are not listed on your site?", answer: "Yes. If your platform supports APIs, webhooks, or a workable connection method, we can usually explore a custom integration." },
      { question: "What if my current software does not have an API?", answer: "We research alternative options such as intermediary platforms, secure workflow tools, browser-based processes, or other methods to make the workflow function where possible." },
      { question: "Do you integrate calendars and scheduling systems?", answer: "Yes. We can work with calendars and booking workflows to help with availability checks, scheduling, confirmations, and related automation steps." },
      { question: "Can you integrate phone systems and communication tools?", answer: "Yes. We can connect workflows involving phone calls, lead routing, notifications, follow-up messaging, and customer communication processes." },
      { question: "Will you research our systems before building anything?", answer: "Yes. We go into the details of your current software and workflow before building so we understand what is possible, what limitations exist, and what approach makes the most sense." },
      { question: "What happens if a system cannot be fully integrated?", answer: "If direct integration is not possible, we look for the best practical workaround. We are upfront about limitations and focus on building the most effective solution possible with the tools available." },
      { question: "Do you only connect software, or do you also connect workflows?", answer: "We do both. The goal is not just to connect tools, but to make the full process work smoothly from start to finish." },
    ],
    "ai-automation": [
      { question: "What kind of AI and automation solutions do you offer?", answer: "We build custom AI and automation systems that help businesses handle calls, reduce admin work, improve follow-up, automate tasks, and streamline operations." },
      { question: "What is an AI receptionist?", answer: "An AI receptionist is a phone-based system that can answer calls, respond to common questions, collect information, route inquiries, and support booking or follow-up workflows." },
      { question: "Can AI help answer missed or after-hours calls?", answer: "Yes. AI receptionists can help make sure calls are still handled when your team is busy, unavailable, or closed." },
      { question: "Can AI replace manual data entry?", answer: "In many workflows, yes. Automation can reduce repetitive data entry by collecting information and moving it into the right systems automatically." },
      { question: "Can AI help with appointment booking or scheduling?", answer: "Yes. Depending on the systems involved, AI can support scheduling workflows, availability checks, booking-related actions, and confirmation processes." },
      { question: "Will the automation sound robotic or generic?", answer: "No. We design automations around your business and workflow so they feel natural, useful, and aligned with how your team communicates." },
      { question: "Can AI follow our existing business rules and workflow?", answer: "Yes. That's one of the main goals. We build around your process so the automation behaves the way your business needs it to." },
      { question: "What kinds of tasks can be automated?", answer: "Tasks like call handling, lead capture, routing, internal notifications, intake, follow-ups, reminders, data movement between systems, and other repetitive operational steps." },
      { question: "Is AI only for large companies?", answer: "No. Small and mid-sized businesses often benefit the most because automation can help them do more without adding as much manual work." },
      { question: "Is my data safe with AI automation?", answer: "We build workflows carefully and prioritize secure handling of business data while using trusted platforms and structured processes." },
    ],
    "pricing": [
      { question: "How does the process start?", answer: "We begin with a discovery and onboarding call where we go through your workflow, current systems, goals, and what you want the automation to do." },
      { question: "What happens during onboarding?", answer: "We review your business process, identify the tools you use, map how the workflow should function, and determine the best path for the build." },
      { question: "Is every project fully customized?", answer: "Yes. Every build is tailored to your business, your workflow, and your systems rather than using a one-size-fits-all approach." },
      { question: "How much do your services cost?", answer: "Pricing varies depending on the complexity of the workflow, the systems involved, the number of integrations, and the level of support required." },
      { question: "Is there a setup fee?", answer: "Typically, yes. Most projects involve a one-time setup fee that covers onboarding, planning, research, development, and implementation." },
      { question: "Is there an ongoing monthly fee?", answer: "In many cases, yes. Ongoing monthly pricing depends on the automation, the amount of management required, platform costs, support, and updates." },
      { question: "Why does pricing vary from one project to another?", answer: "Every automation is different. Some builds are simple, while others require deeper system research, more complex integrations, custom logic, and continued management." },
      { question: "How long does it take to get started?", answer: "Timing depends on the workflow and integration complexity. Simpler systems can move faster, while more advanced builds may take longer if the integration is not straightforward." },
      { question: "Do you provide support after launch?", answer: "Yes. We manage the automations, handle updates, maintain the workflows, and support changes as your business evolves." },
      { question: "What if my workflow changes after the automation is live?", answer: "That's normal. Automations can be adjusted over time as your business grows, your process changes, or new systems are added." },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: Object.values(faqData).flat().map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <>
    <SEO
      title="Integrations — Connect Your Tools | The Metric Lab"
      description="The Metric Lab connects to the tools you already use — CRMs, calendars, communication, automation platforms, and more — to power custom AI workflows."
      path="/integrations"
      jsonLd={faqJsonLd}
    />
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
                Get Started <ArrowRight className="h-4 w-4 shrink-0" />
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

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {integrationCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 hover:bg-white/[0.04] transition-colors"
              >
                <cat.icon className="h-6 w-6 text-primary mb-3" />
                <h3 className="text-base font-semibold mb-3">{cat.title}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-2.5 py-0.5 rounded-full border border-white/10 text-muted-foreground"
                    >
                      {tool}
                    </span>
                  ))}
                  <span className="text-xs px-2.5 py-0.5 rounded-full border border-primary/30 text-primary bg-primary/10">
                    +more
                  </span>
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

          <div className="max-w-5xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-8">
            {pmsLetters.map((letter) => (
              <div key={letter} className="break-inside-avoid mb-4">
                <h3 className="text-lg font-bold text-foreground mb-2">{letter}</h3>
                <ul className="space-y-1.5">
                  {pmsGrouped[letter].map((pms) => (
                    <PMSItem key={pms.name} pms={pms} />
                  ))}
                </ul>
              </div>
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
              { question: "What does The Metric Lab do?", answer: "We help businesses automate repetitive tasks, streamline workflows, and use AI to save time, reduce missed opportunities, and improve day-to-day operations." },
              { question: "Who is this for?", answer: "Our solutions are built for service businesses, dental practices, clinics, offices, and growing companies that want to reduce manual work and improve how they handle leads, calls, scheduling, and follow-up." },
              { question: "Do I need technical expertise to use your solutions?", answer: "No. We handle the setup, workflow design, integrations, testing, and ongoing management so your team can focus on running the business." },
              { question: "Are your automations custom or prebuilt templates?", answer: "Every automation is customized to your business, your workflow, and the systems you already use. We build around how your team operates." },
              { question: "What types of problems can you help solve?", answer: "We help with missed calls, manual admin work, slow lead follow-up, appointment handling, intake processes, internal workflow bottlenecks, and repetitive tasks that take time away from your team." },
              { question: "What industries do you work with?", answer: "We work across multiple industries, especially service-based businesses and businesses with high volumes of calls, bookings, follow-ups, and admin tasks." },
              { question: "Can your solutions help us save time?", answer: "Yes. The goal of automation is to reduce repetitive work, speed up response times, and make sure important tasks are handled consistently." },
              { question: "Can your automations help us capture more leads or revenue?", answer: "Yes. Faster response times, better call handling, and stronger follow-up systems can help reduce missed opportunities and improve conversion." },
              { question: "Do you offer one service or multiple types of automations?", answer: "We do more than one thing. We build a range of custom automations including AI receptionists, workflow automations, system integrations, lead handling, scheduling flows, and other operational solutions." },
              { question: "How do I know if my business is a good fit?", answer: "If your business deals with repetitive tasks, missed calls, scheduling, lead management, or manual processes that slow your team down, there's a good chance we can help." },
            ],
            "integrations": [
              { question: "What tools and platforms do you integrate with?", answer: "We work with a wide range of CRMs, calendars, phone systems, email tools, forms, spreadsheets, practice management systems, and other business software." },
              { question: "Can you integrate with the systems we already use?", answer: "In many cases, yes. We first review your current software stack and then determine the best way to connect everything together." },
              { question: "Do you work with dental practice management systems?", answer: "Yes. We can work with many dental CRMs and PMS platforms. In some systems we may be able to read data but not fully write back, depending on the software's limitations." },
              { question: "Can you connect tools that are not listed on your site?", answer: "Yes. If your platform supports APIs, webhooks, or a workable connection method, we can usually explore a custom integration." },
              { question: "What if my current software does not have an API?", answer: "We research alternative options such as intermediary platforms, secure workflow tools, browser-based processes, or other methods to make the workflow function where possible." },
              { question: "Do you integrate calendars and scheduling systems?", answer: "Yes. We can work with calendars and booking workflows to help with availability checks, scheduling, confirmations, and related automation steps." },
              { question: "Can you integrate phone systems and communication tools?", answer: "Yes. We can connect workflows involving phone calls, lead routing, notifications, follow-up messaging, and customer communication processes." },
              { question: "Will you research our systems before building anything?", answer: "Yes. We go into the details of your current software and workflow before building so we understand what is possible, what limitations exist, and what approach makes the most sense." },
              { question: "What happens if a system cannot be fully integrated?", answer: "If direct integration is not possible, we look for the best practical workaround. We are upfront about limitations and focus on building the most effective solution possible with the tools available." },
              { question: "Do you only connect software, or do you also connect workflows?", answer: "We do both. The goal is not just to connect tools, but to make the full process work smoothly from start to finish." },
            ],
            "ai-automation": [
              { question: "What kind of AI and automation solutions do you offer?", answer: "We build custom AI and automation systems that help businesses handle calls, reduce admin work, improve follow-up, automate tasks, and streamline operations." },
              { question: "What is an AI receptionist?", answer: "An AI receptionist is a phone-based system that can answer calls, respond to common questions, collect information, route inquiries, and support booking or follow-up workflows." },
              { question: "Can AI help answer missed or after-hours calls?", answer: "Yes. AI receptionists can help make sure calls are still handled when your team is busy, unavailable, or closed." },
              { question: "Can AI replace manual data entry?", answer: "In many workflows, yes. Automation can reduce repetitive data entry by collecting information and moving it into the right systems automatically." },
              { question: "Can AI help with appointment booking or scheduling?", answer: "Yes. Depending on the systems involved, AI can support scheduling workflows, availability checks, booking-related actions, and confirmation processes." },
              { question: "Will the automation sound robotic or generic?", answer: "No. We design automations around your business and workflow so they feel natural, useful, and aligned with how your team communicates." },
              { question: "Can AI follow our existing business rules and workflow?", answer: "Yes. That's one of the main goals. We build around your process so the automation behaves the way your business needs it to." },
              { question: "What kinds of tasks can be automated?", answer: "Tasks like call handling, lead capture, routing, internal notifications, intake, follow-ups, reminders, data movement between systems, and other repetitive operational steps." },
              { question: "Is AI only for large companies?", answer: "No. Small and mid-sized businesses often benefit the most because automation can help them do more without adding as much manual work." },
              { question: "Is my data safe with AI automation?", answer: "We build workflows carefully and prioritize secure handling of business data while using trusted platforms and structured processes." },
            ],
            "pricing": [
              { question: "How does the process start?", answer: "We begin with a discovery and onboarding call where we go through your workflow, current systems, goals, and what you want the automation to do." },
              { question: "What happens during onboarding?", answer: "We review your business process, identify the tools you use, map how the workflow should function, and determine the best path for the build." },
              { question: "Is every project fully customized?", answer: "Yes. Every build is tailored to your business, your workflow, and your systems rather than using a one-size-fits-all approach." },
              { question: "How much do your services cost?", answer: "Pricing varies depending on the complexity of the workflow, the systems involved, the number of integrations, and the level of support required." },
              { question: "Is there a setup fee?", answer: "Typically, yes. Most projects involve a one-time setup fee that covers onboarding, planning, research, development, and implementation." },
              { question: "Is there an ongoing monthly fee?", answer: "In many cases, yes. Ongoing monthly pricing depends on the automation, the amount of management required, platform costs, support, and updates." },
              { question: "Why does pricing vary from one project to another?", answer: "Every automation is different. Some builds are simple, while others require deeper system research, more complex integrations, custom logic, and continued management." },
              { question: "How long does it take to get started?", answer: "Timing depends on the workflow and integration complexity. Simpler systems can move faster, while more advanced builds may take longer if the integration is not straightforward." },
              { question: "Do you provide support after launch?", answer: "Yes. We manage the automations, handle updates, maintain the workflows, and support changes as your business evolves." },
              { question: "What if my workflow changes after the automation is live?", answer: "That's normal. Automations can be adjusted over time as your business grows, your process changes, or new systems are added." },
            ],
          }}
        />
      </section>
    </div>
    </>
  );
}
