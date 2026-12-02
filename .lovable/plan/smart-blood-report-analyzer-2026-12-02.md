# Smart Blood Report Analyzer

## Scope
Build the supplied undergraduate healthcare-AI demonstration as a responsive educational website, with a working blood-value analyzer and separate pages for project methodology, ethics, and references.

## Build
- Replace the home placeholder with a polished healthcare dashboard, project introduction, analyzer form, sample/reset actions, results summary, charts, parameter breakdown, and printable/downloadable report.
- Implement a transparent, local rule-based classification demo using clearly identified reference-range comparisons; validate all eight numeric fields and avoid storing entered health data.
- Add methodology, project innovation/outcomes, limitations and ethical considerations, and credible external references on focused pages with working navigation.
- Use semantic design tokens, responsive layouts, accessible labels, careful non-diagnostic language, and page-specific metadata.

## Technical details
- Keep analysis logic in a small browser-safe module and add focused tests for validation/classification behavior.
- Use an installed charting library if available; otherwise add only a suitable chart dependency.
- No backend, account, API key, or persistent health-data storage is needed.
