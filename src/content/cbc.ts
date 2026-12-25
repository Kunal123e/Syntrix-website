export const CBC_COPY = {
  badge: 'prototype' as const,
  badgeLabel: 'Prototype, in development',
  hero: {
    eyebrow: 'CBC REPORT AUTOMATION / WORKFLOW TOOL',
    headline: 'Lab reports in. Excel out.',
    sub: 'Syntrix Hub is a prototype in development with the goal of extracting CBC report PDFs into your own Excel templates, flagging anything unusual for a person to review. Your columns stay as they are.',
    primaryCta: 'Book a 15-minute demo',
    secondaryCta: 'Join the free pilot',
    stageNote: 'Prototype, in development. Needs further testing and validation.',
  },
  video: {
    title: 'CBC Automation Demo',
    caption:
      'A prototype demo of extracting CBC data from PDFs and mapping it to Excel templates. Not a validated production system.',
    poster: '/media/cbc-demo-poster.webp',
  },
  videoPlaceholder: {
    label: 'CBC Automation Demo',
    caption:
      'A prototype demo of extracting CBC data from PDFs and mapping it to Excel templates. Not a validated production system.',
  },
  summary: {
    short:
      'Syntrix Hub is CBC report automation for labs. Upload a PDF, or a whole batch. The system reads the values, checks them, and flags anything unusual. A person reviews what is flagged and approves. Approved results are written into your own Excel or Google Sheet, and every step is recorded.',
    longer:
      'A lab uploads a CBC report as a PDF, or uploads one file that contains many reports. Syntrix Hub keeps the original PDF in private storage, reads the report with AI, and checks every value: units, missing fields, duplicate report IDs and results outside the reference range. Reports with flagged values wait for a reviewer, who sees the original PDF page beside the extracted values and can correct anything. Once approved, the results are written into the lab’s own spreadsheet in the lab’s own column layout, read back to confirm they match, and logged. The lab keeps its sheet, its columns and its process. Syntrix Hub adapts to them.',
  },
  shortVersions: {
    oneLine: 'Lab reports in, Excel out, with a person in control.',
    about:
      'Syntrix Hub helps labs stop retyping CBC results. Our software reads report PDFs, flags unusual values for review, and writes approved results into the lab’s own Excel or Google Sheet. Built for labs, and still early.',
    brochure:
      'Upload a CBC report, or a whole batch. Syntrix Hub is designed to read the values, check them against the report’s own reference ranges, and flag anything unusual. A reviewer approves, then approved results map into your own spreadsheet template, with a full record of every step. Prototype, in development; needs further testing and validation.',
  },
  demo: {
    eyebrow: 'SAMPLE WORKFLOW ILLUSTRATION',
    heading: 'PDF to sheet, animated preview.',
    tag: 'Sample data, illustration only',
    pdfTitle: 'SYN-SAMPLE-001.pdf',
    pdfRows: [
      { label: 'Hemoglobin', value: '13.4 g/dL', ref: '13.0–17.0' },
      { label: 'Total WBC', value: '6,800 /uL', ref: '4,000–11,000' },
      { label: 'Platelet Count', value: '245,000 /uL', ref: '150,000–410,000' },
      { label: 'RBC Count', value: '4.6 M/uL', ref: '4.5–5.5' },
    ],
    sheetColumns: ['Sample ID', 'Hemoglobin', 'WBC', 'Platelets', 'RBC', 'Check'],
    sheetRows: [
      ['SYN-001', '13.4', '6,800', '245,000', '4.6', 'Review'],
      ['SYN-002', '11.9', '7,420', '210,000', '4.1', 'Review'],
      ['SYN-003', '14.2', '5,910', '288,000', '4.9', 'Review'],
    ],
    footnote: 'Synthetic placeholder values for illustration only. Not a real patient report.',
    reviewPreview: {
      eyebrow: 'Side-by-side review preview',
      banner: 'Interactive preview with sample data. Nothing is stored or clinical advice.',
      caseId: 'SYN-002',
      sourceExcerpt: [
        { label: 'Accession ID', value: 'SYN-002' },
        { label: 'Hemoglobin', value: '11.9 g/dL', flagged: true },
        { label: 'Printed ref. range', value: '13.0–17.0 g/dL' },
        { label: 'Printed flag', value: 'L (below range)', flagged: true },
      ],
      extractedField: 'Hemoglobin',
      originalValue: '11.9',
      unit: 'g/dL',
      reason: 'Value sits below the printed reference range on the report, so this record waits for a reviewer.',
    },
  },
  problem: {
    eyebrow: '01 / THE PROBLEM',
    heading: 'Retyping CBC results steals time and invites mistakes.',
    paragraphs: [
      'Every day, lab teams copy results from CBC reports into spreadsheets, one value at a time. It is slow, it pulls skilled people away from more valuable work, and one wrong digit on a busy afternoon can travel a long way.',
      'Most labs do not want to replace their whole system. They want the result on the report to reach the sheet they already use, quickly and correctly.',
    ],
  },
  howItWorks: {
    eyebrow: '02 / HOW IT WORKS',
    heading: 'How it works, step by step.',
    steps: [
      {
        number: '01',
        title: 'Upload',
        body: 'Drop in one report, many reports, or a single PDF containing many reports. The lab chooses which sheet the results should go to. Files already uploaded are caught as duplicates.',
      },
      {
        number: '02',
        title: 'Split and read',
        body: 'A multi-report PDF is split into separate reports using each report’s accession (sample) ID, so every report is handled on its own. AI reads the values exactly as printed. Nothing is rounded or changed.',
      },
      {
        number: '03',
        title: 'Check',
        body: 'The system compares the values against the report’s own reference ranges and checks units and required fields. Anything unusual gets a flag, and unclear reads are marked for review instead of guessed.',
      },
      {
        number: '04',
        title: 'Review and approve',
        body: 'A person sees the source PDF page beside the extracted values. Flagged reports always wait for a human. Clean reports can be approved in one click. The original value is always kept, and any correction is stored separately.',
      },
      {
        number: '05',
        title: 'Write to your sheet',
        body: 'Approved results are written into your own Google Sheet, or into an updated Excel workbook that you download. The system finds the right row by the accession ID, never by patient name, and it will not overwrite cells that already contain data unless you allow it.',
      },
      {
        number: '06',
        title: 'Verify and record',
        body: 'After writing, the system reads the values back to confirm they match. Every upload, check, approval and write is recorded in an audit trail.',
      },
    ],
  },
  whatItReads: {
    eyebrow: '03 / WHAT IT READS',
    heading: 'What Syntrix Hub reads from a CBC report.',
    summary:
      'Hemoglobin, WBC (total white cell count), RBC, hematocrit, MCV, MCH, MCHC, RDW, platelet count, and the differential counts: neutrophils, lymphocytes, monocytes, eosinophils and basophils. Each value is stored with its unit, its reference range and any flag exactly as printed on the report.',
    columns: ['Group', 'Parameters read', 'Stored with'],
    rows: [
      ['Red cell values', 'Hemoglobin, RBC, hematocrit, MCV, MCH, MCHC, RDW', 'Unit, reference range & printed flag'],
      ['White cell values', 'WBC (total white cell count)', 'Unit, reference range & printed flag'],
      ['Platelets', 'Platelet count', 'Unit, reference range & printed flag'],
      ['Differential counts', 'Neutrophils, lymphocytes, monocytes, eosinophils, basophils', 'Unit, reference range & printed flag'],
    ],
  },
  features: {
    eyebrow: '04 / KEY FEATURES',
    heading: 'Built around the sheet you already use.',
    items: [
      {
        index: '01',
        title: 'Works with your own sheet',
        body: 'Different labs use different column names such as Hb, HGB or Haemoglobin. Syntrix Hub maps your columns once, and your admin approves the mapping. No format change is needed.',
      },
      {
        index: '02',
        title: 'Batch and multi-report PDFs',
        body: 'Upload one file with many reports and each becomes its own record. One problem report does not stop the others.',
      },
      {
        index: '03',
        title: 'Human review where it matters',
        body: 'Flagged values wait for a person. Clean reports can be approved together.',
      },
      {
        index: '04',
        title: 'Side-by-side checking',
        body: 'The original PDF page next to the extracted values makes review fast.',
      },
      {
        index: '05',
        title: 'Optional auto-verification',
        body: 'For labs that choose it, clean reports that pass every check can be approved automatically. It is off by default, set lab by lab, and fully logged. Flagged reports still go to a person.',
      },
      {
        index: '06',
        title: 'Safe writing',
        body: 'Rows are matched by accession ID. Existing data is not overwritten by default. Formula cells, protected sheets and merged cells are refused.',
      },
      {
        index: '07',
        title: 'Full audit trail',
        body: 'Every step, rule and approval is logged, so you can answer who did what and when.',
      },
      {
        index: '08',
        title: 'Separate lab accounts',
        body: 'Each lab sees only its own reports, with one login per person.',
      },
    ],
  },
  safety: {
    eyebrow: '05 / SAFETY & CONTROL',
    heading: 'Safety and control.',
    workflowNote:
      'Syntrix Hub is a workflow tool. It does not diagnose, interpret results clinically or replace the judgment of qualified laboratory professionals. All results must be verified by the lab’s authorised staff.',
    points: [
      'A person stays in control. Flagged results always wait for a reviewer.',
      'Nothing is written to your sheet without an approval record.',
      'Values are stored exactly as printed, and original values are never overwritten.',
      'Reports are matched by accession ID, never by patient name alone.',
      'Duplicate files and duplicate report IDs are caught.',
      'Your data stays in your lab’s account and is not shared with other labs.',
    ],
  },
  todayVsLater: {
    eyebrow: '06 / PROTOTYPE SCOPE VS COMING LATER',
    heading: 'Current prototype goal and what is coming later.',
    columns: ['Current prototype scope (needs validation)', 'Coming later'],
    rows: [
      ['CBC reports as digital PDFs', 'Scanned reports and photos (needs text recognition)'],
      ['One report, many reports, or one PDF with many reports', 'Other test panels such as liver and kidney function'],
      ['Extracting CBC data into Excel templates (in development)', 'A connector for Excel files on the lab’s own computer'],
      ['Google Sheets integration target', 'Reports and dashboards for lab managers'],
      ['English-language report layouts', 'More report layouts and languages'],
    ],
  },
  whoItIsFor: {
    eyebrow: '07 / WHO IT IS FOR',
    heading: 'Built for teams working with CBC PDFs every day.',
    body: 'Independent pathology labs, diagnostic centres, hospital labs and collection-centre networks that receive CBC results as PDFs and record them in Excel or Google Sheets. It suits teams that want to save data-entry time without changing their sheet or replacing their existing system.',
    audiences: [
      'Independent pathology labs',
      'Diagnostic centres',
      'Hospital labs',
      'Collection-centre networks',
    ],
  },
  pilotOffer: {
    eyebrow: '08 / PILOT OFFER',
    heading: 'Free 30-day pilot for a few labs.',
    points: [
      'We start with scrubbed sample reports. They have no patient identity, so no personal data is involved.',
      'We set up your own sheet format and connect it.',
      'We run 30 to 50 of your reports and compare the results with what your team entered by hand.',
      'You receive a simple report on accuracy and time saved, and decide what happens next.',
    ],
    neededLabel: 'What we need from you',
    neededBody:
      'A copy of your sheet with fake rows, 30 to 50 scrubbed sample reports, and one person to review results with us.',
    primaryCta: 'Request a pilot',
    secondaryCta: 'Book a demo',
  },
  faqs: {
    eyebrow: '09 / FAQ',
    heading: 'Frequently asked questions.',
    items: [
      {
        q: 'Do we have to change our spreadsheet?',
        a: 'No. You keep your columns, sheet names and layout. We map your columns once, and your admin approves the mapping.',
      },
      {
        q: 'Does it replace our LIS?',
        a: 'No. It helps with the step where CBC results are copied from report PDFs into your spreadsheet.',
      },
      {
        q: 'Can it make mistakes?',
        a: 'AI can misread a report, which is why flagged values and unclear reads always go to a person, and why original values are preserved. During the pilot we measure accuracy against your own entries and share the numbers.',
      },
      {
        q: 'What happens to patient data?',
        a: "The pilot uses scrubbed sample reports only. Before any real patient data is used, we put a written agreement and a documented privacy setup in place with you. We are building with India's DPDP Act in mind; this is not a compliance certification.",
      },
      {
        q: 'Does it work with scanned reports or photos?',
        a: 'Not yet. The prototype targets digital PDF reports first. Support for scans and photos is planned.',
      },
      {
        q: 'Does it work with Excel?',
        a: 'That is the primary prototype goal: extracting CBC data from PDFs into downloadable Excel templates. It needs further testing and validation. Live editing of a file on your own computer is planned, not available yet.',
      },
      {
        q: 'What if one report in a batch has a problem?',
        a: 'Only that report is held back. The others continue, and you see exactly which report needs attention and why.',
      },
      {
        q: 'Who approves the results?',
        a: 'Your own staff. Flagged results always wait for a reviewer. If your lab chooses auto-verification, only clean reports that pass every check are approved automatically, and your team can switch it off at any time.',
      },
      {
        q: 'What does it cost?',
        a: 'The pilot is free. After that we agree on a simple price once we have measured the time saved on your own reports.',
      },
      {
        q: 'How long does setup take?',
        a: 'A first demo can run on your sheet format within a day or two. A pilot runs for 30 days.',
      },
    ],
  },
  form: {
    eyebrow: '10 / CONTACT',
    heading: 'Book a demo or request a free pilot.',
    sub: 'Share your lab details and current reporting tool so we can set up your sheet format with fake rows.',
    defaultTopic: 'CBC report automation pilot',
  },
}
