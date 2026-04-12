import { Phone, Workflow, UserCheck, Wrench, MessageSquare, Mail } from "lucide-react";

export interface ServiceData {
  slug: string;
  icon: React.FC<{ className?: string }>;
  title: string;
  tagline: string;
  description: string;
  platforms: string[];
  features: string[];
  benefits: { title: string; description: string }[];
  video: string;
}

export const services: ServiceData[] = [
  {
    slug: "ai-receptionist",
    icon: Phone,
    title: "AI Receptionist & Call Handling",
    tagline: "Never miss a call again",
    description: "An AI receptionist that answers instantly 24/7, handles customer questions, books appointments, qualifies leads, routes calls, and blocks spam — saving you money and ensuring no leads are ever missed.",
    platforms: ["Twilio", "Google Calendar", "GoHighLevel", "HubSpot", "Cal.com", "Slack", "Gmail"],
    features: [
      "24/7 instant call answering",
      "Appointment booking & scheduling",
      "Lead qualification & routing",
      "Spam call blocking",
      "Custom greeting & scripts",
      "Call summaries & transcripts",
    ],
    benefits: [
      { title: "Smart Call Routing", description: "Automatically route calls based on intent, department, or urgency." },
      { title: "Appointment Booking", description: "AI books appointments directly into your calendar while qualifying leads." },
      { title: "Call Intelligence", description: "Get transcripts, sentiment analysis, and actionable summaries from every call." },
    ],
    video: "/videos/ai-receptionist.mp4",
  },
  {
    slug: "workflow-automation",
    icon: Workflow,
    title: "Workflow Automation",
    tagline: "Your operations, on autopilot",
    description: "Automate your scheduling, reminders, follow-ups, payments, onboarding, and internal alerts so your operations run themselves. Cut down on manual work, prevent mistakes, and reduce no-shows.",
    platforms: ["Stripe", "Zapier", "Gmail", "GoHighLevel", "Slack", "Google Calendar", "Twilio"],
    features: [
      "Automated scheduling & reminders",
      "Payment processing workflows",
      "Client onboarding sequences",
      "Internal team alerts",
      "Follow-up automation",
      "Error prevention & logging",
    ],
    benefits: [
      { title: "Payment Flows", description: "Auto-send invoices, process payments, and trigger follow-ups on failed charges." },
      { title: "Client Onboarding", description: "Automated welcome sequences, document collection, and task assignments." },
      { title: "Smart Alerts", description: "Trigger real-time notifications to your team based on custom rules and events." },
    ],
    video: "/videos/workflow-automation.mp4",
  },
  {
    slug: "lead-intake",
    icon: UserCheck,
    title: "Lead Intake Automation",
    tagline: "Capture every lead, instantly",
    description: "Capture every lead instantly with automated intake that collects required details and sends them straight to your CRM, email, phone, or booking system. Faster responses mean higher conversions.",
    platforms: ["HubSpot", "GoHighLevel", "Zapier", "WordPress", "Gmail", "Slack", "Twilio"],
    features: [
      "Instant lead capture forms",
      "CRM & email integration",
      "Auto-assignment to team members",
      "Custom intake questionnaires",
      "Real-time notifications",
      "Lead scoring & prioritization",
    ],
    benefits: [
      { title: "CRM Integration", description: "Leads flow directly into your CRM with all details tagged and scored automatically." },
      { title: "Smart Forms", description: "Dynamic intake forms that adapt questions based on responses for higher completion." },
      { title: "Instant Notifications", description: "Get alerted the moment a lead comes in via SMS, email, or Slack." },
    ],
    video: "/videos/lead-intake.mp4",
  },
  {
    slug: "custom-ai-builds",
    icon: Wrench,
    title: "Custom AI Builds",
    tagline: "Built exactly for your business",
    description: "We build fully tailored AI systems — from internal operations and client communication to complex multi-step processes or even outbound calling AI agents. Custom automation removes bottlenecks and lowers labor costs.",
    platforms: ["Zapier", "Stripe", "Twilio", "HubSpot", "GoHighLevel", "Slack", "Gmail", "Google Calendar"],
    features: [
      "Fully tailored AI solutions",
      "Multi-step process automation",
      "Outbound AI calling agents",
      "Internal operations tools",
      "API & system integrations",
      "Ongoing support & iteration",
    ],
    benefits: [
      { title: "API Integrations", description: "Connect any system with custom API integrations built specifically for your workflow." },
      { title: "AI Agents", description: "Deploy intelligent agents that handle complex, multi-step tasks autonomously." },
      { title: "Operations Tools", description: "Internal dashboards, reporting systems, and automation tools built to your specs." },
    ],
    video: "/videos/custom-ai-builds.mp4",
  },
  {
    slug: "ai-chatbot",
    icon: MessageSquare,
    title: "AI Website Chatbot",
    tagline: "Your 24/7 digital team member",
    description: "Give your website a smart 24/7 AI chatbot that instantly answers questions, guides visitors, qualifies leads, books appointments, and connects to your real data — fully custom and integrated with your tools.",
    platforms: ["WordPress", "GoHighLevel", "HubSpot", "Gmail", "Zapier", "Slack", "Google Calendar"],
    features: [
      "24/7 visitor engagement",
      "Lead qualification & capture",
      "Appointment booking via chat",
      "Custom knowledge base training",
      "Multi-language support",
      "Analytics & conversation insights",
    ],
    benefits: [
      { title: "Live Chat AI", description: "Engage every visitor instantly with AI that understands your business inside and out." },
      { title: "Lead Capture Bot", description: "Qualify and capture leads through natural conversation — no forms needed." },
      { title: "Chat Analytics", description: "Track conversations, measure satisfaction, and identify trends across all interactions." },
    ],
    video: "/videos/ai-chatbot.mp4",
  },
  {
    slug: "lead-outreach",
    icon: Mail,
    title: "AI-Powered Lead Outreach",
    tagline: "Outreach that works while you sleep",
    description: "Automate your email and text outreach using AI-driven messages that contact prospects instantly, personalize every interaction, and follow up automatically — nurturing warm leads without manual effort.",
    platforms: ["Gmail", "Outlook", "GoHighLevel", "Twilio", "HubSpot", "Zapier", "Stripe"],
    features: [
      "Personalized AI-driven messaging",
      "Automated email & SMS sequences",
      "Smart follow-up scheduling",
      "A/B testing & optimization",
      "CRM integration & tracking",
      "Warm lead nurturing flows",
    ],
    benefits: [
      { title: "Email Sequences", description: "AI-crafted email campaigns that personalize every message for maximum engagement." },
      { title: "SMS Campaigns", description: "Reach prospects directly with personalized text messages and automated follow-ups." },
      { title: "Lead Nurturing", description: "Automated drip campaigns that warm up leads and move them through your funnel." },
    ],
    video: "/videos/lead-outreach.mp4",
  },
];
