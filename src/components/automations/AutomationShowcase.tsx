import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Brain,
  Mic,
  ClipboardCheck,
  Calendar,
  Mail,
  Database,
  CalendarCheck,
  Zap,
  Cog,
  Users,
  Bell,
  BarChart3,
  CheckCircle,
  FileText,
  UserCheck,
  XCircle,
  Send,
  Wrench,
  Code,
  TestTube2,
  Rocket,
  Activity,
  MessageSquare,
  MessageCircle,
  UserPlus,
  Target,
  Sparkles,
  Eye,
  RefreshCw,
  Bot,
  GitBranch,
  PhoneCall,
  User,
} from "lucide-react";
import AutomationFlow, {
  type FlowNode,
  type FlowEdge,
} from "./AutomationFlow";
import { cn } from "@/lib/utils";

/* ============================
   Flow Configs for each service
   ============================ */

const receptionistNodes: FlowNode[] = [
  // Primary flow
  { id: "call", x: 10, y: 160, w: 130, h: 48, label: "Incoming Call", icon: <PhoneCall size={16} />, type: "start" },
  { id: "ai", x: 185, y: 150, w: 165, h: 68, label: "AI Receptionist Answers", icon: <Brain size={16} />, type: "ai", subtext: "Responds instantly, 24/7" },
  { id: "intent", x: 400, y: 155, w: 160, h: 58, label: "Understands Caller Intent", icon: <GitBranch size={16} />, type: "process", rotatingSubtext: ["New customer inquiry", "Existing customer", "Booking request", "Question", "Emergency"] },

  // Branch 1: New Lead (top)
  { id: "capture", x: 620, y: 20, w: 145, h: 44, label: "Capture Lead Details", icon: <User size={16} />, type: "process", subtext: "name, phone, service" },
  { id: "crm", x: 800, y: 20, w: 120, h: 44, label: "Save to CRM", icon: <Database size={16} />, type: "output" },
  { id: "notify", x: 955, y: 2, w: 165, h: 44, label: "Notify Business Owner", icon: <Bell size={16} />, type: "output", subtext: "instant call summary" },
  { id: "sendConf", x: 955, y: 58, w: 185, h: 44, label: "Send Confirmation to Caller", icon: <Send size={16} />, type: "output" },

  // Branch 2: Appointment Booking (middle)
  { id: "checkCal", x: 620, y: 148, w: 135, h: 44, label: "Check Calendar", icon: <Calendar size={16} />, type: "process" },
  { id: "bookAppt", x: 790, y: 148, w: 140, h: 44, label: "Book Appointment", icon: <CalendarCheck size={16} />, type: "process" },
  { id: "updateCal", x: 965, y: 128, w: 135, h: 44, label: "Update Calendar", icon: <Calendar size={16} />, type: "output" },
  { id: "sendBook", x: 965, y: 184, w: 185, h: 44, label: "Send Booking Confirmation", icon: <Mail size={16} />, type: "output" },

  // Branch 3: FAQ (bottom)
  { id: "answerQ", x: 620, y: 280, w: 175, h: 44, label: "Answer Questions Instantly", icon: <MessageCircle size={16} />, type: "process" },
  { id: "callerHelp", x: 830, y: 280, w: 120, h: 44, label: "Caller Helped", icon: <CheckCircle size={16} />, type: "output" },

  // Convergence
  { id: "done", x: 1180, y: 152, w: 175, h: 60, label: "Call Handled Successfully", icon: <CheckCircle size={16} />, type: "output", rotatingSubtext: ["Lead captured", "Appointment booked", "Question answered"] },
];

const receptionistEdges: FlowEdge[] = [
  // Primary
  { id: "r1", d: "M 140 184 L 185 184", duration: 2, delay: 0 },
  { id: "r2", d: "M 350 184 L 400 184", duration: 2, delay: 0.8 },

  // Branch splits from intent
  { id: "r3", d: "M 560 175 C 590 175 590 42 620 42", duration: 2.5, delay: 1.8, label: "New Lead", labelX: 590, labelY: 95 },
  { id: "r4", d: "M 560 184 L 620 170", duration: 2, delay: 2.0, label: "Booking", labelX: 590, labelY: 175 },
  { id: "r5", d: "M 560 195 C 590 195 590 302 620 302", duration: 2.5, delay: 2.2, label: "FAQ", labelX: 590, labelY: 260 },

  // Branch 1: Lead
  { id: "r6", d: "M 765 42 L 800 42", duration: 1.8, delay: 3 },
  { id: "r7", d: "M 920 42 C 940 42 940 24 955 24", duration: 2, delay: 3.8 },
  { id: "r8", d: "M 920 42 C 940 42 940 80 955 80", duration: 2, delay: 4.0 },

  // Branch 2: Booking
  { id: "r9", d: "M 755 170 L 790 170", duration: 1.8, delay: 3.2 },
  { id: "r10", d: "M 930 170 C 950 170 950 150 965 150", duration: 2, delay: 4.2 },
  { id: "r11", d: "M 930 170 C 950 170 950 206 965 206", duration: 2, delay: 4.4 },

  // Branch 3: FAQ
  { id: "r12", d: "M 795 302 L 830 302", duration: 1.8, delay: 3.4 },

  // Convergence
  { id: "r13", d: "M 1140 80 C 1160 80 1160 180 1180 180", duration: 2.5, delay: 5.0 },
  { id: "r14", d: "M 1150 206 C 1165 206 1165 185 1180 185", duration: 2.5, delay: 5.3 },
  { id: "r15", d: "M 950 302 C 1060 302 1060 190 1180 190", duration: 2.8, delay: 5.6 },
];

const workflowNodes: FlowNode[] = [
  // Primary flow
  { id: "trigger", x: 10, y: 160, w: 150, h: 48, label: "New Event Detected", icon: <Zap size={16} />, type: "start", rotatingSubtext: ["New lead form submitted", "Customer sends email", "New job request received", "Client books service"] },
  { id: "ai", x: 210, y: 150, w: 175, h: 68, label: "AI Automation Engine", icon: <Brain size={16} />, type: "ai", subtext: "Understands and processes the request" },

  // Branch 1: Task Creation (top)
  { id: "createTask", x: 460, y: 20, w: 130, h: 44, label: "Create Task", icon: <ClipboardCheck size={16} />, type: "process", subtext: "Automatically generates task" },
  { id: "assignTeam", x: 630, y: 20, w: 130, h: 44, label: "Assign to Team", icon: <Users size={16} />, type: "output", subtext: "Routes to correct person" },
  { id: "notifyTeam", x: 800, y: 20, w: 145, h: 44, label: "Send Notification", icon: <Bell size={16} />, type: "output", subtext: "Instant alert sent" },

  // Branch 2: CRM & Lead Management (middle)
  { id: "extractInfo", x: 460, y: 155, w: 175, h: 44, label: "Extract Customer Details", icon: <User size={16} />, type: "process" },
  { id: "updateCRM", x: 675, y: 135, w: 155, h: 44, label: "Update CRM Record", icon: <Database size={16} />, type: "output" },
  { id: "notifyOwner", x: 675, y: 195, w: 130, h: 44, label: "Notify Owner", icon: <Bell size={16} />, type: "output", subtext: "Lead summary delivered" },

  // Branch 3: Customer Response (bottom)
  { id: "genResponse", x: 460, y: 290, w: 155, h: 44, label: "Generate Response", icon: <MessageCircle size={16} />, type: "process" },
  { id: "sendReply", x: 660, y: 290, w: 185, h: 44, label: "Send Reply to Customer", icon: <Send size={16} />, type: "output" },

  // Convergence
  { id: "done", x: 990, y: 152, w: 180, h: 60, label: "Workflow Completed", icon: <CheckCircle size={16} />, type: "output", rotatingSubtext: ["Task created and assigned", "CRM updated", "Customer responded to", "Process handled automatically"] },
];

const workflowEdges: FlowEdge[] = [
  // Primary
  { id: "w1", d: "M 160 184 L 210 184", duration: 2, delay: 0 },

  // Branch splits from AI engine
  { id: "w2", d: "M 385 175 C 420 175 420 42 460 42", duration: 2.5, delay: 1.0, label: "Tasks", labelX: 420, labelY: 95 },
  { id: "w3", d: "M 385 184 L 460 177", duration: 2, delay: 1.2, label: "CRM", labelX: 420, labelY: 178 },
  { id: "w4", d: "M 385 195 C 420 195 420 312 460 312", duration: 2.5, delay: 1.4, label: "Reply", labelX: 420, labelY: 265 },

  // Branch 1: Task
  { id: "w5", d: "M 590 42 L 630 42", duration: 1.8, delay: 2.2 },
  { id: "w6", d: "M 760 42 L 800 42", duration: 1.8, delay: 3.0 },

  // Branch 2: CRM
  { id: "w7", d: "M 635 177 C 655 177 655 157 675 157", duration: 2, delay: 2.4 },
  { id: "w8", d: "M 635 177 C 655 177 655 217 675 217", duration: 2, delay: 2.6 },

  // Branch 3: Response
  { id: "w9", d: "M 615 312 L 660 312", duration: 1.8, delay: 2.6 },

  // Convergence
  { id: "w10", d: "M 945 42 C 965 42 965 180 990 180", duration: 2.5, delay: 3.8 },
  { id: "w11", d: "M 830 217 C 900 217 900 185 990 185", duration: 2.5, delay: 3.6 },
  { id: "w12", d: "M 845 312 C 910 312 910 190 990 190", duration: 2.8, delay: 3.4 },
];

const leadIntakeNodes: FlowNode[] = [
  // Primary flow
  { id: "lead", x: 10, y: 160, w: 150, h: 48, label: "New Lead Received", icon: <FileText size={16} />, type: "start", rotatingSubtext: ["Website form submitted", "Inbound call received", "Customer inquiry received", "Quote request submitted"] },
  { id: "ai", x: 210, y: 150, w: 175, h: 68, label: "AI Lead Intake Assistant", icon: <Brain size={16} />, type: "ai", subtext: "Captures and analyzes lead information instantly" },
  { id: "qualify", x: 440, y: 155, w: 130, h: 58, label: "Qualify Lead", icon: <GitBranch size={16} />, type: "process", rotatingSubtext: ["Evaluates service needs", "Checks location and job type", "Determines lead priority"] },

  // Path A: Qualified (top)
  { id: "qualified", x: 640, y: 30, w: 130, h: 44, label: "Lead Qualified", icon: <UserCheck size={16} />, type: "process", subtext: "Ready for follow-up" },
  { id: "crmA", x: 820, y: -10, w: 120, h: 44, label: "Save to CRM", icon: <Database size={16} />, type: "output", subtext: "Lead stored automatically" },
  { id: "notifyA", x: 820, y: 46, w: 170, h: 44, label: "Notify Business Owner", icon: <Bell size={16} />, type: "output", subtext: "Instant lead alert" },
  { id: "assignA", x: 820, y: 102, w: 140, h: 44, label: "Assign to Team", icon: <Users size={16} />, type: "output", subtext: "Ready for follow-up" },
  { id: "respondA", x: 820, y: 158, w: 175, h: 44, label: "Send Response to Lead", icon: <Send size={16} />, type: "output", rotatingSubtext: ["Confirmation email sent", "Follow-up message sent"] },

  // Path B: Not Ready (bottom)
  { id: "notReady", x: 640, y: 280, w: 130, h: 44, label: "Not Ready Yet", icon: <XCircle size={16} />, type: "process", subtext: "Requires nurturing" },
  { id: "nurtureB", x: 820, y: 265, w: 185, h: 44, label: "Add to Nurture Sequence", icon: <Mail size={16} />, type: "output", subtext: "Automated follow-ups scheduled" },
  { id: "storeB", x: 820, y: 325, w: 170, h: 44, label: "Store Lead for Future", icon: <Database size={16} />, type: "output" },

  // Convergence
  { id: "done", x: 1060, y: 152, w: 200, h: 60, label: "Lead Processed Automatically", icon: <CheckCircle size={16} />, type: "output", rotatingSubtext: ["Ready for follow-up", "Stored and organized", "Business notified instantly", "No leads missed"] },
];

const leadIntakeEdges: FlowEdge[] = [
  // Primary
  { id: "l1", d: "M 160 184 L 210 184", duration: 2, delay: 0 },
  { id: "l2", d: "M 385 184 L 440 184", duration: 2, delay: 0.8 },

  // Branch splits
  { id: "l3", d: "M 570 175 C 605 175 605 52 640 52", duration: 2.5, delay: 1.8, label: "✓ Qualified", labelX: 605, labelY: 100 },
  { id: "l4", d: "M 570 195 C 605 195 605 302 640 302", duration: 2.5, delay: 2.0, label: "✗ Not Ready", labelX: 605, labelY: 260 },

  // Path A outputs
  { id: "l5", d: "M 770 52 C 795 52 795 12 820 12", duration: 2, delay: 2.8 },
  { id: "l6", d: "M 770 52 C 795 52 795 68 820 68", duration: 2, delay: 3.1 },
  { id: "l7", d: "M 770 52 C 795 52 795 124 820 124", duration: 2, delay: 3.4 },
  { id: "l8", d: "M 770 52 C 795 52 795 180 820 180", duration: 2, delay: 3.7 },

  // Path B outputs
  { id: "l9", d: "M 770 302 C 795 302 795 287 820 287", duration: 2, delay: 2.8 },
  { id: "l10", d: "M 770 302 C 795 302 795 347 820 347", duration: 2, delay: 3.1 },

  // Convergence
  { id: "l11", d: "M 995 180 C 1025 180 1025 180 1060 180", duration: 2.5, delay: 4.5 },
  { id: "l12", d: "M 1005 347 C 1030 347 1030 190 1060 190", duration: 2.8, delay: 4.2 },
];

const customAINodes: FlowNode[] = [
  // Primary flow
  { id: "req", x: 10, y: 160, w: 155, h: 48, label: "Client Requirements", icon: <Sparkles size={16} />, type: "start", rotatingSubtext: ["Business automation request", "Custom AI system needed", "Unique workflow requirements", "New automation opportunity"] },
  { id: "design", x: 215, y: 150, w: 180, h: 68, label: "Design Custom AI System", icon: <Brain size={16} />, type: "ai", subtext: "Architecture tailored to business needs" },
  { id: "build", x: 450, y: 155, w: 185, h: 58, label: "Build Custom Components", icon: <Code size={16} />, type: "process", rotatingSubtext: ["Develop automation logic", "Create AI workflows", "Configure integrations", "Build custom behaviors"] },

  // Branch A
  { id: "integrate", x: 700, y: 15, w: 180, h: 44, label: "Connect Business Systems", icon: <Cog size={16} />, type: "output", rotatingSubtext: ["CRM integration", "Calendar integration", "Email integration", "API integrations"] },
  // Branch B
  { id: "automate", x: 700, y: 100, w: 150, h: 44, label: "Automate Tasks", icon: <Zap size={16} />, type: "output", rotatingSubtext: ["Task automation", "Workflow automation", "Process automation"] },
  // Branch C
  { id: "agents", x: 700, y: 185, w: 155, h: 44, label: "Deploy AI Agents", icon: <Bot size={16} />, type: "output", rotatingSubtext: ["Voice agents", "Chat agents", "Internal assistants"] },
  // Branch D
  { id: "actions", x: 700, y: 270, w: 190, h: 44, label: "Execute Automated Actions", icon: <Send size={16} />, type: "output", rotatingSubtext: ["Send emails", "Route requests", "Process data", "Trigger workflows"] },

  // Convergence
  { id: "done", x: 960, y: 135, w: 210, h: 60, label: "Custom AI System Deployed", icon: <Rocket size={16} />, type: "output", rotatingSubtext: ["Fully operational", "Automating business processes", "Tailored to business needs", "Running continuously"] },
];

const customAIEdges: FlowEdge[] = [
  // Primary
  { id: "c1", d: "M 165 184 L 215 184", duration: 2, delay: 0 },
  { id: "c2", d: "M 395 184 L 450 184", duration: 2, delay: 0.8 },

  // Branch splits
  { id: "c3", d: "M 635 170 C 665 170 665 37 700 37", duration: 2.5, delay: 1.8 },
  { id: "c4", d: "M 635 178 C 665 178 665 122 700 122", duration: 2.2, delay: 2.0 },
  { id: "c5", d: "M 635 190 C 665 190 665 207 700 207", duration: 2.2, delay: 2.2 },
  { id: "c6", d: "M 635 198 C 665 198 665 292 700 292", duration: 2.5, delay: 2.4 },

  // Convergence
  { id: "c7", d: "M 880 37 C 920 37 920 160 960 160", duration: 2.5, delay: 3.2 },
  { id: "c8", d: "M 850 122 C 905 122 905 163 960 163", duration: 2.5, delay: 3.4 },
  { id: "c9", d: "M 855 207 C 905 207 905 168 960 168", duration: 2.5, delay: 3.6 },
  { id: "c10", d: "M 890 292 C 925 292 925 173 960 173", duration: 2.5, delay: 3.8 },
];

const chatbotNodes: FlowNode[] = [
  // Primary
  { id: "visitor", x: 10, y: 185, w: 145, h: 48, label: "Website Visitor", icon: <MessageSquare size={16} />, type: "start", rotatingSubtext: ["Visitor browsing services", "Potential customer on website", "Customer viewing service page", "New visitor arrives"] },
  { id: "ai", x: 205, y: 175, w: 160, h: 68, label: "AI Chatbot Responds", icon: <Bot size={16} />, type: "ai", subtext: "Engages instantly and starts conversation" },

  // Path A: Answer Questions (top)
  { id: "understandQ", x: 430, y: 10, w: 160, h: 44, label: "Understands Question", icon: <MessageCircle size={16} />, type: "process", rotatingSubtext: ["Service questions", "Pricing questions", "Availability questions"] },
  { id: "instantAns", x: 630, y: -5, w: 130, h: 44, label: "Instant Answer", icon: <CheckCircle size={16} />, type: "output" },
  { id: "resolved", x: 630, y: 50, w: 145, h: 44, label: "Question Resolved", icon: <CheckCircle size={16} />, type: "output", subtext: "Visitor gets immediate help" },

  // Path B: Capture Lead (upper-middle)
  { id: "captureLead", x: 430, y: 110, w: 155, h: 44, label: "Capture Lead Details", icon: <User size={16} />, type: "process", rotatingSubtext: ["Name", "Phone number", "Service needed"] },
  { id: "saveLead", x: 630, y: 95, w: 110, h: 44, label: "Save Lead", icon: <Database size={16} />, type: "output" },
  { id: "notifyOwnerB", x: 780, y: 80, w: 170, h: 44, label: "Notify Business Owner", icon: <Bell size={16} />, type: "output" },
  { id: "sendConfB", x: 780, y: 136, w: 195, h: 44, label: "Send Confirmation to Visitor", icon: <Send size={16} />, type: "output" },

  // Path C: Book Appointment (lower-middle)
  { id: "checkAvail", x: 430, y: 210, w: 145, h: 44, label: "Check Availability", icon: <Calendar size={16} />, type: "process" },
  { id: "bookAppt", x: 615, y: 195, w: 140, h: 44, label: "Book Appointment", icon: <CalendarCheck size={16} />, type: "output" },
  { id: "updateCalC", x: 795, y: 195, w: 135, h: 44, label: "Update Calendar", icon: <Calendar size={16} />, type: "output" },
  { id: "sendBookC", x: 795, y: 250, w: 190, h: 44, label: "Send Booking Confirmation", icon: <Mail size={16} />, type: "output" },

  // Path D: Escalate (bottom)
  { id: "escalate", x: 430, y: 315, w: 155, h: 44, label: "Escalate to Human", icon: <UserPlus size={16} />, type: "process" },
  { id: "notifyTeamD", x: 630, y: 300, w: 125, h: 44, label: "Notify Team", icon: <Bell size={16} />, type: "output" },
  { id: "liveAgent", x: 795, y: 290, w: 160, h: 44, label: "Connect to Live Agent", icon: <Users size={16} />, type: "output" },
  { id: "callback", x: 795, y: 346, w: 155, h: 44, label: "Request Callback", icon: <Phone size={16} />, type: "output" },

  // Convergence
  { id: "done", x: 1030, y: 178, w: 195, h: 60, label: "Conversation Completed", icon: <CheckCircle size={16} />, type: "output", rotatingSubtext: ["Visitor helped", "Lead captured", "Appointment booked", "Request handled"] },
];

const chatbotEdges: FlowEdge[] = [
  // Primary
  { id: "b1", d: "M 155 209 L 205 209", duration: 2, delay: 0 },

  // Branch splits
  { id: "b2", d: "M 365 195 C 395 195 395 32 430 32", duration: 2.5, delay: 1.0, label: "FAQ", labelX: 398, labelY: 100 },
  { id: "b3", d: "M 365 203 C 395 203 395 132 430 132", duration: 2.3, delay: 1.2, label: "Lead", labelX: 398, labelY: 165 },
  { id: "b4", d: "M 365 215 C 395 215 395 232 430 232", duration: 2.3, delay: 1.4, label: "Book", labelX: 398, labelY: 225 },
  { id: "b5", d: "M 365 225 C 395 225 395 337 430 337", duration: 2.5, delay: 1.6, label: "Escalate", labelX: 395, labelY: 295 },

  // Path A
  { id: "b6", d: "M 590 32 C 610 32 610 17 630 17", duration: 1.8, delay: 2.2 },
  { id: "b7", d: "M 590 32 C 610 32 610 72 630 72", duration: 1.8, delay: 2.5 },

  // Path B
  { id: "b8", d: "M 585 132 L 630 117", duration: 1.8, delay: 2.4 },
  { id: "b9", d: "M 740 117 C 760 117 760 102 780 102", duration: 2, delay: 3.2 },
  { id: "b10", d: "M 740 117 C 760 117 760 158 780 158", duration: 2, delay: 3.4 },

  // Path C
  { id: "b11", d: "M 575 232 L 615 217", duration: 1.8, delay: 2.6 },
  { id: "b12", d: "M 755 217 L 795 217", duration: 1.8, delay: 3.4 },
  { id: "b13", d: "M 755 217 C 775 217 775 272 795 272", duration: 2, delay: 3.6 },

  // Path D
  { id: "b14", d: "M 585 337 L 630 322", duration: 1.8, delay: 2.8 },
  { id: "b15", d: "M 755 322 C 775 322 775 312 795 312", duration: 2, delay: 3.6 },
  { id: "b16", d: "M 755 322 C 775 322 775 368 795 368", duration: 2, delay: 3.8 },

  // Convergence
  { id: "b17", d: "M 775 72 C 900 72 900 200 1030 200", duration: 2.5, delay: 4.2 },
  { id: "b18", d: "M 975 158 C 1000 158 1000 205 1030 205", duration: 2.5, delay: 4.4 },
  { id: "b19", d: "M 985 272 C 1005 272 1005 212 1030 212", duration: 2.5, delay: 4.6 },
  { id: "b20", d: "M 955 368 C 990 368 990 218 1030 218", duration: 2.8, delay: 4.8 },
];

const outreachNodes: FlowNode[] = [
  // Primary
  { id: "list", x: 10, y: 200, w: 140, h: 48, label: "Prospect List", icon: <Target size={16} />, type: "start", rotatingSubtext: ["Target audience identified", "Lead list imported", "Prospects segmented", "Outreach list ready"] },
  { id: "ai", x: 200, y: 190, w: 165, h: 68, label: "AI Personalizes Outreach", icon: <Brain size={16} />, type: "ai", subtext: "Tailors messaging per prospect" },

  // Path A: Email (top)
  { id: "email", x: 430, y: 10, w: 170, h: 44, label: "Send Personalized Email", icon: <Mail size={16} />, type: "process" },
  { id: "trackOpens", x: 640, y: -5, w: 120, h: 44, label: "Track Opens", icon: <Eye size={16} />, type: "output" },
  { id: "trackRepliesA", x: 640, y: 50, w: 125, h: 44, label: "Track Replies", icon: <BarChart3 size={16} />, type: "output" },
  { id: "newLeadA", x: 810, y: 20, w: 155, h: 44, label: "New Lead Generated", icon: <UserPlus size={16} />, type: "output" },

  // Path B: SMS (upper-mid)
  { id: "sms", x: 430, y: 120, w: 165, h: 44, label: "Send Personalized SMS", icon: <MessageCircle size={16} />, type: "process" },
  { id: "trackRepliesB", x: 640, y: 120, w: 125, h: 44, label: "Track Replies", icon: <BarChart3 size={16} />, type: "output" },
  { id: "convoStarted", x: 810, y: 120, w: 165, h: 44, label: "Conversation Started", icon: <MessageSquare size={16} />, type: "output" },

  // Path C: AI Call (lower-mid)
  { id: "aiCall", x: 430, y: 230, w: 155, h: 44, label: "AI Voice Outreach", icon: <PhoneCall size={16} />, type: "process" },
  { id: "callDone", x: 630, y: 215, w: 130, h: 44, label: "Call Completed", icon: <CheckCircle size={16} />, type: "output" },
  { id: "interest", x: 630, y: 270, w: 140, h: 44, label: "Interest Detected", icon: <Sparkles size={16} />, type: "output" },
  { id: "qualLead", x: 810, y: 240, w: 140, h: 44, label: "Qualified Lead", icon: <UserCheck size={16} />, type: "output" },

  // Path D: Multi-Step (bottom)
  { id: "sequence", x: 430, y: 340, w: 185, h: 44, label: "Launch Outreach Sequence", icon: <RefreshCw size={16} />, type: "process", rotatingSubtext: ["Email + SMS sequence", "Multi-touch campaign"] },
  { id: "followUp", x: 655, y: 330, w: 135, h: 44, label: "Follow-Up Sent", icon: <Send size={16} />, type: "output" },
  { id: "response", x: 655, y: 385, w: 155, h: 44, label: "Response Received", icon: <Mail size={16} />, type: "output" },
  { id: "meetingBooked", x: 850, y: 355, w: 140, h: 44, label: "Meeting Booked", icon: <CalendarCheck size={16} />, type: "output" },

  // Convergence
  { id: "done", x: 1040, y: 190, w: 200, h: 60, label: "New Opportunity Created", icon: <CheckCircle size={16} />, type: "output", rotatingSubtext: ["Lead generated", "Conversation started", "Meeting booked", "Revenue opportunity created"] },
];

const outreachEdges: FlowEdge[] = [
  // Primary
  { id: "o1", d: "M 150 224 L 200 224", duration: 2, delay: 0 },

  // Branch splits
  { id: "o2", d: "M 365 210 C 395 210 395 32 430 32", duration: 2.5, delay: 1.0, label: "Email", labelX: 398, labelY: 108 },
  { id: "o3", d: "M 365 218 C 395 218 395 142 430 142", duration: 2.3, delay: 1.2, label: "SMS", labelX: 398, labelY: 178 },
  { id: "o4", d: "M 365 230 C 395 230 395 252 430 252", duration: 2.3, delay: 1.4, label: "Call", labelX: 398, labelY: 242 },
  { id: "o5", d: "M 365 240 C 395 240 395 362 430 362", duration: 2.5, delay: 1.6, label: "Sequence", labelX: 393, labelY: 310 },

  // Path A
  { id: "o6", d: "M 600 32 C 620 32 620 17 640 17", duration: 1.8, delay: 2.2 },
  { id: "o7", d: "M 600 32 C 620 32 620 72 640 72", duration: 1.8, delay: 2.4 },
  { id: "o8", d: "M 765 72 C 790 72 790 42 810 42", duration: 1.8, delay: 3.2 },

  // Path B
  { id: "o9", d: "M 595 142 L 640 142", duration: 1.8, delay: 2.4 },
  { id: "o10", d: "M 765 142 L 810 142", duration: 1.8, delay: 3.2 },

  // Path C
  { id: "o11", d: "M 585 252 C 607 252 607 237 630 237", duration: 1.8, delay: 2.6 },
  { id: "o12", d: "M 585 252 C 607 252 607 292 630 292", duration: 1.8, delay: 2.8 },
  { id: "o13", d: "M 770 292 C 790 292 790 262 810 262", duration: 1.8, delay: 3.6 },

  // Path D
  { id: "o14", d: "M 615 362 C 635 362 635 352 655 352", duration: 1.8, delay: 2.8 },
  { id: "o15", d: "M 615 362 C 635 362 635 407 655 407", duration: 1.8, delay: 3.0 },
  { id: "o16", d: "M 810 407 C 830 407 830 377 850 377", duration: 1.8, delay: 3.8 },

  // Convergence
  { id: "o17", d: "M 965 42 C 1000 42 1000 212 1040 212", duration: 2.5, delay: 4.0 },
  { id: "o18", d: "M 975 142 C 1005 142 1005 216 1040 216", duration: 2.5, delay: 4.2 },
  { id: "o19", d: "M 950 262 C 995 262 995 222 1040 222", duration: 2.5, delay: 4.4 },
  { id: "o20", d: "M 990 377 C 1015 377 1015 228 1040 228", duration: 2.8, delay: 4.6 },
];

/* ============================
   Service Tab Config
   ============================ */

const serviceFlows = [
  {
    id: "receptionist",
    label: "AI Receptionist",
    icon: <Phone size={14} />,
    nodes: receptionistNodes,
    edges: receptionistEdges,
    viewBox: "0 0 1380 360",
  },
  {
    id: "workflow",
    label: "Workflow Automation",
    icon: <Cog size={14} />,
    nodes: workflowNodes,
    edges: workflowEdges,
    viewBox: "0 0 1200 360",
  },
  {
    id: "leadintake",
    label: "Lead Intake",
    icon: <UserCheck size={14} />,
    nodes: leadIntakeNodes,
    edges: leadIntakeEdges,
    viewBox: "-10 -25 1310 430",
  },
  {
    id: "custom",
    label: "Custom AI Builds",
    icon: <Wrench size={14} />,
    nodes: customAINodes,
    edges: customAIEdges,
    viewBox: "0 0 1200 340",
  },
  {
    id: "chatbot",
    label: "AI Chatbot",
    icon: <MessageSquare size={14} />,
    nodes: chatbotNodes,
    edges: chatbotEdges,
    viewBox: "-10 -20 1280 430",
  },
  {
    id: "outreach",
    label: "Lead Outreach",
    icon: <Mail size={14} />,
    nodes: outreachNodes,
    edges: outreachEdges,
    viewBox: "-10 -20 1300 470",
  },
];

/* ============================
   Showcase Component
   ============================ */

export default function AutomationShowcase() {
  const [activeTab, setActiveTab] = useState("receptionist");
  const active = serviceFlows.find((f) => f.id === activeTab)!;

  return (
    <div className="w-full">
      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {serviceFlows.map((flow) => (
          <button
            key={flow.id}
            onClick={() => setActiveTab(flow.id)}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border",
              activeTab === flow.id
                ? "bg-primary/15 border-primary/50 text-primary glow-blue"
                : "bg-card border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
            )}
          >
            {flow.icon}
            <span className="hidden sm:inline">{flow.label}</span>
          </button>
        ))}
      </div>

      {/* Flow Diagram */}
      <div className="relative glass-card rounded-2xl p-4 md:p-8 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <AutomationFlow
              nodes={active.nodes}
              edges={active.edges}
              viewBox={active.viewBox || "0 0 900 340"}
            />
          </motion.div>
        </AnimatePresence>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 mt-6 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm border border-[#3b82f6] bg-[#0c1a2e]" /> Trigger
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm border border-[#06b6d4] bg-[#0c1f2e]" /> AI
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm border border-[#8b5cf6] bg-[#140c2e]" /> Process
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm border border-[#10b981] bg-[#0c2e1e]" /> Output
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#3b82f6] shadow-[0_0_8px_#3b82f6]" /> Data Flow
          </span>
        </div>

        {/* Customization note */}
        <p className="text-center text-xs text-muted-foreground mt-4 italic">
          All AI automations will be fully customized to your business workflow.
        </p>
      </div>
    </div>
  );
}
