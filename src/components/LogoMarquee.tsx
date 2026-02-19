import { Calendar, Mail, CreditCard, Phone, Zap, Globe, BarChart3, MessageSquare, Send, Users, CalendarCheck } from "lucide-react";

const integrations = [
  { name: "Google Calendar", icon: <Calendar className="w-7 h-7" /> },
  { name: "Gmail", icon: <Mail className="w-7 h-7" /> },
  { name: "Stripe", icon: <CreditCard className="w-7 h-7" /> },
  { name: "Twilio", icon: <Phone className="w-7 h-7" /> },
  { name: "Zapier", icon: <Zap className="w-7 h-7" /> },
  { name: "Outlook", icon: <Send className="w-7 h-7" /> },
  { name: "WordPress", icon: <Globe className="w-7 h-7" /> },
  { name: "GoHighLevel", icon: <BarChart3 className="w-7 h-7" /> },
  { name: "Slack", icon: <MessageSquare className="w-7 h-7" /> },
  { name: "HubSpot", icon: <Users className="w-7 h-7" /> },
  { name: "Cal.com", icon: <CalendarCheck className="w-7 h-7" /> },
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
          {[...integrations, ...integrations, ...integrations, ...integrations].map((item, i) => (
            <div
              key={`${item.name}-${i}`}
              className="group flex items-center gap-2.5 px-7 shrink-0 transition-all duration-300"
            >
              <span className="marquee-icon-glow">
                {item.icon}
              </span>
              <span className="text-base font-semibold whitespace-nowrap marquee-text-gradient">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
