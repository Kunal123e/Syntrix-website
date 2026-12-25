export const B2B_PII_COPY = {
  badge: 'prototype' as const,
  badgeLabel: 'Prototype, in development',
  hero: {
    eyebrow: 'B2B PII ENGINE / LOCAL-FIRST REDACTION DESIGN',
    headline: 'Scrub personal details before data goes anywhere.',
    sub: 'A local-first scrubbing pipeline in the concept and architecture stage, not yet operational. Designed for sensitive medical claim documents so cloud processing would stay off unless a document passes leak checks. Tested in English only; other languages are planned.',
  },
  why: {
    eyebrow: '01 / WHY IT MATTERS',
    heading: 'One missed identifier can expose a real person.',
    body: 'Medical claim documents—discharge summaries, medico-legal reports (MLC), and hospital bills—contain highly sensitive health information. The cloud gate is designed to keep raw patient data on local hardware unless every detected identifier is scrubbed and verified.',
    docTypes: ['Discharge summaries', 'Medico-legal reports', 'Hospital bills'],
  },
  pipeline: {
    eyebrow: '02 / PIPELINE DESIGN',
    heading: 'Designed so cloud processing stays off by default.',
    caption: 'Planned design: cloud processing would remain off by default. Not yet operational.',
    redactionSample: {
      title: 'Before → After redaction preview',
      subtitle: 'Fictional placeholder claim excerpt showing how all 10 identifier categories are masked.',
      banner: 'Sample data · Fictional example — values cannot belong to a real person.',
      lines: [
        [
          { text: 'Patient: ' },
          { text: 'Sample Person A', mask: '[PERSON]', cat: 'Names' },
          { text: '  |  DOB: ' },
          { text: '00/00/1900', mask: '[DOB]', cat: 'Birth dates' },
          { text: '  |  UHID: ' },
          { text: 'UHID-SAMPLE-0000', mask: '[MEDICAL_UHID]', cat: 'Hospital IDs' },
        ],
        [
          { text: 'Phone: ' },
          { text: '00000 00000', mask: '[IN_PHONE]', cat: 'Phone' },
          { text: '  |  Email: ' },
          { text: 'name@example.invalid', mask: '[EMAIL_PERSONAL]', cat: 'Email' },
        ],
        [
          { text: 'Aadhaar-style: ' },
          { text: '0123 4567 8901', mask: '[IN_AADHAAR]', cat: 'National IDs' },
          { text: '  |  PAN-style: ' },
          { text: 'AAAAA0000A', mask: '[IN_PAN]', cat: 'National IDs' },
        ],
        [
          { text: 'UPI: ' },
          { text: 'sample@invalid', mask: '[IN_UPI]', cat: 'Financial' },
          { text: '  |  Address: ' },
          { text: '0 Sample Street, Demo Area, 000000', mask: '[IN_ADDRESS_LINE]', cat: 'Addresses' },
        ],
        [
          { text: 'Incident note: Attended via vehicle ' },
          { text: 'XX 00 XX 0000', mask: '[IN_VEHICLE_RC]', cat: 'Vehicle RC' },
          { text: ' near ' },
          { text: 'Sample Organisation A', mask: '[ORGANIZATION]', cat: 'Employer' },
          { text: '. Complaint: mild fever and fatigue.' },
        ],
      ],
    },
    preGate: [
      { id: 'doc', label: '01 / Document', detail: 'Planned: raw claim file enters locally' },
      { id: 'ocr', label: '02 / Local OCR', detail: 'Planned: text extracted on local machine' },
      { id: 'detect', label: '03 / Detect identifiers', detail: 'Planned: 10 personal & medical categories' },
      { id: 'mask', label: '04 / Mask', detail: 'Planned: replace detected spans with tokens' },
      { id: 'leak', label: '05 / Leak check', detail: 'Planned: scan output for missed identifiers' },
    ],
    passBranch: {
      label: 'Pass (solid line)',
      title: 'Optional faster cloud model (design)',
      body: 'In the planned design, this path would open only after a document passes the leak-check gate.',
    },
    failBranch: {
      label: 'Fail (dashed line)',
      title: 'Fully offline local model (design)',
      body: 'If an identifier is caught, the gate would stay closed for offline local model processing.',
    },
    postGate: [
      { id: 'dedup', label: '06 / Deduplicate', detail: 'Planned: SHA-256 hash & vector similarity' },
      { id: 'jsonl', label: '07 / Structured JSONL', detail: 'Planned: structured JSONL record output' },
      { id: 'audit', label: '08 / Audit log', detail: 'Planned: processing decision trail' },
    ],
  },
  categories: {
    eyebrow: '03 / WHAT WE LOOK FOR',
    heading: 'Ten identifier categories.',
    sub: 'Built to locate and mask direct identifiers and contextual clues inside medical claim records.',
    items: [
      {
        index: '01',
        title: 'Names of patients, relatives and attendants',
        tag: 'PERSON · NAME_LABEL',
        why: 'First, middle, and last names directly identify the patient, insured person, nominees, or accompanying family.',
      },
      {
        index: '02',
        title: 'Phone numbers',
        tag: 'IN_PHONE',
        why: 'Ten-digit mobile numbers and landlines directly reach or link back to the patient or family.',
      },
      {
        index: '03',
        title: 'Email addresses',
        tag: 'EMAIL_PERSONAL',
        why: 'Personal email IDs act as unique contact handles that expose identity outside the record.',
      },
      {
        index: '04',
        title: 'National IDs',
        tag: 'AADHAAR · PAN · PASSPORT · VOTER ID',
        why: 'Government-issued numbers permanently tie a medical record to an individual across systems.',
      },
      {
        index: '05',
        title: 'Hospital and medical IDs',
        tag: 'MEDICAL_UHID · MEDICAL_IP_NO · CLAIM ID',
        why: 'UHIDs, in-patient numbers, and claim IDs map straight back to a hospital internal database.',
      },
      {
        index: '06',
        title: 'Dates of birth and specific timestamps',
        tag: 'DOB · DATE_TIME',
        why: 'A birth date combined with gender and pincode can narrow a record down to a single person.',
      },
      {
        index: '07',
        title: 'Addresses, locations, pincodes',
        tag: 'IN_ADDRESS_LINE · LOCATION · IN_PINCODE',
        why: 'Street names, landmarks, and 6-digit postal codes allow a patient residence to be mapped.',
      },
      {
        index: '08',
        title: 'Financial identifiers such as UPI IDs',
        tag: 'IN_UPI',
        why: 'Virtual payment addresses and receipt bank clues expose personal financial accounts.',
      },
      {
        index: '09',
        title: 'Vehicle registration numbers',
        tag: 'IN_VEHICLE_RC',
        why: 'License plates inside medico-legal and accident records can identify the person involved.',
      },
      {
        index: '10',
        title: 'Employer, organisation or school clues',
        tag: 'ORGANIZATION',
        why: 'Naming a specific local employer, company, or school creates a re-identification clue.',
      },
    ],
  },
  messyText: {
    eyebrow: '04 / REAL-WORLD INPUT',
    heading: 'Built for messy text.',
    sub: 'Scanned claim documents rarely look like clean typed text. Detection rules have to account for imperfect OCR output.',
    items: [
      {
        title: 'OCR errors',
        body: 'Noisy scans, stamps, skew, and handwritten annotations introduce stray characters around sensitive fields.',
      },
      {
        title: 'Fused words',
        body: 'Labels and values often collide without spaces in OCR output, requiring pattern rules that look past clean word boundaries.',
      },
      {
        title: 'Misread digits',
        body: 'Look-alike characters such as digits read as letters can disrupt strict checksum checks unless fallback patterns inspect the string.',
      },
    ],
  },
  testing: {
    eyebrow: '05 / HOW WE PLAN TO TEST',
    heading: 'Designed to measure misses before opening the gate.',
    body: 'As designed, a leak-evaluation check would run on test batches, keeping any document with a missed identifier local-only. The pipeline is currently at the concept and architecture stage, not yet operational; initial testing has been in English only.',
    honestyLine:
      'No tool can promise perfect redaction. The design aims to measure misses and keep cloud processing off until a document passes.',
    goalsBadge: 'Goals, not results',
    goals: [
      { metric: 'PII recall', target: 'At least 92%', note: 'Target share of identifiers caught' },
      { metric: 'False positives', target: 'At most 5%', note: 'Target upper limit on over-masking' },
      { metric: 'Duplicate leakage', target: 'At most 2%', note: 'Target cap after SHA-256 & vector dedup' },
      { metric: 'Valid JSON', target: 'At least 98%', note: 'Target well-formed JSONL output rate' },
    ],
  },
  languages: {
    eyebrow: '06 / LANGUAGES & STACK',
    languageTitle: 'Language coverage',
    languageLabel: 'Tested in English only · Other languages planned',
    languages: ['English (tested)', 'Gujarati (planned)', 'Hindi (planned)', 'Sanskrit (planned)'],
    techTitle: 'Technology stack',
    tech: [
      { name: 'Python', role: 'Pipeline orchestration & evaluation scripts' },
      { name: 'Microsoft Presidio', role: 'Entity detection with custom Indian-language rules' },
      { name: 'Local LLM via Ollama', role: 'Offline fallback extraction & processing' },
      { name: 'SHA-256', role: 'Exact-match document deduplication' },
      { name: 'Vector similarity', role: 'Near-duplicate detection across batches' },
      { name: 'JSONL', role: 'Structured, line-delimited output records' },
    ],
  },
  faqs: {
    eyebrow: '07 / FAQ',
    heading: 'Common questions.',
    items: [
      {
        q: 'Is the B2B PII Engine operational today?',
        a: 'No. It is in the concept and architecture stage, not yet operational. Testing so far has been in English only, with other languages planned.',
      },
      {
        q: 'Would raw patient data go to the cloud?',
        a: 'The design keeps cloud processing off by default. A document would route locally unless it passes the planned leak-evaluation gate, and any missed identifier would keep it offline.',
      },
      {
        q: 'Are the 92% recall and other targets current benchmark results?',
        a: 'No. Those numbers are engineering design goals, not verified test results. The engine is a prototype in development, not yet operational.',
      },
      {
        q: 'Can you claim DPDP, HIPAA, or ISO compliance?',
        a: "No. We are building with India's DPDP Act in mind. This is not a compliance certification.",
      },
      {
        q: 'What document formats is the engine aimed at?',
        a: 'Medical claim files including discharge summaries, medico-legal reports, and attached hospital bills, including messy scanned OCR output.',
      },
      {
        q: 'Why keep both SHA-256 and vector similarity?',
        a: 'SHA-256 catches exact duplicate files while vector similarity helps flag near-duplicates such as re-scanned or slightly altered copies of the same claim.',
      },
    ],
  },
}
