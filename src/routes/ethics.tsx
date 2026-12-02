import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, HandHeart, LockKeyhole, Scale, ShieldCheck, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const Route = createFileRoute("/ethics")({
  head: () => ({
    meta: [
      { title: "Ethics & Limitations | Smart Blood Report Analyzer" },
      { name: "description", content: "Review the educational demo's limitations, privacy approach, and ethical safeguards for healthcare AI." },
      { property: "og:title", content: "Ethics & Limitations | Smart Blood Report Analyzer" },
      { property: "og:description", content: "Why clinical review, privacy, fairness, and transparency matter in healthcare AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EthicsPage,
});

const limitations = [
  { title: "Ranges are examples", text: "The intervals are generalized teaching examples. Laboratories may use different methods and ranges; age, sex, pregnancy, and clinical context can also matter." },
  { title: "No clinical validation", text: "This deterministic prototype is not a trained or clinically tested model, and its category thresholds do not estimate disease or health risk." },
  { title: "Data quality matters", text: "Units, specimen timing, fasting status, collection conditions, and transcription errors can change how a result should be read." },
  { title: "Not a substitute for care", text: "The demo cannot examine a person, review medical history, interpret symptoms, diagnose conditions, or recommend treatment." },
];

const safeguards = [
  { icon: <LockKeyhole size={17} aria-hidden="true" />, title: "Privacy by default", text: "The analyzer runs in the browser and does not save entered report values. It does not ask for personal identifiers." },
  { icon: <Scale size={17} aria-hidden="true" />, title: "Bias awareness", text: "A future model would need representative data, subgroup evaluation, and ongoing checks for unequal performance." },
  { icon: <Eye size={17} aria-hidden="true" />, title: "Transparent reasoning", text: "The demo displays each comparison and clearly labels its simple threshold logic instead of hiding a score behind an AI claim." },
  { icon: <HandHeart size={17} aria-hidden="true" />, title: "Human oversight", text: "Healthcare decisions belong with qualified professionals and the person receiving care—not an automated category." },
];

function EthicsPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-width content-page">
        <header className="page-intro">
          <p className="eyebrow">Responsible healthcare AI</p>
          <h1 className="display-title">Trust begins with limits</h1>
          <p>Health data deserves careful handling and honest communication. This page explains what the demonstration can—and cannot—say.</p>
        </header>

        <div className="demo-notice" role="note">
          <TriangleAlert size={18} aria-hidden="true" />
          <span><strong>This tool is for education only.</strong> It does not provide medical advice, a diagnosis, a clinical risk score, or treatment recommendations. For a real result, speak with a qualified healthcare professional.</span>
        </div>

        <div className="ethics-grid">
          <section aria-labelledby="limitations-title">
            <p className="eyebrow">Limitations</p>
            <h2 className="display-title" id="limitations-title">Read the result in context</h2>
            <div className="ethics-list">
              {limitations.map((item) => (
                <article className="ethics-point" key={item.title}>
                  <TriangleAlert size={16} aria-hidden="true" />
                  <div><strong>{item.title}</strong><p>{item.text}</p></div>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="safeguards-title">
            <p className="eyebrow">Ethical considerations</p>
            <h2 className="display-title" id="safeguards-title">Build with care</h2>
            <div className="ethics-list">
              {safeguards.map((item) => (
                <article className="ethics-point" key={item.title}>
                  {item.icon}
                  <div><strong>{item.title}</strong><p>{item.text}</p></div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section className="content-band" aria-labelledby="range-context-title">
          <p className="eyebrow">Range context</p>
          <h2 className="display-title" id="range-context-title">One number is never the whole story</h2>
          <p>Reference intervals are set by laboratories using their methods and populations. A value outside an interval does not automatically mean illness; a value inside one does not rule out a concern. Review the report's own range and the full clinical picture with a professional.</p>
          <div className="callout-band"><ShieldCheck size={18} aria-hidden="true" /><span><strong>Privacy note:</strong> values entered in this prototype remain in the current page state only and are not written to a database or browser storage. Clearing the page resets the working session.</span></div>
        </section>

        <Button asChild variant="outline" className="mt-8 gap-2">
          <Link to="/references">View references <ArrowRight size={15} aria-hidden="true" /></Link>
        </Button>
      </main>
      <SiteFooter />
    </>
  );
}