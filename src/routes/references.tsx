import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, LibraryBig } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const Route = createFileRoute("/references")({
  head: () => ({
    meta: [
      { title: "References | Smart Blood Report Analyzer" },
      { name: "description", content: "Trusted educational resources on laboratory tests, healthcare AI ethics, biomedical literature, and machine learning." },
      { property: "og:title", content: "References | Smart Blood Report Analyzer" },
      { property: "og:description", content: "Browse the sources supporting this educational blood analysis project." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReferencesPage,
});

const references = [
  {
    source: "World Health Organization",
    title: "Ethics and governance of artificial intelligence for health",
    note: "WHO guidance on human rights, accountability, and responsible governance for health AI.",
    url: "https://www.who.int/publications/i/item/9789240029200",
  },
  {
    source: "MedlinePlus · U.S. National Library of Medicine",
    title: "Laboratory tests",
    note: "Patient-friendly information about laboratory tests and understanding results.",
    url: "https://medlineplus.gov/lab-tests/",
  },
  {
    source: "PubMed",
    title: "Biomedical literature search: artificial intelligence in healthcare",
    note: "A searchable index for peer-reviewed biomedical research; review each study's methods and limitations.",
    url: "https://pubmed.ncbi.nlm.nih.gov/?term=artificial+intelligence+healthcare+systematic+review",
  },
  {
    source: "scikit-learn documentation",
    title: "Decision Trees",
    note: "Technical documentation describing tree-based classification and decision rules.",
    url: "https://scikit-learn.org/stable/modules/tree.html",
  },
  {
    source: "scikit-learn documentation",
    title: "Ensemble methods: Random Forests",
    note: "Overview of combining multiple estimators, including random forests.",
    url: "https://scikit-learn.org/stable/modules/ensemble.html#forest",
  },
];

function ReferencesPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-width content-page">
        <header className="page-intro">
          <p className="eyebrow">Further reading</p>
          <h1 className="display-title">References &amp; resources</h1>
          <p>Starting points for learning about laboratory results, responsible health AI, biomedical research, and classification methods.</p>
        </header>

        <div className="callout-band mb-7">
          <LibraryBig size={18} aria-hidden="true" />
          <span>These resources support education and project context. They do not validate this application's simplified ranges or demonstrate clinical performance.</span>
        </div>

        <section className="reference-list" aria-label="Project references">
          {references.map((reference, index) => (
            <article className="reference-item" key={reference.url}>
              <span className="reference-number">{String(index + 1).padStart(2, "0")}</span>
              <div><p className="eyebrow">{reference.source}</p><h3>{reference.title}</h3><p>{reference.note}</p></div>
              <a href={reference.url} target="_blank" rel="noreferrer" aria-label={`Open ${reference.title} in a new tab`}>
                Open source <ExternalLink size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </section>

        <Button asChild variant="outline" className="mt-8 gap-2">
          <Link to="/methodology">Review the methodology <ArrowRight size={15} aria-hidden="true" /></Link>
        </Button>
      </main>
      <SiteFooter />
    </>
  );
}