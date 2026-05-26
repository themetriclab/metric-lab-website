import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { execSync } from "child_process";
import { componentTagger } from "lovable-tagger";

function blogManifestWatcher() {
  const regen = () => {
    try {
      execSync("bun run scripts/generate-blog-manifest.ts", { stdio: "inherit" });
    } catch (e) {
      console.error("[blog-manifest] regeneration failed", e);
    }
  };
  return {
    name: "blog-manifest-watcher",
    configureServer(server: any) {
      server.watcher.add(path.resolve(__dirname, "src/content/blog/*.html"));
      const onChange = (file: string) => {
        if (file.includes("/src/content/blog/") && file.endsWith(".html")) regen();
      };
      server.watcher.on("add", onChange);
      server.watcher.on("unlink", onChange);
      server.watcher.on("change", onChange);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    blogManifestWatcher(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
