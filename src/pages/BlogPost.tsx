import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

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

  if (!html) {
    return (
      <div className="min-h-screen pt-24">
        <div className="container mx-auto px-4 py-16 max-w-3xl">
          <p className="text-muted-foreground mb-6">Post not found.</p>
          <Link to="/blog" className="underline">
            Back to blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <Link to="/blog" className="text-sm underline text-muted-foreground">
          ← Back to blog
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="prose prose-neutral max-w-none mt-8"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}
