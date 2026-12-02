import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, BookOpenText, GitBranch, Layers3, ScanSearch, Workflow } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "Methodology | Smart Blood Report Analyzer" },
      { name: "description", content: "Explore the educational workflow and explainable rule-based classification behind the Smart Blood Report Analyzer." },
      { property: "og:title", content: "Methodology | Smart Blood Report Analyzer" },
      { property: "og:description", content: "A clear walkthrough of the blood-data demonstration pipeline and its transparent classifier." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MethodologyPage,
});

const workflow = [
  { number: "01", title: "Blood test data collection", text: "A user enters eight example values. The demo asks for no name, date of birth, account, or other identifying details." },
  { number: "02", title: "Preprocessing", text: "Inputs are checked for presence, numeric format, and sensible demonstration limits before comparison." },
  { number: "03", title: "Feature extraction", text: "Each value becomes a feature with a unit, an example reference interval, and a below/within/above status." },
  { number: "04", title: "AI/ML classification", text: "A transparent rule counts out-of-range values and maps that count to an educational category." },
  { number: "05", title: "Pattern identification", text: "The result names the overall pattern and makes the contributing parameters visible." },
  { number: "06", title: "Result visualization", text: "Charts and a parameter-by-parameter summary show the values and the factors behind the label." },
  { number: "07", title: "Doctor's review", text: "A qualified healthcare professional remains essential for interpreting real laboratory results." },
];

const concepts = [
  { icon: <ScanSearch size={17} aria-hidden="true" />, title: "Data preprocessing", text: "Before analysis, values are checked so that missing entries or invalid numbers do not silently become part of the summary." },
  { icon: <Layers3 size={17} aria-hidden="true" />, title: "Feature extraction", text: "A feature is a measurable input used by a model. Here, the eight entered laboratory parameters are the features." },
  { icon: <GitBranch size={17} aria-hidden="true" />, title: "Decision Tree", text: "A decision tree follows explicit branches. This demo uses a small, readable set of threshold rules rather than a trained tree." },
  { icon: <Workflow size={17} aria-hidden="true" />, title: "Random Forest", text: "A random forest combines many decision trees. It is explained here as a concept but is not implemented or trained in this prototype." },
  { icon: <BookOpenText size={17} aria-hidden="true" />, title: "Classification", text: "Classification assigns an input to a category. The demo categories summarize how many configured ranges were crossed." },
  { icon: <Activity size={17} aria-hidden="true" />, title: "Health data interpretation", text: "A laboratory value is one part of a larger picture. Ranges, methods, symptoms, and clinical context all matter." },
];

function MethodologyPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-width content-page">
        <header className="page-intro">
          <p className="eyebrow">Project methodology</p>
          <h1 className="display-title">From sample to screen</h1>
          <p>A step-by-step view of how this educational prototype turns sample blood-test values into an explainable visual summary—and where human review stays in the loop.</p>
        </header>

        <section aria-labelledby="workflow-title">
          <div className="section-heading">
            <div><p className="eyebrow">The workflow</p><h2 className="display-title" id="workflow-title">A visible path through the data</h2></div>
            <p>Each stage is intentionally simple, inspectable, and suitable for an academic demonstration.</p>
          </div>
          <div className="workflow-list">
            {workflow.map((step) => (
              <article className="workflow-step" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-band" aria-labelledby="concepts-title">
          <p className="eyebrow">Core concepts</p>
          <h2 className="display-title" id="concepts-title">A small model, explained plainly</h2>
          <p>The prototype favors transparent rules that can be inspected. It does not claim that a real machine-learning model has been trained or clinically evaluated.</p>
          <div className="concept-grid">
            {concepts.map((concept) => (
              <article className="concept-item" key={concept.title}>
                <div className="feature-icon mb-3">{concept.icon}</div>
                <h3>{concept.title}</h3>
                <p>{concept.text}</p>
              </article>
            ))}
          </div>
          <div className="callout-band">
            <GitBranch size={18} aria-hidden="true" />
            <span><strong>Classifier used here:</strong> zero out-of-range demo values → “Within demo ranges”; one or two → “Attention required”; three or more → “High risk pattern.” Each outside value contributes one point. These illustrative thresholds are not clinical risk thresholds.</span>
          </div>
        </section>

        <section className="content-band" aria-labelledby="innovation-title">
          <p className="eyebrow">Innovation &amp; expected outcomes</p>
          <h2 className="display-title" id="innovation-title">Make complex results easier to discuss</h2>
          <div className="concept-grid">
            <article className="concept-item"><h3>Automated comparisons</h3><p>Eight common parameters are checked consistently against configurable demonstration intervals.</p></article>
            <article className="concept-item"><h3>Explainable visuals</h3><p>Charts show which measurements were within or outside the displayed intervals.</p></article>
            <article className="concept-item"><h3>Future direction</h3><p>A carefully governed future system could explore validated datasets and EHR integration with privacy safeguards and clinician oversight.</p></article>
          </div>
          <p>Potential educational benefits include faster pattern review, clearer visualization of unusual values, and stronger conversations with healthcare professionals. These are goals—not measured clinical outcomes of this demo.</p>
        </section>

        <Button asChild variant="outline" className="mt-8 gap-2">
          <Link to="/">Open the analyzer <ArrowRight size={15} aria-hidden="true" /></Link>
        </Button>
      </main>
      <SiteFooter />
    </>
  );
}