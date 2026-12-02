import { Activity, CircleDot } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

const navigation = [
  { to: "/", label: "Analyzer" },
  { to: "/methodology", label: "Methodology" },
  { to: "/ethics", label: "Ethics & limits" },
  { to: "/references", label: "References" },
] as const;

export function SiteHeader() {
  const activePath = useRouterState({ select: (state) => state.location.pathname });

  return (
    <header className="site-header">
      <div className="page-width site-header-inner">
        <Link to="/" className="brand-link" aria-label="Smart Blood Report Analyzer home">
          <span className="brand-mark"><Activity size={18} aria-hidden="true" /></span>
          <span className="brand-copy"><span>SMART BLOOD</span><span>REPORT ANALYZER</span></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link${activePath === item.to ? " is-active" : ""}`}
              aria-current={activePath === item.to ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <span className="header-label"><CircleDot size={12} aria-hidden="true" /> Learning demo</span>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <div className="footer-project">
          <strong>Project: Smart Blood Report Analyzer using AI</strong>
          <span>Theme: AI for Integrated Bioinformatics and Health Data</span>
          <span>Course: Introduction to Computational Biology</span>
          <span>Assessment: Continuous Learning Assessment – 2</span>
          <span>Institution: SRM Institute of Science and Technology</span>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}