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
  { id: "call", x: 10, y: 168, w: 125, h: 44, label: "Incoming Call", icon: <Phone size={16} />, type: "start" },
  { id: "ai", x: 195, y: 160, w: 120, h: 60, label: "AI Agent", icon: <Brain size={16} />, type: "ai" },
  { id: "qualify", x: 385, y: 168, w: 130, h: 44, label: "Qualify Lead", icon: <ClipboardCheck size={16} />, type: "process" },
  { id: "crm", x: 585, y: 78, w: 125, h: 44, label: "CRM Update", icon: <Database size={16} />, type: "output" },
  { id: "faq", x: 585, y: 148, w: 130, h: 44, label: "Answer FAQs", icon: <MessageCircle size={16} />, type: "process" },
  { id: "book", x: 585, y: 218, w: 135, h: 44, label: "Book Meeting", icon: <Calendar size={16} />, type: "process" },
  { id: "calendar", x: 785, y: 218, w: 115, h: 44, label: "Calendar", icon: <CalendarCheck size={16} />, type: "output" },
  { id: "emailOwner", x: 385, y: 48, w: 155, h: 44, label: "Email Owner (Rec.)", icon: <Mail size={16} />, type: "output" },
  { id: "emailConfirm", x: 785, y: 78, w: 145, h: 44, label: "Email Confirm", icon: <Send size={16} />, type: "output" },
];

const receptionistEdges: FlowEdge[] = [
  { id: "r1", d: "M 135 190 L 195 190", duration: 2, delay: 0 },
  { id: "r2", d: "M 315 190 C 350 190 350 70 385 70", duration: 2.5, delay: 0.8, label: "Recording", labelX: 340, labelY: 115 },
  { id: "r3", d: "M 315 190 L 385 190", duration: 2, delay: 1.2 },
  { id: "r4", d: "M 515 190 C 550 190 550 100 585 100", duration: 2.5, delay: 2.2 },
  { id: "r5", d: "M 515 190 C 550 190 550 170 585 170", duration: 2.5, delay: 2.5 },
  { id: "r6", d: "M 515 190 C 550 190 550 240 585 240", duration: 2.5, delay: 2.8 },
  { id: "r7", d: "M 720 240 L 785 240", duration: 2, delay: 3.5 },
  { id: "r8", d: "M 900 240 C 920 240 920 100 900 100 L 785 100", duration: 2.2, delay: 4.5, label: "Client & Owner", labelX: 855, labelY: 175 },
];

const workflowNodes: FlowNode[] = [
  { id: "trigger", x: 10, y: 148, w: 130, h: 44, label: "Trigger Event", icon: <Zap size={16} />, type: "start" },
  { id: "ai", x: 210, y: 140, w: 120, h: 60, label: "AI Engine", icon: <Brain size={16} />, type: "ai" },
  { id: "task", x: 405, y: 38, w: 140, h: 44, label: "Create Task", icon: <ClipboardCheck size={16} />, type: "process" },
  { id: "remind", x: 405, y: 148, w: 140, h: 44, label: "Auto Reminders", icon: <Bell size={16} />, type: "process" },
  { id: "track", x: 405, y: 258, w: 140, h: 44, label: "Track Progress", icon: <BarChart3 size={16} />, type: "process" },
  { id: "assign", x: 625, y: 38, w: 130, h: 44, label: "Assign Team", icon: <Users size={16} />, type: "output" },
  { id: "notify", x: 625, y: 148, w: 140, h: 44, label: "Send Notifications", icon: <Send size={16} />, type: "output" },
  { id: "complete", x: 625, y: 258, w: 130, h: 44, label: "Complete", icon: <CheckCircle size={16} />, type: "output" },
];

const workflowEdges: FlowEdge[] = [
  { id: "w1", d: "M 140 170 L 210 170", duration: 2, delay: 0 },
  { id: "w2", d: "M 330 170 C 367 170 367 60 405 60", duration: 2.5, delay: 0.8 },
  { id: "w3", d: "M 330 170 L 405 170", duration: 2, delay: 1.2 },
  { id: "w4", d: "M 330 170 C 367 170 367 280 405 280", duration: 2.5, delay: 1.6 },
  { id: "w5", d: "M 545 60 L 625 60", duration: 2, delay: 2.2 },
  { id: "w6", d: "M 545 170 L 625 170", duration: 2, delay: 2.6 },
  { id: "w7", d: "M 545 280 L 625 280", duration: 2, delay: 3 },
];

const leadIntakeNodes: FlowNode[] = [
  { id: "form", x: 10, y: 148, w: 125, h: 44, label: "Web Form", icon: <FileText size={16} />, type: "start" },
  { id: "ai", x: 205, y: 140, w: 130, h: 60, label: "AI Qualifier", icon: <Brain size={16} />, type: "ai" },
  { id: "qualified", x: 410, y: 120, w: 120, h: 44, label: "Qualified", icon: <UserCheck size={16} />, type: "process" },
  { id: "notready", x: 410, y: 268, w: 120, h: 44, label: "Not Ready", icon: <XCircle size={16} />, type: "process" },
  { id: "crm", x: 610, y: 40, w: 110, h: 44, label: "CRM", icon: <Database size={16} />, type: "output" },
  { id: "outreach", x: 610, y: 110, w: 155, h: 44, label: "Outreach (AI Agent)", icon: <Bot size={16} />, type: "process" },
  { id: "emailClient", x: 610, y: 180, w: 140, h: 44, label: "Email Client", icon: <Mail size={16} />, type: "output" },
  { id: "notifyTeam", x: 610, y: 250, w: 155, h: 44, label: "Notify Team", icon: <Bell size={16} />, type: "output" },
  { id: "nurture", x: 610, y: 330, w: 145, h: 44, label: "Nurture Emails", icon: <Mail size={16} />, type: "output" },
];

const leadIntakeEdges: FlowEdge[] = [
  { id: "l1", d: "M 135 170 L 205 170", duration: 2, delay: 0 },
  { id: "l2", d: "M 335 170 C 372 170 372 142 410 142", duration: 2.5, delay: 0.8, label: "✓ Yes", labelX: 375, labelY: 140 },
  { id: "l3", d: "M 335 170 C 372 170 372 290 410 290", duration: 2.5, delay: 1.4, label: "✗ No", labelX: 375, labelY: 260 },
  { id: "l4", d: "M 530 142 C 565 142 575 62 610 62", duration: 2, delay: 2.2 },
  { id: "l5", d: "M 530 142 C 565 142 575 132 610 132", duration: 2, delay: 2.6 },
  { id: "l6", d: "M 530 142 C 565 142 575 202 610 202", duration: 2, delay: 3.0 },
  { id: "l7", d: "M 530 142 C 565 142 575 272 610 272", duration: 2, delay: 3.4 },
  { id: "l8", d: "M 530 290 L 610 352", duration: 2, delay: 2.5 },
];

const customAINodes: FlowNode[] = [
  { id: "req", x: 10, y: 148, w: 130, h: 44, label: "Requirements", icon: <Sparkles size={16} />, type: "start" },
  { id: "design", x: 185, y: 140, w: 115, h: 60, label: "AI Design", icon: <Brain size={16} />, type: "ai" },
  { id: "build", x: 350, y: 148, w: 120, h: 44, label: "Development", icon: <Code size={16} />, type: "process" },
  { id: "test", x: 520, y: 148, w: 110, h: 44, label: "Testing", icon: <TestTube2 size={16} />, type: "process" },
  { id: "deploy", x: 680, y: 148, w: 110, h: 44, label: "Deploy", icon: <Rocket size={16} />, type: "output" },
  { id: "monitor", x: 680, y: 68, w: 110, h: 44, label: "Monitor", icon: <Activity size={16} />, type: "output" },
  { id: "iterate", x: 520, y: 68, w: 110, h: 44, label: "Iterate", icon: <RefreshCw size={16} />, type: "process" },
];

const customAIEdges: FlowEdge[] = [
  { id: "c1", d: "M 140 170 L 185 170", duration: 1.8, delay: 0 },
  { id: "c2", d: "M 300 170 L 350 170", duration: 1.8, delay: 0.7 },
  { id: "c3", d: "M 470 170 L 520 170", duration: 1.8, delay: 1.4 },
  { id: "c4", d: "M 630 170 L 680 170", duration: 1.8, delay: 2.1 },
  { id: "c5", d: "M 790 170 C 810 170 810 90 790 90 L 680 90", duration: 2.5, delay: 3 },
  { id: "c6", d: "M 520 90 C 490 90 490 148 520 148", duration: 2, delay: 4 },
];

const chatbotNodes: FlowNode[] = [
  { id: "visitor", x: 10, y: 148, w: 140, h: 44, label: "Website Visitor", icon: <MessageSquare size={16} />, type: "start" },
  { id: "ai", x: 220, y: 140, w: 120, h: 60, label: "AI Chatbot", icon: <Bot size={16} />, type: "ai" },
  { id: "answer", x: 415, y: 38, w: 135, h: 44, label: "Instant Answer", icon: <MessageCircle size={16} />, type: "process" },
  { id: "bookmeeting", x: 415, y: 148, w: 135, h: 44, label: "Book Meeting", icon: <Calendar size={16} />, type: "process" },
  { id: "escalate", x: 415, y: 258, w: 120, h: 44, label: "Escalate", icon: <UserPlus size={16} />, type: "process" },
  { id: "resolved", x: 630, y: 38, w: 120, h: 44, label: "Resolved", icon: <CheckCircle size={16} />, type: "output" },
  { id: "confirm", x: 630, y: 148, w: 140, h: 44, label: "Confirmations", icon: <Send size={16} />, type: "output" },
  { id: "emailOwner", x: 620, y: 218, w: 140, h: 44, label: "Email Owner", icon: <Mail size={16} />, type: "output" },
  { id: "agent", x: 620, y: 268, w: 120, h: 44, label: "Live Agent", icon: <Users size={16} />, type: "output" },
  { id: "callback", x: 620, y: 318, w: 155, h: 44, label: "Request Callback", icon: <Phone size={16} />, type: "output" },
];

const chatbotEdges: FlowEdge[] = [
  { id: "b1", d: "M 150 170 L 220 170", duration: 2, delay: 0 },
  { id: "b2", d: "M 340 170 C 377 170 377 60 415 60", duration: 2.5, delay: 0.8 },
  { id: "b3", d: "M 340 170 L 415 170", duration: 2, delay: 1.3 },
  { id: "b4", d: "M 340 170 C 377 170 377 280 415 280", duration: 2.5, delay: 1.8 },
  { id: "b5", d: "M 550 60 L 630 60", duration: 2, delay: 2.2 },
  { id: "b6", d: "M 550 170 L 630 170", duration: 2, delay: 2.6 },
  { id: "b7", d: "M 535 280 C 575 280 575 240 620 240", duration: 2, delay: 3 },
  { id: "b8", d: "M 535 280 C 575 280 575 290 620 290", duration: 2, delay: 3.4 },
  { id: "b9", d: "M 535 280 C 575 280 575 340 620 340", duration: 2, delay: 3.8 },
];

const outreachNodes: FlowNode[] = [
  { id: "list", x: 10, y: 148, w: 130, h: 44, label: "Prospect List", icon: <Target size={16} />, type: "start" },
  { id: "ai", x: 210, y: 140, w: 140, h: 60, label: "AI Personalize", icon: <Brain size={16} />, type: "ai" },
  { id: "email", x: 425, y: 38, w: 140, h: 44, label: "Email Campaign", icon: <Mail size={16} />, type: "process" },
  { id: "sms", x: 425, y: 148, w: 135, h: 44, label: "SMS Outreach", icon: <MessageCircle size={16} />, type: "process" },
  { id: "calls", x: 425, y: 258, w: 135, h: 44, label: "Call Sequence", icon: <Phone size={16} />, type: "process" },
  { id: "opens", x: 645, y: 38, w: 130, h: 44, label: "Track Opens", icon: <Eye size={16} />, type: "output" },
  { id: "replies", x: 645, y: 148, w: 135, h: 44, label: "Track Replies", icon: <BarChart3 size={16} />, type: "output" },
  { id: "convert", x: 645, y: 258, w: 140, h: 44, label: "Conversions", icon: <CheckCircle size={16} />, type: "output" },
];

const outreachEdges: FlowEdge[] = [
  { id: "o1", d: "M 140 170 L 210 170", duration: 2, delay: 0 },
  { id: "o2", d: "M 350 170 C 387 170 387 60 425 60", duration: 2.5, delay: 0.8 },
  { id: "o3", d: "M 350 170 L 425 170", duration: 2, delay: 1.2 },
  { id: "o4", d: "M 350 170 C 387 170 387 280 425 280", duration: 2.5, delay: 1.6 },
  { id: "o5", d: "M 565 60 L 645 60", duration: 2, delay: 2.2 },
  { id: "o6", d: "M 560 170 L 645 170", duration: 2, delay: 2.6 },
  { id: "o7", d: "M 560 280 L 645 280", duration: 2, delay: 3 },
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
    viewBox: "0 0 950 300",
  },
  {
    id: "workflow",
    label: "Workflow Automation",
    icon: <Cog size={14} />,
    nodes: workflowNodes,
    edges: workflowEdges,
    viewBox: "0 0 900 340",
  },
  {
    id: "leadintake",
    label: "Lead Intake",
    icon: <UserCheck size={14} />,
    nodes: leadIntakeNodes,
    edges: leadIntakeEdges,
    viewBox: "0 0 900 390",
  },
  {
    id: "custom",
    label: "Custom AI Builds",
    icon: <Wrench size={14} />,
    nodes: customAINodes,
    edges: customAIEdges,
    viewBox: "0 0 900 340",
  },
  {
    id: "chatbot",
    label: "AI Chatbot",
    icon: <MessageSquare size={14} />,
    nodes: chatbotNodes,
    edges: chatbotEdges,
    viewBox: "0 0 900 380",
  },
  {
    id: "outreach",
    label: "Lead Outreach",
    icon: <Mail size={14} />,
    nodes: outreachNodes,
    edges: outreachEdges,
    viewBox: "0 0 900 340",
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
