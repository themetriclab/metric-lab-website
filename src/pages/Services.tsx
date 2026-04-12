import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Phone, Workflow, UserCheck, Wrench, MessageSquare, Mail,
  ArrowRight, CheckCircle, Calendar, CreditCard, Zap, Globe,
  BarChart3, Users, Send, CalendarCheck, MessageCircle, Bot,
  FileText, Database, Code, Settings, Smartphone, BellRing
} from "lucide-react";
import { GradientButton } from "@/components/ui/gradient-button";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { ServiceFeatureCard } from "@/components/ui/service-feature-card";

const services = [
  {
    icon: Phone,
    title: "AI Receptionist & Call Handling",
    description: "An AI receptionist that answers instantly 24/7, handles customer questions, books appointments, qualifies leads, routes calls, and blocks spam — saving you money and ensuring no leads are ever missed.",
    features: [
      "24/7 instant call answering",
      "Appointment booking & scheduling",
      "Lead qualification & routing",
      "Spam call blocking",
      "Custom greeting & scripts",
      "Call summaries & transcripts",
    ],
    cards: [
      {
        title: "Smart Call Routing",
        description: "Automatically route calls based on intent, department, or urgency — no hold music required.",
        icon: <Phone className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "Twilio", icon: <Phone className="w-3.5 h-3.5" /> },
          { name: "Google Calendar", icon: <Calendar className="w-3.5 h-3.5" /> },
          { name: "GoHighLevel", icon: <BarChart3 className="w-3.5 h-3.5" /> },
          { name: "HubSpot", icon: <Users className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "Appointment Booking",
        description: "AI books appointments directly into your calendar while qualifying leads in real-time.",
        icon: <Calendar className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "Cal.com", icon: <CalendarCheck className="w-3.5 h-3.5" /> },
          { name: "Google Calendar", icon: <Calendar className="w-3.5 h-3.5" /> },
          { name: "Outlook", icon: <Send className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "Call Intelligence",
        description: "Get transcripts, sentiment analysis, and actionable summaries from every call.",
        icon: <FileText className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "Slack", icon: <MessageSquare className="w-3.5 h-3.5" /> },
          { name: "Gmail", icon: <Mail className="w-3.5 h-3.5" /> },
          { name: "Zapier", icon: <Zap className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
    ],
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Automate your scheduling, reminders, follow-ups, payments, onboarding, and internal alerts so your operations run themselves.",
    features: [
      "Automated scheduling & reminders",
      "Payment processing workflows",
      "Client onboarding sequences",
      "Internal team alerts",
      "Follow-up automation",
      "Error prevention & logging",
    ],
    cards: [
      {
        title: "Payment Flows",
        description: "Auto-send invoices, process payments, and trigger follow-ups on failed charges.",
        icon: <CreditCard className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "Stripe", icon: <CreditCard className="w-3.5 h-3.5" /> },
          { name: "Zapier", icon: <Zap className="w-3.5 h-3.5" /> },
          { name: "Gmail", icon: <Mail className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "Client Onboarding",
        description: "Automated welcome sequences, document collection, and task assignments.",
        icon: <Users className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "GoHighLevel", icon: <BarChart3 className="w-3.5 h-3.5" /> },
          { name: "Slack", icon: <MessageSquare className="w-3.5 h-3.5" /> },
          { name: "Google Calendar", icon: <Calendar className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "Smart Alerts",
        description: "Trigger real-time notifications to your team based on custom rules and events.",
        icon: <BellRing className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "Slack", icon: <MessageSquare className="w-3.5 h-3.5" /> },
          { name: "Twilio", icon: <Phone className="w-3.5 h-3.5" /> },
          { name: "Gmail", icon: <Mail className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
    ],
  },
  {
    icon: UserCheck,
    title: "Lead Intake Automation",
    description: "Capture every lead instantly with automated intake that collects required details and sends them straight to your CRM, email, phone, or booking system.",
    features: [
      "Instant lead capture forms",
      "CRM & email integration",
      "Auto-assignment to team members",
      "Custom intake questionnaires",
      "Real-time notifications",
      "Lead scoring & prioritization",
    ],
    cards: [
      {
        title: "CRM Integration",
        description: "Leads flow directly into your CRM with all details tagged and scored automatically.",
        icon: <Database className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "HubSpot", icon: <Users className="w-3.5 h-3.5" /> },
          { name: "GoHighLevel", icon: <BarChart3 className="w-3.5 h-3.5" /> },
          { name: "Zapier", icon: <Zap className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "Smart Forms",
        description: "Dynamic intake forms that adapt questions based on responses for higher completion rates.",
        icon: <FileText className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "WordPress", icon: <Globe className="w-3.5 h-3.5" /> },
          { name: "Gmail", icon: <Mail className="w-3.5 h-3.5" /> },
          { name: "Slack", icon: <MessageSquare className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "Instant Notifications",
        description: "Get alerted the moment a lead comes in via SMS, email, or Slack — never miss a prospect.",
        icon: <Smartphone className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "Twilio", icon: <Phone className="w-3.5 h-3.5" /> },
          { name: "Slack", icon: <MessageSquare className="w-3.5 h-3.5" /> },
          { name: "Gmail", icon: <Mail className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
    ],
  },
  {
    icon: Wrench,
    title: "Custom AI Builds",
    description: "We build fully tailored AI systems — from internal operations and client communication to complex multi-step processes or even outbound calling AI agents.",
    features: [
      "Fully tailored AI solutions",
      "Multi-step process automation",
      "Outbound AI calling agents",
      "Internal operations tools",
      "API & system integrations",
      "Ongoing support & iteration",
    ],
    cards: [
      {
        title: "API Integrations",
        description: "Connect any system with custom API integrations built specifically for your workflow.",
        icon: <Code className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "Zapier", icon: <Zap className="w-3.5 h-3.5" /> },
          { name: "Stripe", icon: <CreditCard className="w-3.5 h-3.5" /> },
          { name: "Twilio", icon: <Phone className="w-3.5 h-3.5" /> },
          { name: "HubSpot", icon: <Users className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "AI Agents",
        description: "Deploy intelligent agents that handle complex, multi-step tasks autonomously.",
        icon: <Bot className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "GoHighLevel", icon: <BarChart3 className="w-3.5 h-3.5" /> },
          { name: "Twilio", icon: <Phone className="w-3.5 h-3.5" /> },
          { name: "Slack", icon: <MessageSquare className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "Operations Tools",
        description: "Internal dashboards, reporting systems, and automation tools built to your specs.",
        icon: <Settings className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "Google Calendar", icon: <Calendar className="w-3.5 h-3.5" /> },
          { name: "Slack", icon: <MessageSquare className="w-3.5 h-3.5" /> },
          { name: "Gmail", icon: <Mail className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
    ],
  },
  {
    icon: MessageSquare,
    title: "AI Website Chatbot",
    description: "Give your website a smart 24/7 AI chatbot that instantly answers questions, guides visitors, qualifies leads, books appointments, and connects to your real data.",
    features: [
      "24/7 visitor engagement",
      "Lead qualification & capture",
      "Appointment booking via chat",
      "Custom knowledge base training",
      "Multi-language support",
      "Analytics & conversation insights",
    ],
    cards: [
      {
        title: "Live Chat AI",
        description: "Engage every visitor instantly with AI that understands your business inside and out.",
        icon: <MessageCircle className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "WordPress", icon: <Globe className="w-3.5 h-3.5" /> },
          { name: "GoHighLevel", icon: <BarChart3 className="w-3.5 h-3.5" /> },
          { name: "HubSpot", icon: <Users className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "Lead Capture Bot",
        description: "Qualify and capture leads through natural conversation — no forms needed.",
        icon: <UserCheck className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "HubSpot", icon: <Users className="w-3.5 h-3.5" /> },
          { name: "Gmail", icon: <Mail className="w-3.5 h-3.5" /> },
          { name: "Zapier", icon: <Zap className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "Chat Analytics",
        description: "Track conversations, measure satisfaction, and identify trends across all interactions.",
        icon: <BarChart3 className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "Slack", icon: <MessageSquare className="w-3.5 h-3.5" /> },
          { name: "Gmail", icon: <Mail className="w-3.5 h-3.5" /> },
          { name: "Google Calendar", icon: <Calendar className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
    ],
  },
  {
    icon: Mail,
    title: "AI-Powered Lead Outreach",
    description: "Automate your email and text outreach using AI-driven messages that contact prospects instantly, personalize every interaction, and follow up automatically.",
    features: [
      "Personalized AI-driven messaging",
      "Automated email & SMS sequences",
      "Smart follow-up scheduling",
      "A/B testing & optimization",
      "CRM integration & tracking",
      "Warm lead nurturing flows",
    ],
    cards: [
      {
        title: "Email Sequences",
        description: "AI-crafted email campaigns that personalize every message for maximum engagement.",
        icon: <Mail className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "Gmail", icon: <Mail className="w-3.5 h-3.5" /> },
          { name: "Outlook", icon: <Send className="w-3.5 h-3.5" /> },
          { name: "GoHighLevel", icon: <BarChart3 className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "SMS Campaigns",
        description: "Reach prospects directly with personalized text messages and automated follow-ups.",
        icon: <Smartphone className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "Twilio", icon: <Phone className="w-3.5 h-3.5" /> },
          { name: "GoHighLevel", icon: <BarChart3 className="w-3.5 h-3.5" /> },
          { name: "HubSpot", icon: <Users className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
      {
        title: "Lead Nurturing",
        description: "Automated drip campaigns that warm up leads and move them through your funnel.",
        icon: <Users className="w-6 h-6 text-primary" />,
        platforms: [
          { name: "HubSpot", icon: <Users className="w-3.5 h-3.5" /> },
          { name: "Zapier", icon: <Zap className="w-3.5 h-3.5" /> },
          { name: "Stripe", icon: <CreditCard className="w-3.5 h-3.5" /> },
          { name: "+more", icon: <Zap className="w-3.5 h-3.5" /> },
        ],
      },
    ],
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

      {/* Services Detail */}
      <section className="py-20 bg-background relative z-10">
        <div className="container mx-auto px-4">
          <div className="space-y-32">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                >
                  {/* Service header */}
                  <div className="text-center max-w-2xl mx-auto mb-12">
                    <div className="inline-flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.title}</h2>
                    <p className="text-muted-foreground leading-relaxed text-lg">{service.description}</p>
                  </div>

                  {/* Feature cards grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {service.cards.map((card, cardIdx) => (
                      <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: cardIdx * 0.15, duration: 0.5 }}
                      >
                        <ServiceFeatureCard
                          title={card.title}
                          description={card.description}
                          icon={card.icon}
                          platforms={card.platforms}
                        />
                      </motion.div>
                    ))}
                  </div>

                  {/* What's included */}
                  <div className="relative rounded-2xl border border-white/10 bg-card/50 backdrop-blur-sm p-8">
                    <GlowingEffect spread={60} glow={true} disabled={false} proximity={100} borderWidth={1.5} />
                    <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                      <div className="lg:w-1/3">
                        <h3 className="text-lg font-semibold text-foreground mb-2">What's Included</h3>
                        <p className="text-sm text-muted-foreground">Everything you need to get started.</p>
                      </div>
                      <ul className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTA link */}
                  <div className="text-center mt-8">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 whitespace-nowrap text-primary hover:text-primary/80 font-medium transition-colors"
                    >
                      Get Started with {service.title.split(" ")[0]} {service.title.split(" ")[1]} <ArrowRight className="w-4 h-4 shrink-0" />
                    </Link>
                  </div>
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
