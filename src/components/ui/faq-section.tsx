import React, { useEffect, useMemo, useRef, useState } from "react";

export default function FAQWithSpiral() {
  const spiralRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");

  const cfg = useMemo(() => ({
    points: 700,
    dotRadius: 1.8,
    duration: 3.0,
    color: "#ffffff",
    gradient: "ocean" as string,
    pulseEffect: true,
    opacityMin: 0.25,
    opacityMax: 0.9,
    sizeMin: 0.5,
    sizeMax: 1.4,
  }), []);

  const gradients: Record<string, string[]> = useMemo(() => ({
    none: [],
    rainbow: ["#ff0000", "#ff9900", "#ffff00", "#00ff00", "#0099ff", "#6633ff"],
    sunset: ["#ff0000", "#ff9900", "#ffcc00"],
    ocean: ["#0066ff", "#00ccff", "#00ffcc"],
    fire: ["#ff0000", "#ff6600", "#ffcc00"],
    neon: ["#ff00ff", "#00ffff", "#ffff00"],
    pastel: ["#ffcccc", "#ccffcc", "#ccccff"],
    grayscale: ["#ffffff", "#999999", "#333333"],
  }), []);

  useEffect(() => {
    if (!spiralRef.current) return;

    const SIZE = 560;
    const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
    const N = cfg.points;
    const DOT = cfg.dotRadius;
    const CENTER = SIZE / 2;
    const PADDING = 4;
    const MAX_R = CENTER - PADDING - DOT;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", String(SIZE));
    svg.setAttribute("height", String(SIZE));
    svg.setAttribute("viewBox", `0 0 ${SIZE} ${SIZE}`);

    if (cfg.gradient !== "none") {
      const defs = document.createElementNS(svgNS, "defs");
      const g = document.createElementNS(svgNS, "linearGradient");
      g.setAttribute("id", "spiralGradient");
      g.setAttribute("gradientUnits", "userSpaceOnUse");
      g.setAttribute("x1", "0%");
      g.setAttribute("y1", "0%");
      g.setAttribute("x2", "100%");
      g.setAttribute("y2", "100%");
      gradients[cfg.gradient].forEach((color, idx, arr) => {
        const stop = document.createElementNS(svgNS, "stop");
        stop.setAttribute("offset", `${(idx * 100) / (arr.length - 1)}%`);
        stop.setAttribute("stop-color", color);
        g.appendChild(stop);
      });
      defs.appendChild(g);
      svg.appendChild(defs);
    }

    for (let i = 0; i < N; i++) {
      const idx = i + 0.5;
      const frac = idx / N;
      const r = Math.sqrt(frac) * MAX_R;
      const theta = idx * GOLDEN_ANGLE;
      const x = CENTER + r * Math.cos(theta);
      const y = CENTER + r * Math.sin(theta);

      const c = document.createElementNS(svgNS, "circle");
      c.setAttribute("cx", x.toFixed(3));
      c.setAttribute("cy", y.toFixed(3));
      c.setAttribute("r", String(DOT));
      c.setAttribute("fill", cfg.gradient === "none" ? cfg.color : "url(#spiralGradient)");
      c.setAttribute("opacity", "0.6");

      if (cfg.pulseEffect) {
        const animR = document.createElementNS(svgNS, "animate");
        animR.setAttribute("attributeName", "r");
        animR.setAttribute("values", `${DOT * cfg.sizeMin};${DOT * cfg.sizeMax};${DOT * cfg.sizeMin}`);
        animR.setAttribute("dur", `${cfg.duration}s`);
        animR.setAttribute("begin", `${(frac * cfg.duration).toFixed(3)}s`);
        animR.setAttribute("repeatCount", "indefinite");
        animR.setAttribute("calcMode", "spline");
        animR.setAttribute("keySplines", "0.4 0 0.6 1;0.4 0 0.6 1");
        c.appendChild(animR);

        const animO = document.createElementNS(svgNS, "animate");
        animO.setAttribute("attributeName", "opacity");
        animO.setAttribute("values", `${cfg.opacityMin};${cfg.opacityMax};${cfg.opacityMin}`);
        animO.setAttribute("dur", `${cfg.duration}s`);
        animO.setAttribute("begin", `${(frac * cfg.duration).toFixed(3)}s`);
        animO.setAttribute("repeatCount", "indefinite");
        animO.setAttribute("calcMode", "spline");
        animO.setAttribute("keySplines", "0.4 0 0.6 1;0.4 0 0.6 1");
        c.appendChild(animO);
      }

      svg.appendChild(c);
    }

    spiralRef.current.innerHTML = "";
    spiralRef.current.appendChild(svg);
  }, [cfg, gradients]);

  const faqs = [
    {
      q: "What AI tools and platforms do you integrate with?",
      a: "We integrate with all major platforms including Make.com, Zapier, GoHighLevel, Vapi, OpenAI, Google Workspace, HubSpot, Salesforce, Slack, and many more. If your tool has an API, we can connect it.",
    },
    {
      q: "How long does a typical integration take?",
      a: "Simple automations can be live within 48 hours. More complex multi-system integrations typically take 1–2 weeks, including testing and refinement.",
    },
    {
      q: "Do I need to change my existing software?",
      a: "No. Our integrations are designed to work with your current tech stack. We build bridges between your existing tools — no rip-and-replace required.",
    },
    {
      q: "What happens if something breaks?",
      a: "Every automation includes error handling, monitoring, and alerts. We also offer ongoing support plans so issues are resolved quickly — often before you even notice.",
    },
    {
      q: "Can you integrate with custom or legacy systems?",
      a: "Yes. We work with REST APIs, webhooks, databases, and can build custom connectors for proprietary systems that don't have off-the-shelf integrations.",
    },
    {
      q: "How do you ensure data security during integrations?",
      a: "All data flows are encrypted in transit and at rest. We follow least-privilege access principles and never store credentials in plain text. Compliance with GDPR and SOC 2 standards is our baseline.",
    },
    {
      q: "What's the ROI of AI automation?",
      a: "Most clients see 10–40 hours saved per week within the first month. That translates to thousands in recovered labor costs and faster response times that directly improve revenue.",
    },
    {
      q: "Do you offer ongoing support after setup?",
      a: "Absolutely. We offer monthly retainer plans for monitoring, optimization, and scaling your automations as your business grows.",
    },
  ];

  const filtered = query
    ? faqs.filter(({ q, a }) => (q + a).toLowerCase().includes(query.toLowerCase()))
    : faqs;

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white">
      {/* Background Spiral */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
        <div ref={spiralRef} />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col px-6 py-16">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 max-w-xl text-base text-gray-400">
              Everything you need to know about our integrations and AI automation services.
            </p>
          </div>
          <div>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions…"
              className="h-10 w-56 rounded-xl border border-white/20 bg-transparent px-3 text-sm outline-none transition focus:border-white/60"
            />
          </div>
        </div>

        {/* FAQ Items */}
        <div className="flex-1">
          <div className="grid gap-3">
            {filtered.map((item, i) => (
              <FAQItem key={i} q={item.q} a={item.a} index={i + 1} />
            ))}
            {filtered.length === 0 && (
              <p className="py-8 text-center text-gray-500">No matching questions found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-white/20 hover:bg-white/[0.04]">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-left"
        aria-expanded={open}
      >
        <div className="flex items-center gap-4">
          <span className="text-xs font-medium text-gray-500">
            {String(index).padStart(2, "0")}
          </span>
          <h3 className="text-base font-medium sm:text-lg">{q}</h3>
        </div>
        <span className="ml-4 text-xl text-gray-400">{open ? "–" : "+"}</span>
      </button>
      <div
        className={`grid transition-all duration-300 ${
          open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pl-10 text-sm leading-relaxed text-gray-400">{a}</p>
        </div>
      </div>
      {/* Hover halo */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity group-hover:opacity-100">
        <div className="h-full w-full rounded-2xl bg-gradient-to-br from-white/5 to-transparent" />
      </div>
    </div>
  );
}
