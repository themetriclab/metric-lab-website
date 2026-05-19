import { motion } from "framer-motion";
import { AISwarmBackground } from "@/components/ui/ai-swarm-visualization";
import { Mail, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { GradientButton } from "@/components/ui/gradient-button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import SEO from "@/components/SEO";


const automationOptions = [
  "AI receptionist / call handling",
  "Email & text automation",
  "Workflow automation (bookings, reminders, follow-ups)",
  "Lead intake automation",
  "Something custom",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedAutomations, setSelectedAutomations] = useState<string[]>([]);
  const [challenge, setChallenge] = useState("");
  const [outcome, setOutcome] = useState("");
  const [timeline, setTimeline] = useState("");
  const [contactPreference, setContactPreference] = useState("");

  const toggleAutomation = (option: string) => {
    setSelectedAutomations((prev) =>
      prev.includes(option) ? prev.filter((a) => a !== option) : [...prev, option]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          fullName,
          businessName,
          email,
          phone,
          automations: selectedAutomations,
          challenge,
          outcome,
          timeline,
          contactPreference,
        },
      });

      if (error) throw error;

      setSubmitted(true);
      toast.success("Message sent successfully!");
    } catch (err: any) {
      console.error("Submit error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <SEO
      title="Contact The Metric Lab — Book a Free AI Consultation"
      description="Tell us about your business and the workflows you want to automate. Book a free consultation with The Metric Lab to scope your custom AI solution."
      path="/contact"
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact The Metric Lab",
          url: "https://themetriclab.ca/contact",
        },
        {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "The Metric Lab",
          url: "https://themetriclab.ca",
          email: "themetriclab@gmail.com",
          image: "https://themetriclab.ca/favicon.ico",
          areaServed: { "@type": "Country", name: "Canada" },
          address: { "@type": "PostalAddress", addressCountry: "CA" },
          priceRange: "$$",
        },
      ]}
    />
    <div className="min-h-screen pt-24 relative">
      <AISwarmBackground />
      <section className="py-24 bg-background/80 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-foreground mb-6">
              <span className="gradient-text">Contact Us</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Fill out the form below so we can understand your needs and suggest the best automations for your business.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {submitted ? (
                <div className="glass-card rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Send className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">We'll review your information and get back to you shortly with a custom automation strategy.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Business Name</label>
                      <input
                        type="text"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                        placeholder="Optional"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                        placeholder="you@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">What type of automations are you interested in? *</label>
                    <div className="space-y-2">
                      {automationOptions.map((option) => (
                        <label key={option} className="flex items-center gap-3 text-sm text-muted-foreground cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedAutomations.includes(option)}
                            onChange={() => toggleAutomation(option)}
                            className="rounded border-border bg-muted text-primary focus:ring-primary/50"
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">What is your biggest challenge right now?</label>
                    <textarea
                      rows={3}
                      value={challenge}
                      onChange={(e) => setChallenge(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
                      placeholder="e.g. missed calls, slow response times, too much manual work..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Briefly describe the outcome you're hoping for</label>
                    <textarea
                      rows={3}
                      value={outcome}
                      onChange={(e) => setOutcome(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
                      placeholder="e.g. book more appointments, reduce workload, streamline communication..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">How soon are you looking to get started?</label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                    >
                      <option value="">Select a timeline</option>
                      <option value="Within 1–3 weeks">Within 1–3 weeks</option>
                      <option value="Within 2 months">Within 2 months</option>
                      <option value="Just exploring options">Just exploring options</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">How would you like to be contacted?</label>
                    <div className="flex flex-wrap gap-4">
                      {["Phone", "Email", "No preference"].map((option) => (
                        <label key={option} className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                          <input
                            type="radio"
                            name="contactPreference"
                            value={option}
                            checked={contactPreference === option}
                            onChange={(e) => setContactPreference(e.target.value)}
                            className="border-border bg-muted text-primary focus:ring-primary/50"
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <GradientButton type="submit" className="w-full gap-2" disabled={loading}>
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    {loading ? "Sending..." : "Submit"}
                  </GradientButton>
                </form>
              )}
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-6"
            >
              {[
                { icon: Mail, title: "Email", value: "themetriclab@gmail.com" },
              ].map((item) => (
                <div key={item.title} className="glass-card rounded-xl p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-foreground">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.value}</p>
                  </div>
                </div>
              ))}

              <div className="glass-card rounded-xl p-6">
                <h4 className="font-heading font-semibold text-foreground mb-3">What Happens Next?</h4>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>1. We review your form and understand your needs</p>
                  <p>2. We design a customized automation strategy</p>
                  <p>3. We build, set up, and optimize your AI systems</p>
                  <p>4. You focus on running and growing your business</p>
                </div>
              </div>

              <div className="glass-card rounded-xl p-6">
                <h4 className="font-heading font-semibold text-foreground mb-3">Available 24/7</h4>
                <p className="text-sm text-muted-foreground">
                  Our AI systems work around the clock. Fill out the form and we'll get back to you as soon as possible with a plan tailored to your business.
                </p>
              </div>

              <div className="glass-card rounded-xl p-6">
                <h4 className="font-heading font-semibold text-foreground mb-3">Why Work With Us?</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  At The Metric Lab, we specialize in building custom AI automation systems that transform how businesses operate. Whether you're a local service company dealing with missed calls, a growing enterprise drowning in manual tasks, or a team looking to streamline lead management — we've got you covered.
                </p>
                <p className="text-sm text-muted-foreground mb-3">
                  We've automated over 50 workflows across more than 10 industries, saving our clients thousands of hours. Our solutions include AI receptionists that answer calls 24/7, workflow automations that handle scheduling and follow-ups, lead intake systems that capture and route opportunities instantly, and AI-powered outreach campaigns that nurture prospects automatically.
                </p>
                <p className="text-sm text-muted-foreground">
                  Every system we build is tailored to your specific business needs, integrated with your existing tools, and designed to deliver measurable results from day one. No cookie-cutter templates — just smart, reliable automation that works while you sleep.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
