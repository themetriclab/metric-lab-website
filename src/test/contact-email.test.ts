import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (rel: string) => readFileSync(path.join(ROOT, rel), "utf8");

// Built from parts so this file never contains the literal address itself.
const LEGACY = "themetriclab" + "@" + "gmail" + "." + "com";
const PUBLIC_EMAIL = "erik@themetriclab.ca";

// Pages/assets people (and crawlers) can see. The contact-form delivery recipient in
// supabase/functions/send-contact-email is deliberately excluded: it is internal
// delivery plumbing, not a published contact address.
const PUBLIC_FILES = [
  "index.html",
  "src/components/Footer.tsx",
  "src/pages/Contact.tsx",
  "src/pages/PrivacyPolicy.tsx",
  "src/pages/About.tsx",
  "src/seo/routes.ts",
  "scripts/prerender-meta.ts",
];

describe("public contact email", () => {
  it.each(PUBLIC_FILES)("%s does not publish the legacy gmail address", (file) => {
    expect(read(file)).not.toContain(LEGACY);
  });

  it("footer shows the erik address in both the contact block and the bottom bar", () => {
    const footer = read("src/components/Footer.tsx");
    expect(footer).toContain(PUBLIC_EMAIL);
    expect(footer).toContain(`mailto:${PUBLIC_EMAIL}`);
    expect(footer.split(PUBLIC_EMAIL).length - 1).toBeGreaterThanOrEqual(2);
  });

  it("contact page and privacy policy both show the erik address", () => {
    expect(read("src/pages/Contact.tsx")).toContain(PUBLIC_EMAIL);
    expect(read("src/pages/PrivacyPolicy.tsx")).toContain(PUBLIC_EMAIL);
  });

  it("structured data lists the erik address as the organization email", () => {
    expect(read("index.html")).toContain(`"email": "${PUBLIC_EMAIL}"`);
    expect(read("src/seo/routes.ts")).toContain(`email: "${PUBLIC_EMAIL}"`);
  });
});
