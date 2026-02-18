import { useEffect, useRef } from "react";
import { Calendar, Mail, CreditCard, Phone, Zap, Globe, BarChart3, MessageSquare, Send, Users } from "lucide-react";

const integrations = [
  { name: "Google Calendar", icon: <Calendar className="w-5 h-5" /> },
  { name: "Gmail", icon: <Mail className="w-5 h-5" /> },
  { name: "Stripe", icon: <CreditCard className="w-5 h-5" /> },
  { name: "Twilio", icon: <Phone className="w-5 h-5" /> },
  { name: "Zapier", icon: <Zap className="w-5 h-5" /> },
  { name: "Outlook", icon: <Send className="w-5 h-5" /> },
  { name: "WordPress", icon: <Globe className="w-5 h-5" /> },
  { name: "GoHighLevel", icon: <BarChart3 className="w-5 h-5" /> },
  { name: "Slack", icon: <MessageSquare className="w-5 h-5" /> },
  { name: "HubSpot", icon: <Users className="w-5 h-5" /> },
];

export function LogoMarquee() {
  return (
    <div className="w-full overflow-hidden">
      <p className="text-center text-xs text-muted-foreground mb-6 tracking-wide">
        Integrates seamlessly with tools modern businesses already use.
      </p>
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-card to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-card to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee">
          {[...integrations, ...integrations, ...integrations].map((item, i) => (
            <div
              key={`${item.name}-${i}`}
              className="flex items-center gap-2 px-6 shrink-0 text-muted-foreground/60 hover:text-muted-foreground transition-colors"
            >
              {item.icon}
              <span className="text-sm font-medium whitespace-nowrap">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
