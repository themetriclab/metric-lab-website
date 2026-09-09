// Single source of truth for per-page metadata.
// Used by the <SEO> component at runtime AND by scripts/prerender-meta.ts at
// build time, so what visitors see and what social crawlers see can't drift.

export const SITE_URL = "https://themetriclab.ca";

export const DEFAULT_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/M7MlNAPioqQUuwpG717Xmms3f8E3/social-images/social-1771610487250-ChatGPT_Image_Dec_16,_2025,_11_01_14_AM.webp";

export interface RouteMeta {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}

const routes = {
  "/": {
    title: "The Metric Lab — AI Receptionist & Workflow Automation",
    description:
      "Custom AI receptionists, voice agents, and workflow automation that capture more leads, book more jobs, and save your team hours every week.",
  },
  "/about": {
    title: "About The Metric Lab — Custom AI Automation Team",
    description:
      "Meet The Metric Lab: a team building custom AI agents and automated workflows that save service businesses hours every week and capture more revenue.",
  },
  "/services": {
    title: "AI Services — Receptionists, Voice Agents & Automation",
    description:
      "Explore our AI services: AI receptionists, voice agents, lead intake, email and text automation, and fully custom workflow automation for your business.",
  },
  "/integrations": {
    title: "Integrations — Connect Your Tools | The Metric Lab",
    description:
      "The Metric Lab connects to the tools you already use — CRMs, calendars, communication, automation platforms, and more — to power custom AI workflows.",
  },
  "/blog": {
    title: "Blog — AI Automation Insights | The Metric Lab",
    description:
      "Insights on AI automation, AI receptionists, workflow optimization, and practical strategies to help service businesses grow with AI.",
  },
  "/contact": {
    title: "Contact The Metric Lab — Book a Free AI Consultation",
    description:
      "Tell us about your business and the workflows you want to automate. Book a free consultation with The Metric Lab to scope your custom AI solution.",
  },
  "/privacy": {
    title: "Privacy Policy | The Metric Lab",
    description:
      "How The Metric Lab collects, uses, and protects the personal information you share through our website, forms, calls, and messages.",
  },
} satisfies Record<string, { title: string; description: string }>;

export type StaticRoutePath = keyof typeof routes;

export const staticRoutePaths = Object.keys(routes) as StaticRoutePath[];

export function seoFor(path: StaticRoutePath): RouteMeta {
  return { ...routes[path], path };
}

export function serviceSeo(service: { slug: string; title: string; description: string }): RouteMeta {
  return {
    title: `${service.title} | The Metric Lab`,
    description: service.description.slice(0, 160),
    path: `/services/${service.slug}`,
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "The Metric Lab",
    url: SITE_URL,
    logo: `${SITE_URL}/logo-512.png`,
    email: "themetriclab@gmail.com",
  };
}

export function serviceJsonLd(service: { slug: string; title: string; description: string; tagline?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.tagline,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      "@type": "Organization",
      name: "The Metric Lab",
      url: SITE_URL,
      logo: `${SITE_URL}/logo-512.png`,
    },
    areaServed: { "@type": "Country", name: "Canada" },
  };
}

export function articleJsonLd(post: {
  slug: string;
  title: string;
  description: string;
  image?: string | null;
  date?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: post.image ? [post.image] : undefined,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: { "@type": "Organization", name: "The Metric Lab", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "The Metric Lab",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-512.png` },
    },
  };
}

export function blogBreadcrumbJsonLd(slug: string, title: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: title, item: `${SITE_URL}/blog/${slug}` },
    ],
  };
}
