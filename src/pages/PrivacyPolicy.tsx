import SEO from "@/components/SEO";

export default function PrivacyPolicy() {
  return (
    <>
    <SEO
      title="Privacy Policy | The Metric Lab"
      description="How The Metric Lab collects, uses, and protects the personal information you share through our website, forms, calls, and messages."
      path="/privacy"
    />
    <main className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-3xl prose prose-invert prose-headings:font-heading">
        <h1 className="text-3xl font-bold text-foreground mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground mb-8">
          <strong>The Metric Lab</strong> — <strong>Effective Date:</strong> April 14, 2026
        </p>

        <p className="text-muted-foreground">
          The Metric Lab ("we," "us," or "our") respects your privacy and is committed to protecting the personal information you provide through our website, forms, calls, and messages. This Privacy Policy explains what information we collect, how we use it, when we may disclose it, and the choices available to you.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-10 mb-4">Information We Collect</h2>
        <p className="text-muted-foreground">
          We may collect personal information that you voluntarily provide to us, including your name, phone number, email address, company name, and any other information you submit when you contact us, request information, book a consultation, or use our services.
        </p>
        <p className="text-muted-foreground">
          We may also collect information related to your communications with us, such as inquiry details, appointment information, and message history.
        </p>
        <p className="text-muted-foreground">
          When you visit our website, we may automatically collect limited technical information such as your IP address, browser type, device information, referral source, and pages visited.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-10 mb-4">How We Use Information</h2>
        <p className="text-muted-foreground">
          We may use the information we collect to respond to inquiries, provide requested services, schedule consultations, communicate with you, operate and improve our website, maintain our records, and comply with legal obligations.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-10 mb-4">Cookies and Analytics</h2>
        <p className="text-muted-foreground">
          Our website may use cookies and similar technologies to improve functionality, understand website usage, and enhance the user experience. You can usually adjust your browser settings to refuse cookies, although some parts of the website may not function properly if you do so.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-10 mb-4">When We May Disclose Information</h2>
        <p className="text-muted-foreground">
          We may disclose personal information to trusted service providers that help us operate our website, communications, scheduling, hosting, analytics, and related business functions. We may also disclose information when required by law, to protect our rights, or in connection with a business transaction such as a merger, acquisition, or sale of assets.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-10 mb-4">SMS and Mobile Information</h2>
        <p className="text-muted-foreground">
          If you opt in to receive text messages from us, we may use your mobile number to send you the messages you requested, such as appointment-related communications, service updates, or other customer care messages. Message frequency may vary. Message and data rates may apply.
        </p>
        <p className="text-muted-foreground">
          You can opt out of text messages at any time by replying STOP. For help, reply HELP or contact us using the information below.
        </p>
        <p className="text-muted-foreground">
          We do not sell, rent, or share your mobile number or SMS opt-in data with third parties or affiliates for their marketing or promotional purposes. Text messaging originator opt-in data and consent are not shared with third parties or affiliates for marketing or promotional purposes.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-10 mb-4">Data Security</h2>
        <p className="text-muted-foreground">
          We use reasonable administrative, technical, and organizational safeguards designed to protect personal information against unauthorized access, loss, misuse, or disclosure. No method of transmission over the internet or method of electronic storage is completely secure, so we cannot guarantee absolute security.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-10 mb-4">Your Choices</h2>
        <p className="text-muted-foreground">
          You may contact us at any time to ask to update or correct your contact information or to opt out of non-essential communications from us.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-10 mb-4">Third-Party Links</h2>
        <p className="text-muted-foreground">
          Our website may contain links to third-party websites. We are not responsible for the privacy practices, content, or security of those third-party sites.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-10 mb-4">Changes to This Policy</h2>
        <p className="text-muted-foreground">
          We may update this Privacy Policy from time to time. Any updated version will be posted on this page with a revised effective date.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-10 mb-4">Contact Us</h2>
        <p className="text-muted-foreground">
          If you have any questions about this Privacy Policy or our data practices, please contact us at:
        </p>
        <p className="text-muted-foreground">
          <strong className="text-foreground">Email:</strong>{" "}
          <a href="mailto:erik@themetriclab.ca" className="text-primary hover:underline">erik@themetriclab.ca</a>
        </p>
        <p className="text-muted-foreground">
          <strong className="text-foreground">Phone:</strong>{" "}
          <a href="tel:+17057838414" className="text-primary hover:underline">+1-705-783-8414</a>
        </p>
      </div>
    </main>
    </>
  );
}
