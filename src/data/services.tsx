import { Phone, Workflow, UserCheck, Wrench, MessageSquare, Mail } from "lucide-react";

export interface ContentSection {
  heading: string;
  body?: string;
  bullets?: string[];
}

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
  content: ContentSection[];
}

export const services: ServiceData[] = [
  {
    slug: "ai-receptionist",
    icon: Phone,
    title: "AI Receptionist & Call Handling",
    tagline: "Never miss a call again",
    description: "An AI receptionist is a custom-built virtual front desk designed to answer incoming calls, handle customer questions, capture lead details, and guide callers toward the right next step. For many businesses, missed calls lead directly to missed revenue.",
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
    content: [
      {
        heading: "What an AI Receptionist Can Do",
        body: "A custom AI receptionist handles all the front-end communication that typically interrupts your team throughout the day.",
        bullets: [
          "Answer calls after hours and when your team is busy",
          "Respond to common customer questions",
          "Collect names, phone numbers, email addresses, and service details",
          "Identify urgent situations and qualify new leads",
          "Send summaries to your team by email or text",
          "Route inquiries based on business rules",
          "Book appointments into a calendar or CRM when connected",
        ],
      },
      {
        heading: "Example of Missed Revenue",
        body: "Say Jeff's Plumbing Business misses an average of 2.5 calls per day. That's 12.5 missed calls per week, or about 50 per month. With an average job value of $200 and 60% being real service opportunities, that's 30 real opportunities missed — roughly $6,000 per month in potential revenue simply from unanswered calls. Even when a caller is not ready to book immediately, a well-built AI receptionist can still answer questions, create a better first impression, and help turn more inquiries into real opportunities.",
      },
      {
        heading: "Custom Built Around Your Business",
        body: "Every AI receptionist we build begins with a discovery call. This is where we learn how your business works, how your team currently handles calls, what types of questions customers ask, and what outcomes you want from the system.",
        bullets: [
          "How the receptionist should greet callers",
          "What questions it should ask and how it should respond",
          "How it should qualify leads and handle urgent calls",
          "Whether appointments should be booked directly",
          "Where summaries and notifications should be sent",
          "How the overall experience should sound for your brand",
        ],
      },
      {
        heading: "How an AI Receptionist Works",
        body: "When someone calls your business, the AI receptionist answers with a natural and professional voice. It can be trained on your services, business hours, service area, intake process, and frequently asked questions. Instead of sending the caller to voicemail, it guides the conversation intelligently and helps move the customer toward the next appropriate step.",
      },
      {
        heading: "How It Saves Time",
        body: "An AI receptionist saves time by reducing the repetitive front-end communication that interrupts your team throughout the day.",
        bullets: [
          "Reducing call interruptions during the workday",
          "Handling repetitive questions instantly",
          "Collecting customer details in a structured way",
          "Reducing voicemail backlog",
          "Improving response consistency",
          "Giving your team cleaner, more organized information",
        ],
      },
      {
        heading: "How It Saves Money",
        body: "A full-time receptionist or extra administrative support can be expensive. An AI receptionist creates a more scalable solution without requiring the same overhead. It also protects against the hidden cost of missed calls — when a customer calls and nobody answers, they often move on to the next company.",
        bullets: [
          "Reducing missed calls and missed revenue",
          "Improving lead capture during busy periods",
          "Lowering administrative burden",
          "Reducing the need for additional front-desk coverage",
          "Creating more consistent customer handling",
          "Helping businesses scale call coverage more efficiently",
        ],
      },
      {
        heading: "AI Receptionist Pricing",
        body: "Most setups begin with an initial setup fee covering custom system building, call flow design, training, tool connection, and end-to-end testing. After setup, there is typically a 7-day trial period followed by month-to-month pricing based on call volume.",
        bullets: [
          "Full-Time Coverage — AI answers every inbound call immediately",
          "Missed-Call Coverage — Calls go to AI only when your team can't answer",
          "After-Hours Coverage — AI handles calls when the business is closed",
        ],
      },
      {
        heading: "Who Uses AI Receptionists",
        body: "AI receptionist services are ideal for businesses that rely on inbound calls and cannot afford to miss opportunities.",
        bullets: [
          "Plumbing, HVAC, Electrical, Roofing, Landscaping",
          "Dental clinics, Medical offices, Med spas",
          "Garages and auto repair shops",
          "Restoration companies, Property services",
          "Law firms, Real estate offices",
          "Contractors and service businesses of all kinds",
        ],
      },
    ],
  },
  {
    slug: "workflow-automation",
    icon: Workflow,
    title: "Workflow Automation",
    tagline: "Your operations, on autopilot",
    description: "Workflow automation helps businesses remove repetitive manual tasks by creating systems that move information automatically from one step to the next. Rather than relying on staff to manually update tools, forward information, or trigger actions, workflow automation handles those processes with speed, consistency, and accuracy.",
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
    content: [
      {
        heading: "What Workflow Automation Can Do",
        body: "Workflow automation turns disconnected manual processes into clean, organized systems.",
        bullets: [
          "Move lead data into a CRM automatically",
          "Notify the right team member when a new inquiry comes in",
          "Trigger follow-up sequences",
          "Send booking confirmations",
          "Assign internal tasks",
          "Sync information across platforms",
          "Reduce manual copy-and-paste work",
          "Eliminate repetitive administrative steps",
        ],
      },
      {
        heading: "How It Works",
        body: "A workflow automation begins with a trigger — a phone call, form submission, missed call, appointment request, email, or CRM event. Once that trigger occurs, the system follows a series of rules and actions based on how your business wants the process handled. For example, a new form submission may create a CRM contact, notify a staff member, assign a service tag, send a confirmation email, create an internal task, and launch follow-up automatically.",
      },
      {
        heading: "Custom Built Around Your Operations",
        body: "Every workflow automation we build begins with understanding your current process. During discovery, we identify where time is being wasted, where information is getting lost, and what should happen automatically instead.",
        bullets: [
          "What triggers the automation",
          "What systems need to be connected",
          "What actions should happen automatically",
          "How information should move",
          "What notifications should be sent",
          "How the workflow should align with your operations",
        ],
      },
      {
        heading: "How It Saves Time",
        body: "Workflow automation saves time by removing low-value, repetitive work from your team.",
        bullets: [
          "Reducing manual data entry",
          "Eliminating repetitive admin tasks",
          "Speeding up communication",
          "Organizing lead handling automatically",
          "Reducing process bottlenecks",
          "Improving internal efficiency",
        ],
      },
      {
        heading: "How It Saves Money",
        body: "The financial value of workflow automation comes from improved efficiency and reduced operational waste.",
        bullets: [
          "Reducing labor spent on repetitive tasks",
          "Minimizing manual errors",
          "Improving speed of response",
          "Helping teams manage more volume without extra headcount",
          "Creating more reliable internal systems",
        ],
      },
      {
        heading: "Who Uses Workflow Automation",
        body: "Workflow automation is especially useful for businesses with recurring administrative processes.",
        bullets: [
          "Service businesses and agencies",
          "Dental and medical offices, Med spas",
          "Contractors and appointment-based businesses",
          "Legal firms and local businesses",
        ],
      },
    ],
  },
  {
    slug: "lead-intake",
    icon: UserCheck,
    title: "Lead Intake Automation",
    tagline: "Capture every lead, instantly",
    description: "Lead intake automation helps businesses capture, organize, qualify, and route new opportunities with greater speed and consistency. Instead of relying on staff to manually collect details, forward information, and remember next steps, lead intake automation creates a structured system that handles that process automatically.",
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
    content: [
      {
        heading: "What Lead Intake Automation Can Do",
        body: "Lead intake automation ensures the first stage of your sales and service process is handled with more structure and less friction.",
        bullets: [
          "Collect names, phone numbers, emails, and service details",
          "Identify urgency and qualify leads based on your business rules",
          "Notify the right team member",
          "Organize inquiries by service type",
          "Push information into a CRM",
          "Trigger confirmation messages",
          "Reduce delays in follow-up",
        ],
      },
      {
        heading: "How It Works",
        body: "A lead can come in through a phone call, website form, chatbot, contact page, or marketing campaign. Once that happens, the automation captures the information and sends it where it needs to go — logging the lead into your CRM, sending a summary to your team, assigning the inquiry internally, tagging by service type, and triggering follow-up automatically.",
      },
      {
        heading: "Custom Built Around Your Sales Flow",
        body: "Every business has a different intake process. That is why every lead intake automation we build is customized to the way your business qualifies and handles opportunities.",
        bullets: [
          "What information needs to be collected",
          "What questions should be asked",
          "How leads should be categorized",
          "Who should receive them",
          "What follow-up should happen",
          "What systems need to be updated",
        ],
      },
      {
        heading: "How It Saves Time",
        body: "Lead intake automation saves time by removing manual work from the front end of your pipeline.",
        bullets: [
          "Collecting information automatically",
          "Organizing lead data instantly",
          "Reducing internal back-and-forth",
          "Improving response speed",
          "Reducing time spent sorting and forwarding inquiries",
        ],
      },
      {
        heading: "How It Saves Money",
        body: "Lead intake automation helps reduce lost revenue by making sure opportunities are captured and routed more effectively.",
        bullets: [
          "Reducing missed leads",
          "Improving conversion through faster response",
          "Lowering admin workload",
          "Reducing manual handling errors",
          "Helping businesses handle more inquiries efficiently",
        ],
      },
      {
        heading: "Who Uses Lead Intake Automation",
        body: "Lead intake automation is ideal for businesses that rely on inbound inquiries.",
        bullets: [
          "Home service businesses and contractors",
          "Dental and medical offices, Med spas",
          "Law firms and agencies",
          "Real estate teams and service businesses",
        ],
      },
    ],
  },
  {
    slug: "custom-ai-builds",
    icon: Wrench,
    title: "Custom AI Builds",
    tagline: "Built exactly for your business",
    description: "Every business has repetitive work, disconnected processes, and operational inefficiencies that consume time and limit growth. That is where custom AI automation becomes valuable. At The Metric Lab, we build custom automation solutions designed around the way your business actually works.",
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
    content: [
      {
        heading: "What Custom Automation Can Include",
        body: "Some businesses need a single automation. Others need a connected system that ties multiple parts of the business together.",
        bullets: [
          "AI receptionists and AI voice agents",
          "Lead intake systems and workflow automation",
          "Chatbot automation and follow-up systems",
          "CRM automations and booking/scheduling workflows",
          "Internal alerts and notifications",
          "Cross-platform data syncing",
          "Custom operational logic based on your process",
        ],
      },
      {
        heading: "How It Works",
        body: "We begin with a discovery call to understand where your current bottlenecks are, what repetitive tasks are wasting time, where leads or information are being lost, what systems need to work together better, and what should happen automatically instead of manually. From there, we design and implement a custom automation that improves the way your business operates.",
      },
      {
        heading: "Why Custom Automation Matters",
        body: "Generic tools only solve part of the problem. Custom automation is valuable because it solves the specific inefficiencies inside your business. Instead of forcing your workflow into a template, custom automation allows the system to be built around your team, your services, your intake process, your follow-up flow, your operational goals, and your customer journey.",
      },
      {
        heading: "How It Saves Time",
        body: "Custom automation saves time by targeting the exact tasks that slow your business down the most.",
        bullets: [
          "Reducing repetitive admin work",
          "Lowering manual data entry",
          "Improving handoffs between team members",
          "Reducing internal delays",
          "Creating more consistent operations",
          "Helping your team stay focused on higher-value work",
        ],
      },
      {
        heading: "How It Saves Money",
        body: "Custom automation helps reduce wasted labor, lost opportunities, and the inefficiencies that come with disconnected systems.",
        bullets: [
          "Reducing staffing pressure",
          "Minimizing operational inefficiency",
          "Improving response and follow-up",
          "Lowering manual error",
          "Helping businesses scale more smoothly",
          "Increasing overall efficiency",
        ],
      },
      {
        heading: "Who Uses Custom Automation",
        body: "Custom automation is useful for nearly any business that wants to improve operations without adding unnecessary overhead.",
        bullets: [
          "Service businesses and healthcare practices",
          "Med spas, agencies, and contractors",
          "Law firms and real estate businesses",
          "Local businesses with repetitive operational processes",
        ],
      },
    ],
  },
  {
    slug: "ai-chatbot",
    icon: MessageSquare,
    title: "AI Website Chatbot",
    tagline: "Your 24/7 digital team member",
    description: "An AI chatbot is a website-based assistant that helps engage visitors, answer questions, collect lead details, and guide users toward taking action. Rather than leaving potential customers to browse your site without support, an AI chatbot creates immediate engagement and a more responsive digital experience.",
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
    content: [
      {
        heading: "What an AI Chatbot Can Do",
        body: "A well-built chatbot is not just a website feature. It is a lead generation and customer support tool.",
        bullets: [
          "Answer common website questions and explain services",
          "Collect contact details and qualify inbound leads",
          "Guide users toward booking or contact",
          "Support visitors outside business hours",
          "Reduce drop-off from your website",
          "Route inquiries into your internal systems",
        ],
      },
      {
        heading: "How It Works",
        body: "When someone lands on your website, the chatbot can engage them automatically and guide the conversation based on your business goals. It can answer questions, ask qualifying questions, and move the visitor toward the next step. A home service company may use a chatbot to collect service requests, a med spa to explain treatments and collect consultation leads, and a dental practice to support new patient inquiries.",
      },
      {
        heading: "Custom Built Around Your Website and Brand",
        body: "Every chatbot we build is customized to your business. During discovery, we determine what makes it truly yours.",
        bullets: [
          "What questions the chatbot should answer",
          "What information it should collect",
          "How it should qualify visitors",
          "What services it should guide users toward",
          "What tone should reflect your brand",
          "What systems it should connect into",
        ],
      },
      {
        heading: "How It Saves Time",
        body: "An AI chatbot saves time by handling repetitive website conversations automatically.",
        bullets: [
          "Answering common questions instantly",
          "Reducing manual inquiry handling",
          "Collecting lead information automatically",
          "Supporting visitors when your team is unavailable",
          "Improving the efficiency of website engagement",
        ],
      },
      {
        heading: "How It Saves Money",
        body: "An AI chatbot helps improve the value of your website traffic by converting more visitors into leads without requiring more staff.",
        bullets: [
          "Improving website lead capture",
          "Reducing missed opportunities",
          "Lowering the burden on your team",
          "Creating a more efficient digital front end",
          "Increasing the return from existing website traffic",
        ],
      },
      {
        heading: "Who Uses AI Chatbots",
        body: "AI chatbots work especially well for businesses that want stronger website lead conversion.",
        bullets: [
          "Service businesses and dental/medical practices",
          "Med spas, agencies, and contractors",
          "Local businesses and firms",
        ],
      },
    ],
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
    content: [
      {
        heading: "What AI-Powered Lead Outreach Can Do",
        body: "AI-powered outreach automates the process of reaching and engaging prospects so your team can focus on closing.",
        bullets: [
          "Contact prospects instantly via email and SMS",
          "Personalize every interaction using AI",
          "Follow up automatically on a smart schedule",
          "Nurture warm leads without manual effort",
          "Track engagement and optimize messaging",
          "Integrate with your CRM for full visibility",
        ],
      },
      {
        heading: "How It Works",
        body: "Once a lead enters your system — whether from a form, chatbot, call, or referral — the outreach automation kicks in. AI-driven messages are sent across email and SMS channels, personalized to the lead's details and interests. Follow-ups are scheduled automatically based on engagement, and your team is notified when a lead is ready for direct contact.",
      },
      {
        heading: "Custom Built Around Your Outreach Strategy",
        body: "Every outreach system we build is designed around how your business generates and nurtures opportunities.",
        bullets: [
          "What channels to use (email, SMS, or both)",
          "What messaging tone fits your brand",
          "How follow-ups should be sequenced",
          "What triggers a human handoff",
          "How leads should be scored and prioritized",
          "What CRM and tools to integrate with",
        ],
      },
      {
        heading: "How It Saves Time",
        body: "AI outreach saves time by automating the most repetitive parts of prospecting and follow-up.",
        bullets: [
          "Eliminating manual email drafting",
          "Automating follow-up scheduling",
          "Reducing time spent on cold outreach",
          "Keeping leads engaged without manual check-ins",
          "Streamlining the handoff from marketing to sales",
        ],
      },
      {
        heading: "How It Saves Money",
        body: "Automated outreach reduces the cost of acquiring new customers and makes your existing pipeline more productive.",
        bullets: [
          "Lowering cost per lead acquisition",
          "Improving conversion rates through consistent follow-up",
          "Reducing the need for additional sales staff",
          "Maximizing the value of every lead",
          "Helping businesses scale outreach without scaling headcount",
        ],
      },
      {
        heading: "Who Uses AI-Powered Lead Outreach",
        body: "AI outreach is ideal for businesses that need to engage prospects at scale.",
        bullets: [
          "Service businesses and agencies",
          "Real estate teams and contractors",
          "Med spas, dental practices, and law firms",
          "Any business with a sales pipeline to nurture",
        ],
      },
    ],
  },
];
