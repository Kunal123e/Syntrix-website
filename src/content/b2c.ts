export const B2C_COPY = {
  badge: 'prototype' as const,
  badgeLabel: 'Prototype',
  hero: {
    eyebrow: 'SYNTRIX B2C / INDIVIDUAL CONTRIBUTORS',
    headline: 'Contribute to the Future of AI.',
    subHeadline: 'Real people. Real-world data. Better AI datasets.',
    body: 'Syntrix Hub is building a simple way for individuals to contribute real-world information through documents, surveys and guided image tasks. Document, survey and selfie modes, AI verification and SYNX rewards are under development. Some features are planned and need testing.',
    primaryCta: 'Explore contribution modes',
    secondaryCta: 'Join the waitlist',
    secondaryCtaTopic: 'Contributor waitlist',
    coreLine: 'Collect. Verify. Prepare.',
  },
  modes: {
    eyebrow: '01 / CONTRIBUTION MODES',
    heading: 'Choose how you contribute',
    items: [
      {
        id: 'documents',
        index: '01',
        title: 'Documents',
        short:
          'Share clear document photographs and handwritten notes. Help make real-world information easier to process and structure.',
        checks: [
          'Readability and legibility',
          'Completeness',
          'Relevance to the requested data category',
          'Uniqueness and usefulness',
          'Document structure and OCR extraction',
          'Required metadata',
        ],
        note: 'A proposed Data Quality Score ranges from 0–100. Quality scores are presented here as a sample preview.',
      },
      {
        id: 'surveys',
        index: '02',
        title: 'Surveys',
        short:
          'Answer simple questions and contribute your perspectives, experiences and preferences.',
        checks: [
          'Completeness and validity',
          'Relevance to the topic',
          'Clear, understandable responses',
        ],
        note: 'Example topics include consumer preferences, everyday experiences, product feedback and general knowledge.',
      },
      {
        id: 'selfies',
        index: '03',
        title: 'Selfies & Images',
        short:
          'Follow guided instructions and contribute images for relevant visual AI data collection tasks.',
        checks: [
          'Pose, framing and task compliance',
          'Clear lighting and image usability',
          'Informed consent before capture',
        ],
        note: 'Image contributions require clear consent and appropriate privacy safeguards. Users should know the purpose and permitted use of their images.',
      },
    ],
  },
  howItWorks: {
    eyebrow: '02 / HOW IT WORKS',
    heading: 'From task selection to review.',
    steps: __SHOW_SYNX__
      ? [
          {
            number: '01',
            title: 'Choose a task',
            body: 'Explore available document, survey and image contribution opportunities.',
          },
          {
            number: '02',
            title: 'Make your contribution',
            body: 'Follow the instructions and submit your information through the platform.',
          },
          {
            number: '03',
            title: 'Verification',
            body: 'Your submission is checked against the relevant quality and task requirements.',
          },
          {
            number: '04',
            title: 'Earn SYNX',
            body: 'Eligible and approved contributions receive SYNX, an in-platform digital reward.',
          },
        ]
      : [
          {
            number: '01',
            title: 'Choose a task',
            body: 'Explore available document, survey and image contribution opportunities.',
          },
          {
            number: '02',
            title: 'Make your contribution',
            body: 'Follow the instructions and submit your information through the platform.',
          },
          {
            number: '03',
            title: 'Verification',
            body: 'Your submission is checked against the relevant quality and task requirements.',
          },
          {
            number: '04',
            title: 'Review status',
            body: 'Eligible and approved contributions are recorded in your contribution history.',
          },
        ],
  },
  qualityMatters: {
    eyebrow: '03 / QUALITY CONTROL',
    heading: 'Not every submission is approved.',
    body: 'We focus on useful, relevant and properly submitted contributions rather than simply collecting more data. Quality, completeness and task requirements determine eligibility.',
    emphasis: __SHOW_SYNX__
      ? 'Submitting is not the same as earning. Approval and quality decide.'
      : 'Submitting is not the same as approval. Quality, completeness and task compliance decide.',
  },
  demo: {
    eyebrow: '04 / INTERACTIVE PREVIEW',
    heading: 'Explore the contributor flow.',
    banner: 'Interactive preview with sample data. Nothing is uploaded or stored.',
    samples: [
      {
        id: 'notes',
        title: 'Handwritten study notes',
        subtitle: 'Clear page, straight angle, sharp contrast',
        score: 88,
        status: 'Approved' as const,
        reward: __SHOW_SYNX__ ? 20 : 0,
        reason: 'Legible text, complete margins, matches requested category.',
      },
      {
        id: 'receipt',
        title: 'Printed store invoice',
        subtitle: 'Slight shadow near bottom edge',
        score: 68,
        status: 'Approved' as const,
        reward: __SHOW_SYNX__ ? 10 : 0,
        reason: 'Readable primary fields with minor edge glare.',
      },
      {
        id: 'blur',
        title: 'Blurry folded page',
        subtitle: 'Out of focus, cropped heading',
        score: 29,
        status: 'Rejected' as const,
        reward: 0,
        reason: 'Below minimum quality threshold of 40. Please recapture clearly.',
      },
    ],
    surveyQuestions: [
      {
        id: 'q1',
        prompt: 'Which type of real-world document do you digitise most often?',
        options: ['Study notes', 'Receipts & bills', 'Printed forms', 'Rarely digitise'],
      },
      {
        id: 'q2',
        prompt: 'When checking an instruction screen, what matters most to you?',
        options: ['Short visual guide', 'Clear consent terms', 'Expected review criteria'],
      },
      {
        id: 'q3',
        prompt: 'How do you usually capture documents?',
        options: ['Phone camera in daylight', 'Indoor desk lamp', 'Flatbed scanner'],
      },
    ],
    ledger: (__SHOW_SYNX__
      ? [
          { id: 'SUB-1042', mode: 'Document Mode', detail: 'Score 88 / 100', status: 'Approved', synx: '+20' },
          { id: 'SUB-1039', mode: 'Survey Mode', detail: 'Early contribution', status: 'Approved', synx: '+10' },
          { id: 'SUB-1035', mode: 'Selfie Mode', detail: 'Framing verified', status: 'Approved', synx: '+40' },
          { id: 'SUB-1031', mode: 'Document Mode', detail: 'Score 29 / 100', status: 'Rejected', synx: '0' },
        ]
      : []) as { id: string; mode: string; detail: string; status: string; synx: string }[],
  },
  rewards: __SHOW_SYNX__
    ? {
        eyebrow: '05 / REWARD RULES',
        heading: 'Planned reward rules',
        badgeLabel: 'Planned rules. Not a claim that every flow is live',
        columns: ['Contribution', 'Approval / quality', 'SYNX reward'],
        rows: [
          ['Document', 'Quality score 80–100', '20 SYNX'],
          ['Document', 'Quality score 60–79', '10 SYNX'],
          ['Document', 'Quality score 40–59', '4 SYNX'],
          ['Document', 'Below 40', 'Rejected'],
          ['Selfie', 'Approved', '40 SYNX'],
          ['Survey', 'Early contribution reward', '10 SYNX'],
        ],
        ruleLine: 'Submitting is not the same as earning. Approval and quality decide.',
        synxBoxTitle: 'About SYNX',
        synxBoxBody:
          "SYNX is Syntrix's in-platform digital reward for approved contributions. It is not cash, not guaranteed income and not a withdrawable cryptocurrency.",
      }
    : null,
  consent: {
    eyebrow: '06 / CONSENT & PRIVACY',
    heading: 'Built around informed permission.',
    lead: 'Your contribution is used only for the purposes shown to you when you contribute.',
    items: [
      {
        title: 'Clear consent',
        body: 'Before any submission, contributors review what is requested and confirm participation.',
      },
      {
        title: 'Purpose limitation',
        body: 'Data use stays tied to the stated task and permitted purpose rather than open-ended reuse.',
      },
      {
        title: 'Withdrawal and deletion',
        body: 'A contributor deletion and withdrawal process for B2C is planned, and no contributor documents or selfies are collected through this website.',
      },
      {
        title: 'Extra care for selfies',
        body: 'Guided image and selfie tasks may involve sensitive or biometric processing depending on use, so explicit consent and stricter safeguards apply.',
      },
      {
        title: 'Adults (18+) only',
        body: 'Individual contribution tasks are intended strictly for adults aged 18 or older.',
      },
    ],
  },
  b2bBridge: {
    eyebrow: '07 / TWO-SIDED MODEL',
    heading: 'How B2C connects to B2B',
    lead: 'Data use must match each contributor\'s informed consent and permitted purpose.',
    stages: [
      {
        label: 'B2C — Individual contributors',
        body: 'People contribute documents, surveys and images under clear task instructions.',
      },
      {
        label: 'Collection & consent',
        body: 'Submissions carry explicit task consent and permitted-use boundaries.',
      },
      {
        label: 'Syntrix data infrastructure',
        body: 'Verification · Classification · Quality control · Structuring.',
      },
      {
        label: 'Prepared data outputs',
        body: 'Structured outputs prepared only where consent and requirements align.',
      },
      {
        label: 'B2B — AI developers & businesses',
        body: 'Potential customers seeking relevant, properly licensed, quality-controlled datasets.',
      },
    ],
    note: 'The commercial model connects a quality-controlled contributor network with potential B2B data preparation services. Not every submission becomes a dataset.',
  },
}
