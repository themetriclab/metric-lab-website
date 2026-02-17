import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="The Metric Lab" className="h-12 w-auto" />
            </div>
            <p className="text-muted-foreground text-sm max-w-md">
              AI automations that work while you sleep. We help businesses save time, reduce costs, and operate more efficiently using custom-built AI systems.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Pages</h4>
            <div className="flex flex-col gap-2">
              {["Home", "About", "Blog", "Contact"].map((item) => (
                <Link
                  key={item}
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Services</h4>
            <div className="flex flex-col gap-2">
              {["AI Receptionist", "Workflow Automation", "Lead Intake", "Custom AI Builds", "AI Chatbot", "Lead Outreach"].map((item) => (
                <span key={item} className="text-sm text-muted-foreground">{item}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} The Metric Lab. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            themetriclab@gmail.com
          </p>
        </div>
      </div>
    </footer>
  );
}
