// Runs before `vite dev` and `vite build`. Writes public/llms.txt.

import { readdirSync, readFileSync, writeFileSync } from "fs";
import { resolve } from "path";

const blogDir = resolve("src/content/blog");

const blogLinks = readdirSync(blogDir)
  .filter((f) => f.endsWith(".html"))
  .map((file) => {
    const slug = file.replace(/\.html$/, "");
    const raw = readFileSync(resolve(blogDir, file), "utf8");
    const titleMatch = raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const title = titleMatch
      ? titleMatch[1].replace(/<[^>]+>/g, "").trim()
      : slug.replace(/-/g, " ");
    return `- [${title}](/blog/${slug})`;
  })
  .sort();

const content = `# The Metric Lab

> AI automation company building custom AI receptionists, voice agents, and workflow automations for service businesses.

The Metric Lab helps businesses save time, reduce costs, and operate more efficiently using custom-built AI systems — AI receptionists, lead intake, workflow automation, and tailored AI builds.

## Pages
- [Home](/): AI automation and workflow solutions overview.
- [About](/about): Who we are and how we work.
- [Services](/services): All AI automation services we offer.
- [AI Receptionist](/services/ai-receptionist): 24/7 AI call handling, booking, and lead qualification.
- [Workflow Automation](/services/workflow-automation): Automated scheduling, reminders, follow-ups, and internal alerts.
- [Lead Intake Automation](/services/lead-intake): Instant lead capture routed to CRM, email, phone, or booking.
- [Custom AI Builds](/services/custom-ai-builds): Tailored AI systems for operations and complex processes.
- [AI-Powered Lead Outreach](/services/lead-outreach): Automated email and text outreach with AI personalization.
- [Integrations](/integrations): Tools and platforms we connect with, plus FAQ.
- [Blog](/blog): Articles on AI automation and workflow optimization.
- [Contact](/contact): Book a discovery call.

## Blog posts
${blogLinks.join("\n")}

## Optional
- [Privacy Policy](/privacy): How we handle data.
`;

writeFileSync(resolve("public/llms.txt"), content);
console.log(`llms.txt written (${blogLinks.length} blog posts)`);