# Drushika Real Estate — Bug Report

**Status:** Infrastructure created; awaiting first GitHub Actions cloud execution to populate live runtime/visual findings.  
**Production URL:** https://drushika-real-estate.vercel.app/  
**Artifact Source:** GitHub Actions workflow `.github/workflows/drushika-qa.yml` (`drushika-playwright-html-report-*`, `drushika-qa-artifacts-*`)

---

## Severity Definitions

- **Critical:** Production route unreachable (5xx/404), uncaught runtime crash, hydration failure breaking UI, or core navigation unusable.
- **High:** Horizontal overflow on mobile/tablet, broken critical image/video/font, navbar overlap/clipping, or ScrollTrigger content stuck invisible.
- **Medium:** Minor layout/spacing shift, non-blocking console error, or secondary viewport visual defect.
- **Low:** Minor cosmetic inconsistency or non-critical asset warning.

---

## Recorded Bugs

> No browser-executed bugs are recorded yet because local browser installation and execution are strictly prohibited. Run the **Drushika Cloud QA** GitHub Actions workflow and populate verified failures below using the required schema.

### Bug Entry Template

| Field | Value |
| --- | --- |
| **Bug ID** | `DRU-QA-001` |
| **Severity** | `Critical` / `High` / `Medium` / `Low` |
| **Browser** | `chromium` / `firefox` / `webkit (Linux)` |
| **Viewport** | e.g., `390x844 (portrait)` |
| **Affected route** | e.g., `/projects/drushika-imperial` |
| **Expected behavior** | Clear description of expected UI/runtime behavior |
| **Actual behavior** | Observed failure from Playwright assertion / trace |
| **Screenshot or trace reference** | `drushika-qa-artifacts-<run>/...` |
| **Probable root cause** | Technical cause identified from trace/DOM |
| **Exact affected component/file** | e.g., `src/components/...` |
| **Suggested fix** | Minimal, targeted remediation |
