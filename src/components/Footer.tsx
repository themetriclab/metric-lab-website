import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
import { TextHoverEffect, FooterBackgroundGradient } from "@/components/ui/hover-footer";

export default function Footer() {
  const footerLinks = [
    {
      title: "Pages",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "AI Receptionist", href: "/contact" },
        { label: "Workflow Automation", href: "/contact" },
        { label: "Lead Intake", href: "/contact" },
        { label: "Custom AI Builds", href: "/contact" },
        { label: "AI Chatbot", href: "/contact" },
        { label: "Lead Outreach", href: "/contact" },
      ],
    },
  ];

  const contactInfo = [
    {
      icon: <Mail size={18} className="text-primary" />,
      text: "themetriclab@gmail.com",
      href: "mailto:themetriclab@gmail.com",
    },
    {
      icon: <MapPin size={18} className="text-primary" />,
      text: "North America",
    },
  ];

  return (
    <footer className="relative border-t border-border bg-card overflow-hidden">
      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="The Metric Lab" className="h-12 w-auto" />
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              AI automations that work while you sleep. We help businesses save time, reduce costs, and operate more efficiently using custom-built AI systems.
            </p>
          </div>

          {/* Link sections */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-heading font-semibold text-foreground mb-4">{section.title}</h4>
              <div className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3">
              {contactInfo.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  {item.icon}
                  {item.href ? (
                    <a href={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-sm text-muted-foreground">{item.text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} The Metric Lab. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <p className="text-xs text-muted-foreground">
              themetriclab@gmail.com
            </p>
          </div>
        </div>
      </div>

      {/* Text hover effect */}
      <div className="relative z-10 h-[12rem] flex items-center justify-center -mt-4">
        <TextHoverEffect text="METRIC LAB" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}
