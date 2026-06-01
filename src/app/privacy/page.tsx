import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy — Counterside",
  description: "Privacy policy for Counterside.",
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main
        id="main-content"
        className="min-h-screen pt-32 pb-24 px-6 lg:px-8 bg-paper"
      >
        <div className="max-w-3xl mx-auto">
          <p className="overline mb-4">Privacy Policy</p>
          <h1 className="font-display text-ink text-3xl md:text-4xl mb-8 leading-tight">
            Privacy Policy
          </h1>
          <div
            className="font-body text-ink-muted text-base leading-relaxed border border-hairline p-8"
            style={{ lineHeight: 1.75, borderRadius: 0 }}
          >
            <p>
              [This page is a placeholder. Privacy Policy to be drafted with legal counsel
              under UK GDPR / PECR.]
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
