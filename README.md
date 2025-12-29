# Sourcing Wizard (SOP-19 aligned) — Static (no build) v2

This build implements requested wording + UX changes:
- Site dropdown (Stockholm, London, Manchester, Berlin, USA, Other + free text)
- Supplier selection from a curated supplier list (type-to-search) + add new supplier option
- Step 3 asks MES approval (no scope question, no eQMS approval ref)
- Risk criteria updated to: Supplier, Performance, Single Source, Quality, Delivery, Safety
- Criticality calculation: Critical if any High OR >=3 Medium/High (SOP/eQMS definition)
- Due diligence: only requires selecting one checkbox to proceed; free text optional
- QA planning: not a hard gate; fields optional
- Buy/PO step: no required fields; Ship-to uses same site dropdown
- Receiving: inspection level only (no NCR tracking in wizard)
- Monitoring: expanded tracking options; removed "issues observed"

## Deploy to Vercel
- Framework Preset: Other
- Build Command: (leave blank)
- Output Directory: (leave blank)

Repo root must contain:
- index.html
- styles.css
- app.js
- _redirects

Exports in Summary:
- Download JSON
- Download PDF
