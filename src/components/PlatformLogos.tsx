import React from "react";

// Real brand-colored SVG logos
export const GoogleCalendarLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M18.316 5.684H5.684v12.632h12.632V5.684z" fill="#fff"/>
    <path d="M18.316 23.368l4.632-4.632h-4.632v4.632z" fill="#1A73E8"/>
    <path d="M23.948 5.684h-5.632v-4.632l5.632 5.632z" fill="#1A73E8" opacity="0.4"/>
    <path d="M18.316 18.736V5.684H5.684v13.052h12.632z" fill="#fff"/>
    <path d="M8.5 10.2h1.3v1.3H8.5v-1.3zm0 2.6h1.3v1.3H8.5v-1.3zm2.6-2.6h1.3v1.3h-1.3v-1.3zm0 2.6h1.3v1.3h-1.3v-1.3zm2.6-2.6h1.3v1.3h-1.3v-1.3zm0 2.6h1.3v1.3h-1.3v-1.3z" fill="#1A73E8"/>
    <path d="M5.684 18.736l-4.632 4.632h4.632v-4.632z" fill="#1A73E8" opacity="0.6"/>
    <path d="M1.052 5.684v13.052c0 2.56 2.072 4.632 4.632 4.632h12.632v-4.632H5.684V5.684H1.052z" fill="#4285F4"/>
    <path d="M22.948 5.684H18.316V1.052c2.56 0 4.632 2.072 4.632 4.632z" fill="#34A853"/>
    <path d="M18.316 5.684V1.052H5.684c-2.56 0-4.632 2.072-4.632 4.632h4.632v13.052h12.632V5.684z" fill="#4285F4" opacity="0.1"/>
  </svg>
);

export const GmailLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M22 6.25V17.75C22 18.99 20.99 20 19.75 20H4.25C3.01 20 2 18.99 2 17.75V6.25C2 5.01 3.01 4 4.25 4H19.75C20.99 4 22 5.01 22 6.25Z" fill="#F2F2F2"/>
    <path d="M22 6.25L12 13L2 6.25C2 5.01 3.01 4 4.25 4H19.75C20.99 4 22 5.01 22 6.25Z" fill="#EA4335"/>
    <path d="M2 6.25L12 13L22 6.25" stroke="#C5221F" strokeWidth="0" fill="none"/>
    <path d="M22 6.25V7L12 14L2 7V6.25C2 5.01 3.01 4 4.25 4H19.75C20.99 4 22 5.01 22 6.25Z" fill="#FBBC04" opacity="0.3"/>
    <path d="M2 6.5L12 13.5L22 6.5" stroke="#EA4335" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
  </svg>
);

export const StripeLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#635BFF"/>
    <path d="M11.2 9.6c0-.7.6-1 1.5-1 1.3 0 3 .4 4.3 1.1V5.8c-1.4-.6-2.9-.8-4.3-.8C9.8 5 7.6 6.7 7.6 9.8c0 4.8 6.6 4 6.6 6.1 0 .8-.7 1.1-1.7 1.1-1.5 0-3.4-.6-4.9-1.4v3.9c1.7.7 3.3 1 4.9 1 3 0 5.1-1.5 5.1-4.6C17.6 11.5 11.2 12.5 11.2 9.6z" fill="#fff"/>
  </svg>
);

export const TwilioLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#F22F46"/>
    <circle cx="12" cy="12" r="7" fill="none" stroke="#fff" strokeWidth="1.5"/>
    <circle cx="10" cy="10" r="1.5" fill="#fff"/>
    <circle cx="14" cy="10" r="1.5" fill="#fff"/>
    <circle cx="10" cy="14" r="1.5" fill="#fff"/>
    <circle cx="14" cy="14" r="1.5" fill="#fff"/>
  </svg>
);

export const ZapierLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#FF4A00"/>
    <path d="M16.5 11.25H13.8L15.9 8.1l-1.2-.9-2.7 3.6V7.5h-1.5v3.3L7.8 7.2l-1.2.9 2.1 3.15H5.5v1.5h3.2L6.6 15.9l1.2.9 2.7-3.6v3.3H12v-3.3l2.7 3.6 1.2-.9-2.1-3.15h3.2v-1.5z" fill="#fff"/>
  </svg>
);

export const OutlookLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#0078D4"/>
    <path d="M13.5 7v10h6.5V9.5L16.5 7h-3z" fill="#28A8EA"/>
    <path d="M13.5 7L20 9.5V17h-6.5V7z" fill="#0078D4" opacity="0.8"/>
    <ellipse cx="8.5" cy="12" rx="3.5" ry="4" fill="#0078D4"/>
    <ellipse cx="8.5" cy="12" rx="2" ry="2.5" fill="#fff" opacity="0.9"/>
    <rect x="4" y="6" width="10" height="12" rx="1" fill="#0078D4"/>
    <ellipse cx="9" cy="12" rx="2.5" ry="3" fill="none" stroke="#fff" strokeWidth="1.2"/>
  </svg>
);

export const WordPressLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill="#21759B"/>
    <path d="M3.5 12c0 3.2 1.9 6 4.6 7.3L4.3 9.5C3.8 10.3 3.5 11.1 3.5 12zm14.2-1.3c0-1-.4-1.7-.7-2.2-.4-.7-.8-1.3-.8-2 0-.8.6-1.5 1.4-1.5h.1C16.2 3.8 14.2 3 12 3c-3 0-5.6 1.5-7.1 3.9h.5c.9 0 2.2-.1 2.2-.1.5 0 .5.7.1.7 0 0-.5.1-1 .1L10 17l2.3-6.8-1.6-4.4c-.5 0-.9-.1-.9-.1-.4 0-.4-.7.1-.7 0 0 1.4.1 2.2.1.9 0 2.2-.1 2.2-.1.4 0 .5.7.1.7 0 0-.5.1-1 .1l3.3 9.8 1-3.2c.3-1.2.5-2 .5-2.7z" fill="#fff"/>
  </svg>
);

export const GoHighLevelLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#28A745"/>
    <path d="M7 17V10l5-4 5 4v7H7z" fill="#fff" opacity="0.9"/>
    <path d="M12 6l-6 5v7h4v-4h4v4h4v-7l-6-5z" fill="#fff"/>
    <path d="M10 14h4v4h-4v-4z" fill="#28A745"/>
  </svg>
);

export const SlackLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M6.5 14.5a1.5 1.5 0 11-3 0 1.5 1.5 0 011.5-1.5h1.5v1.5zm.75 0a1.5 1.5 0 113 0v3.75a1.5 1.5 0 11-3 0V14.5z" fill="#E01E5A"/>
    <path d="M9.5 6.5a1.5 1.5 0 110-3 1.5 1.5 0 011.5 1.5v1.5H9.5zm0 .75a1.5 1.5 0 110 3H5.75a1.5 1.5 0 110-3H9.5z" fill="#36C5F0"/>
    <path d="M17.5 9.5a1.5 1.5 0 113 0 1.5 1.5 0 01-1.5 1.5H17.5V9.5zm-.75 0a1.5 1.5 0 11-3 0V5.75a1.5 1.5 0 113 0V9.5z" fill="#2EB67D"/>
    <path d="M14.5 17.5a1.5 1.5 0 110 3 1.5 1.5 0 01-1.5-1.5V17.5h1.5zm0-.75a1.5 1.5 0 110-3h3.75a1.5 1.5 0 110 3H14.5z" fill="#ECB22E"/>
  </svg>
);

export const HubSpotLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#FF7A59"/>
    <circle cx="14.5" cy="12" r="3.5" fill="none" stroke="#fff" strokeWidth="1.5"/>
    <rect x="13.75" y="7" width="1.5" height="2" rx="0.75" fill="#fff"/>
    <circle cx="8.5" cy="10" r="1.5" fill="#fff"/>
    <circle cx="8.5" cy="15" r="1.5" fill="#fff"/>
    <path d="M10 10.5l3 1.5M10 14.5l3-1" stroke="#fff" strokeWidth="1"/>
  </svg>
);

export const CalComLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#292929"/>
    <rect x="5" y="6" width="14" height="12" rx="2" fill="none" stroke="#fff" strokeWidth="1.5"/>
    <path d="M5 10h14" stroke="#fff" strokeWidth="1.5"/>
    <path d="M9 4v4M15 4v4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="12" cy="14" r="1.5" fill="#fff"/>
  </svg>
);

// Map of platform name -> logo component
export const platformLogoMap: Record<string, React.FC<{ className?: string }>> = {
  "Google Calendar": GoogleCalendarLogo,
  "Gmail": GmailLogo,
  "Stripe": StripeLogo,
  "Twilio": TwilioLogo,
  "Zapier": ZapierLogo,
  "Outlook": OutlookLogo,
  "WordPress": WordPressLogo,
  "GoHighLevel": GoHighLevelLogo,
  "Slack": SlackLogo,
  "HubSpot": HubSpotLogo,
  "Cal.com": CalComLogo,
};

export function PlatformLogoIcon({ name, className = "w-5 h-5" }: { name: string; className?: string }) {
  const Logo = platformLogoMap[name];
  if (Logo) return <Logo className={className} />;
  return null;
}
