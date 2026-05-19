import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import SEO from "@/components/SEO";

const postModules = import.meta.glob("../content/blog/*.html", { as: "raw", eager: true });

export default function BlogPostPage() {
  const { slug } = useParams();

  const entry = Object.entries(postModules).find(([path]) =>
    path.endsWith(`/${slug}.html`)
  );

  const raw = entry ? (entry[1] as string) : null;

  const html = raw
    ? (raw.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? raw)
    : null;

  const cleanedHtml = html
    ? html
        .replace(/<style[\s\S]*?<\/style>/gi, "") // remove <style> blocks
        .replace(/\son\w+="[^"]*"/gi, "") // remove onClick/onLoad/etc.
        .replace(/\son\w+='[^']*'/gi, "")
        .replace(/\sstyle="[^"]*"/gi, "") // remove inline styles
        .replace(/\sstyle='[^']*'/gi, "")
        .replace(/\sclass="[^"]*"/gi, "") // remove classes
        .replace(/\sclass='[^']*'/gi, "")
    : "";

  const titleMatch = raw?.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const pageTitle = titleMatch
    ? titleMatch[1].replace(/<[^>]+>/g, "").trim()
    : (slug ?? "Blog post").replace(/-/g, " ");
  const excerptMatch = raw?.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
  const excerpt = (excerptMatch?.[1] || "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160) ||
    "Insights on AI automation and workflow optimization from The Metric Lab.";

  // First image in the post (used for og:image + Article schema)
  const imgMatch = raw?.match(/<img[^>]+src=["']([^"']+)["']/i);
  const heroImage = imgMatch?.[1];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://themetriclab.ca/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://themetriclab.ca/blog" },
      { "@type": "ListItem", position: 3, name: pageTitle, item: `https://themetriclab.ca/blog/${slug}` },
    ],
  };

  if (!html) {
    return (
      <>
      <SEO
        title="Post not found | The Metric Lab"
        description="The blog post you're looking for doesn't exist."
        path={`/blog/${slug ?? ""}`}
        noindex
      />
      <div className="min-h-screen pt-24">
        <div className="container mx-auto px-4 py-16 max-w-3xl">
          <p className="text-muted-foreground mb-6">Post not found.</p>
          <Link to="/blog" className="underline">
            Back to blog
          </Link>
        </div>
      </div>
      </>
    );
  }

  return (
    <>
    <SEO
      title={`${pageTitle} | The Metric Lab`}
      description={excerpt}
      path={`/blog/${slug}`}
      type="article"
      image={heroImage}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: pageTitle,
          description: excerpt,
          image: heroImage ? [heroImage] : undefined,
          mainEntityOfPage: `https://themetriclab.ca/blog/${slug}`,
          author: { "@type": "Organization", name: "The Metric Lab", url: "https://themetriclab.ca" },
          publisher: {
            "@type": "Organization",
            name: "The Metric Lab",
            logo: {
              "@type": "ImageObject",
              url: "https://themetriclab.ca/favicon.ico",
            },
          },
        },
        breadcrumb,
      ]}
    />
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <Link to="/blog" className="text-sm underline text-muted-foreground">
          ← Back to blog
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-8 text-foreground leading-relaxed
            [&_h1]:text-4xl [&_h1]:font-heading [&_h1]:font-bold [&_h1]:mt-8 [&_h1]:mb-4
            [&_h2]:text-3xl [&_h2]:font-heading [&_h2]:font-semibold [&_h2]:mt-8 [&_h2]:mb-4
            [&_h3]:text-2xl [&_h3]:font-heading [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-3
            [&_p]:text-foreground [&_p]:my-4
            [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4
            [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6
            [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6
            [&_li]:my-2
            [&_strong]:text-foreground [&_strong]:font-semibold
            [&_blockquote]:border-l-2 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: cleanedHtml }}
        />
      </div>
    </div>
    </>
  );
}
