import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Activity,
  AlertCircle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Check,
  CircleHelp,
  Download,
  FileHeart,
  HeartPulse,
  Info,
  LoaderCircle,
  LockKeyhole,
  Microscope,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  TriangleAlert,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import {
  analyzeBloodReport,
  bloodReportSchema,
  DEMO_SAMPLE,
  EMPTY_REPORT,
  formatReferenceRange,
  parameterDefinitions,
  type AnalysisResult,
  type AnalyzedParameter,
  type ParameterKey,
  type ReportDraft,
} from "@/lib/blood-analysis";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smart Blood Report Analyzer | Educational AI Demo" },
      {
        name: "description",
        content: "Explore a local, educational blood-test analysis demo with transparent reference-range comparisons and cautious pattern insights.",
      },
      { property: "og:title", content: "Smart Blood Report Analyzer | Educational AI Demo" },
      {
        property: "og:description",
        content: "Explore a local, educational blood-test analysis demo with transparent reference-range comparisons and cautious pattern insights.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [draft, setDraft] = useState<ReportDraft>(EMPTY_REPORT);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ParameterKey, string>>>({});
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const setFieldValue = (key: ParameterKey, value: string) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
    setAnalysis(null);
  };

  const handleAnalyze = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAnalysis(null);
    const parsed = bloodReportSchema.safeParse(draft);

    if (!parsed.success) {
      const nextErrors: Partial<Record<ParameterKey, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && isParameterKey(key) && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setIsAnalyzing(true);
    window.setTimeout(() => {
      setAnalysis(analyzeBloodReport(parsed.data));
      setIsAnalyzing(false);
      window.requestAnimationFrame(() => {
        document.getElementById("analysis-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }, 420);
  };

  const loadDemo = () => {
    setDraft(DEMO_SAMPLE);
    setFieldErrors({});
    setAnalysis(null);
  };

  const resetForm = () => {
    setDraft(EMPTY_REPORT);
    setFieldErrors({});
    setAnalysis(null);
  };

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero-band">
          <div className="page-width hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">AI for integrated bioinformatics &amp; health data</p>
              <h1 className="display-title">Smart blood report <span>analyzer</span></h1>
              <p className="hero-subtitle">AI-inspired blood-test analysis and health insights</p>
              <p className="hero-description">
                A thoughtful way to explore blood-test values. Compare eight common parameters with
                educational reference ranges and see how a transparent pattern classifier explains its result.
              </p>
              <div className="hero-actions">
                <Button asChild size="lg" className="gap-2">
                  <a href="#analyzer">Analyze blood report <ArrowRight aria-hidden="true" /></a>
                </Button>
                <Button asChild variant="outline" size="lg" className="gap-2">
                  <a href="#how-it-works">Explore the method <BookOpenText aria-hidden="true" /></a>
                </Button>
              </div>
              <div className="hero-assurance" aria-label="Privacy and educational safeguards">
                <span><LockKeyhole size={14} aria-hidden="true" /> No account or saved results</span>
                <span><ShieldCheck size={14} aria-hidden="true" /> Educational use only</span>
              </div>
            </div>
            <figure className="hero-art">
              <img src="/medical-report-illustration.png" alt="Illustration of blood cells, sample tubes, a report chart and a magnifying glass" />
              <figcaption className="hero-art-caption">
                <span>Blood data · visualized</span>
                <span>Local demonstration</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="page-width feature-section" aria-labelledby="features-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A clearer first look</p>
              <h2 className="display-title" id="features-title">From numbers to patterns</h2>
            </div>
            <p>Designed for learning and review, with the reasoning kept visible at every step.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-item">
              <div className="feature-icon"><Activity size={19} aria-hidden="true" /></div>
              <div><h3>Intelligent blood parameter analysis</h3><p>Compare eight values against clearly labeled demo ranges, one by one.</p></div>
            </article>
            <article className="feature-item">
              <div className="feature-icon"><Target size={19} aria-hidden="true" /></div>
              <div><h3>AI-based pattern classification</h3><p>See how each below- or above-range result affects the simple rule-based outcome.</p></div>
            </article>
            <article className="feature-item">
              <div className="feature-icon"><FileHeart size={19} aria-hidden="true" /></div>
              <div><h3>Easy-to-understand health insights</h3><p>Review a visual summary, cautious observations and a clear next step.</p></div>
            </article>
          </div>
        </section>

        <section className="analyzer-section" id="analyzer" aria-labelledby="analyzer-title">
          <div className="page-width">
            <div className="analyzer-header">
              <div>
                <p className="eyebrow">Report workspace · 8 parameters</p>
                <h2 className="display-title" id="analyzer-title">Enter report values</h2>
                <p>Use your laboratory's printed ranges when reviewing a real report. This demonstration uses simplified reference ranges and does not keep the values you enter.</p>
              </div>
              <div className="header-label"><Microscope size={15} aria-hidden="true" /> Sample analysis</div>
            </div>

            <div className="demo-notice" role="note">
              <Info size={17} aria-hidden="true" />
              <span><strong>Educational demonstration, not medical advice or a diagnosis.</strong> Avoid entering identifying information. Reference ranges vary by laboratory and individual context; discuss results with a qualified healthcare professional.</span>
            </div>

            <form className="input-panel" onSubmit={handleAnalyze} noValidate>
              <div className="form-topline">
                <strong>Blood-test parameters</strong>
                <span className="demo-label"><Sparkles size={13} aria-hidden="true" /> Sample values are fictional</span>
              </div>
              <fieldset disabled={isAnalyzing} className="border-0 p-0 m-0 min-w-0">
                <legend className="sr-only">Enter blood-test results</legend>
                <div className="parameter-grid">
                  {parameterDefinitions.map((parameter) => {
                    const error = fieldErrors[parameter.key];
                    const helperId = `${parameter.key}-help`;
                    const errorId = `${parameter.key}-error`;
                    return (
                      <div className="parameter-field" key={parameter.key}>
                        <div className="field-label-line">
                          <Label htmlFor={parameter.key}>{parameter.label}</Label>
                          <span className="field-unit">{parameter.unit}</span>
                        </div>
                        <Input
                          id={parameter.key}
                          type="number"
                          min="0"
                          step="any"
                          inputMode="decimal"
                          placeholder={parameter.example}
                          value={draft[parameter.key]}
                          aria-invalid={Boolean(error)}
                          aria-describedby={error ? `${helperId} ${errorId}` : helperId}
                          onChange={(event) => setFieldValue(parameter.key, event.target.value)}
                        />
                        <p id={helperId} className="field-helper">{parameter.helper}</p>
                        {error && <p id={errorId} className="field-error" role="alert">{error}</p>}
                      </div>
                    );
                  })}
                </div>
              </fieldset>
              <div className="form-actions">
                <div className="form-actions-left">
                  <Button type="button" variant="outline" onClick={loadDemo} disabled={isAnalyzing} className="gap-2">
                    <Sparkles size={15} aria-hidden="true" /> Load fictional sample
                  </Button>
                  <Button type="button" variant="ghost" onClick={resetForm} disabled={isAnalyzing} className="gap-2">
                    <RotateCcw size={15} aria-hidden="true" /> Reset
                  </Button>
                </div>
                <div className="form-actions-right">
                  <Button type="submit" size="lg" disabled={isAnalyzing} className="gap-2">
                    {isAnalyzing ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <HeartPulse size={16} aria-hidden="true" />}
                    {isAnalyzing ? "Reviewing values…" : "Analyze report"}
                  </Button>
                </div>
              </div>
              <p className="classification-note">The local classifier counts results outside its example ranges. It is not a trained or clinically validated model.</p>
            </form>

            {analysis && <AnalysisReport analysis={analysis} />}
          </div>
        </section>

        <section className="page-width feature-section" id="how-it-works">
          <div className="section-heading">
            <div><p className="eyebrow">Understand the approach</p><h2 className="display-title">A transparent demo model</h2></div>
            <p>This prototype uses explainable rules rather than claiming a trained medical AI model.</p>
          </div>
          <div className="callout-band">
            <CircleHelp size={18} aria-hidden="true" />
            <span>Each out-of-range value contributes one point: zero results map to <strong>within demo ranges</strong>, one or two to <strong>attention required</strong>, and three or more to a <strong>high risk pattern</strong> for educational review only. The label is not a measure of clinical risk.</span>
          </div>
          <a className="next-link" href="/methodology">Read the methodology and project workflow <ArrowRight size={15} aria-hidden="true" /></a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function isParameterKey(value: string): value is ParameterKey {
  return parameterDefinitions.some((parameter) => parameter.key === value);
}

function AnalysisReport({ analysis }: { analysis: AnalysisResult }) {
  const abnormalCount = analysis.parameters.length - analysis.normalCount;
  const chartData = analysis.parameters.map((parameter) => ({
    ...parameter,
    percentOfUpperLimit: (parameter.value / parameter.high) * 100,
  }));
  const distribution = [
    { name: "Within demo range", value: analysis.normalCount, fill: "var(--status-normal)" },
    { name: "Outside demo range", value: abnormalCount, fill: "var(--status-above)" },
  ].filter((item) => item.value > 0);
  const belowCount = analysis.parameters.filter((parameter) => parameter.status === "below").length;
  const aboveCount = analysis.parameters.filter((parameter) => parameter.status === "above").length;
  const statusIcon = analysis.status === "normal"
    ? <Check size={15} aria-hidden="true" />
    : analysis.status === "attention"
      ? <TriangleAlert size={15} aria-hidden="true" />
      : <AlertCircle size={15} aria-hidden="true" />;

  return (
    <section className="analysis-results" id="analysis-results" aria-live="polite" aria-labelledby="report-title">
      <div className="report-heading">
        <div>
          <p className="eyebrow">Educational summary · fictional/demo data</p>
          <h2 className="display-title" id="report-title">Analysis report</h2>
          <p>{analysis.patternExplanation}</p>
        </div>
        <div className={`report-status status-${analysis.status === "high-risk" ? "above" : analysis.status === "attention" ? "below" : "normal"}`}>
          {statusIcon}{analysis.statusLabel}
        </div>
      </div>

      <div className="report-stats" aria-label="Analysis overview">
        <div className="report-stat"><div className="report-stat-icon"><Activity size={16} aria-hidden="true" /></div><div><span>Parameters reviewed</span><strong>{analysis.parameters.length}</strong></div></div>
        <div className="report-stat"><div className="report-stat-icon"><AlertCircle size={16} aria-hidden="true" /></div><div><span>Outside demo range</span><strong>{abnormalCount}</strong></div></div>
        <div className="report-stat"><div className="report-stat-icon"><Check size={16} aria-hidden="true" /></div><div><span>Within demo range</span><strong>{analysis.normalCount}</strong></div></div>
      </div>

      <div className="report-chart-grid">
        <figure className="chart-panel">
          <figcaption><h3>Parameter comparison</h3><p>Value as a percentage of the demo upper reference boundary; colors show below, within, or above range.</p></figcaption>
          <div className="chart-container" role="img" aria-label="Horizontal bar chart comparing each value to its demo upper reference boundary">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 8, right: 20, bottom: 4, left: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 150]} ticks={[0, 50, 100, 150]} tickFormatter={(value: number) => `${value}%`} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="shortLabel" width={64} tick={{ fill: "var(--foreground)", fontSize: 10 }} axisLine={false} tickLine={false} />
                <ReferenceLine x={100} stroke="var(--muted-foreground)" strokeDasharray="4 4" />
                <Tooltip content={<ComparisonTooltip />} cursor={{ fill: "var(--secondary)" }} />
                <Bar dataKey="percentOfUpperLimit" name="Relative value" maxBarSize={18} radius={[0, 4, 4, 0]}>
                  {chartData.map((item) => (
                    <Cell key={item.key} fill={item.status === "normal" ? "var(--status-normal)" : item.status === "below" ? "var(--status-below)" : "var(--status-above)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </figure>

        <figure className="chart-panel">
          <figcaption><h3>Range distribution</h3><p>Count of entered values that sit inside or outside these demo ranges.</p></figcaption>
          <div className="distribution-layout">
            <div className="distribution-chart" role="img" aria-label={`${analysis.normalCount} values within demo range and ${abnormalCount} outside demo range`}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={distribution} dataKey="value" nameKey="name" innerRadius="60%" outerRadius="88%" paddingAngle={3} stroke="none">
                    {distribution.map((item) => <Cell key={item.name} fill={item.fill} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="distribution-legend" aria-label="Chart legend">
              <div className="legend-item"><span className="legend-dot bg-status-normal" aria-hidden="true" /><span>Within range</span><strong>{analysis.normalCount}</strong></div>
              <div className="legend-item"><span className="legend-dot bg-status-above" aria-hidden="true" /><span>Outside range</span><strong>{abnormalCount}</strong></div>
            </div>
          </div>
        </figure>
      </div>

      <div className="report-subsection">
        <h3>Parameter-by-parameter review</h3>
        <p>These are comparisons with the demonstration ranges below—not interpretations of a person's health.</p>
        <div className="parameter-results">
          {analysis.parameters.map((parameter) => (
            <article className="parameter-result" key={parameter.key}>
              <div className="parameter-result-top">
                <h4>{parameter.label}</h4>
                <span className={`mini-status text-status-${parameter.status === "normal" ? "normal" : parameter.status === "below" ? "below" : "above"}`}>
                  {parameter.status === "normal" ? <Check size={12} aria-hidden="true" /> : parameter.status === "below" ? <ArrowDownRight size={12} aria-hidden="true" /> : <ArrowUpRight size={12} aria-hidden="true" />}
                  {parameter.statusLabel}
                </span>
              </div>
              <strong className="result-value">{parameter.value} <span className="field-unit">{parameter.unit}</span></strong>
              <span className="result-range">Demo reference: {formatReferenceRange(parameter)}</span>
            </article>
          ))}
        </div>
      </div>

      <div className="pattern-explanation">
        <div className="pattern-panel">
          <h4>Why this pattern was shown</h4>
          <p>{analysis.classificationExplanation}</p>
          {abnormalCount > 0 ? (
            <ul>
              {analysis.parameters.filter((parameter) => parameter.status !== "normal").map((parameter) => (
                <li key={parameter.key}>{parameter.label}: {parameter.statusLabel.toLowerCase()} ({parameter.value} {parameter.unit}; demo range {formatReferenceRange(parameter)}).</li>
              ))}
            </ul>
          ) : <p>No entered value fell outside this demonstration's configured range.</p>}
        </div>
        <div className="pattern-panel">
          <h4>Suggested next step</h4>
          <p>{belowCount} value{belowCount === 1 ? " is" : "s are"} below and {aboveCount} value{aboveCount === 1 ? " is" : "s are"} above the demo ranges. If reviewing a real result, compare it with the laboratory's own printed interval and discuss questions or unusual findings with a qualified healthcare professional.</p>
        </div>
      </div>

      <div className="report-disclaimer" role="note">
        <TriangleAlert size={16} aria-hidden="true" />
        <span><strong>Educational demonstration only.</strong> This pattern is not medical advice, diagnosis, or a clinical risk score. Reference ranges vary with laboratory, age, sex, method, and clinical context. Do not start, stop, or change treatment based on this page.</span>
      </div>
      <div className="form-actions-right print-hidden mt-4">
        <Button type="button" variant="outline" onClick={() => window.print()} className="gap-2">
          <Download size={15} aria-hidden="true" /> Print or save report
        </Button>
      </div>
    </section>
  );
}

function ComparisonTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload?: AnalyzedParameter & { percentOfUpperLimit: number } }>;
}) {
  const item = payload?.[0]?.payload;
  if (!active || !item) return null;

  return (
    <div className="chart-tooltip">
      <strong>{item.label}</strong>
      <span>{item.value} {item.unit} · demo range {formatReferenceRange(item)}</span>
      <span>{item.statusLabel}</span>
    </div>
  );
}
