import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="font-heading font-bold text-primary-foreground text-sm">ML</span>
              </div>
              <span className="font-heading font-semibold text-lg text-foreground">Metric Lab</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-md">
              Building the future with AI agents and intelligent automation. We help businesses scale with custom AI solutions.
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
              {["AI Agents", "Automation", "Consulting", "Integration"].map((item) => (
                <span key={item} className="text-sm text-muted-foreground">{item}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Metric Lab. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-muted-foreground hover:text-primary cursor-pointer transition-colors">Privacy</span>
            <span className="text-xs text-muted-foreground hover:text-primary cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
