export type BadgeStatus = 'live' | 'prototype' | 'research' | 'planned' | 'idea'

export const BRAND = {
  name: 'SYNTRIX',
  altName: 'Syntrix Hub',
  coreLine: 'Collect. Verify. Prepare.',
  founder: 'Krish Rangwani',
  coBuilder: 'Kunal Kumawat',
}

export const NAV_LINKS = [
  { label: 'Overview', to: '/' },
  { label: 'B2C', to: '/b2c' },
  { label: 'PII Engine', to: '/b2b-pii-engine' },
  { label: 'CBC', to: '/cbc-report-automation' },
  { label: 'X-ray Assist', to: '/xray-assist' },
]

export const DISCLAIMERS = {
  footerPrimary:
    'Syntrix tools are workflow and data-preparation tools. They do not diagnose, interpret results clinically or replace qualified professionals.',
  footerStage:
    'Syntrix is in development. This site describes planned and prototype systems.',
  dpdpNote:
    "We are building with India's DPDP Act in mind. This is not a compliance certification.",
}

export const PARTNER_CTA = {
  eyebrow: '08 / PARTNER',
  heading: 'Work with Syntrix.',
  sub: 'Start a conversation about a lab pilot, prepared data workflows, or early-stage support.',
  buttons: [
    { label: 'Diagnostic lab pilot', topic: 'Diagnostic lab pilot' },
    { label: 'AI lab or developer', topic: 'AI lab or developer' },
    { label: 'Grant or investor', topic: 'Grant or investor' },
  ],
}

export const CONTACT_TOPICS = [
  'Diagnostic lab pilot',
  'AI lab or developer',
  'Grant or investor',
  'Contributor waitlist',
  'CBC report automation pilot',
  'X-ray Assist concept preview',
  'General enquiry',
]

export const CONTACT_COPY = {
  heading: 'Start a conversation',
  sub: 'Tell us what you are exploring. This form does not accept uploads or patient records.',
  patientWarning: 'Please do not include patient information or reports.',
  consentPrefix: 'I agree to the ',
  consentLinkLabel: 'privacy notice',
  consentSuffix: ' and understand this enquiry is used only to respond to my request.',
  ageConfirmLabel: 'I am 18 or older',
  volumeOptions: [
    'Select a range',
    'Under 25 CBC reports / day',
    '25–100 CBC reports / day',
    '100–300 CBC reports / day',
    '300+ CBC reports / day',
  ],
  submitLabel: 'Send enquiry',
  submittingLabel: 'Sending...',
  successEndpoint: 'Thank you. Your enquiry was submitted.',
  successMailto:
    'Your email client has been opened with a prefilled message. Nothing was stored in your browser.',
  placeholderEndpointNote:
    'No form endpoint is configured yet. Email us directly at syntrix.techh@gmail.com to send this enquiry.',
  errorFallback:
    'Could not send the form right now. Please try again or reach out using the contact email in the footer.',
}

export const PRIVACY_NOTICE = {
  eyebrow: 'Syntrix Hub · Ahmedabad, Gujarat, India',
  title: 'Privacy Notice',
  lastUpdated: 'Last updated: 25 December 2026',
  sections: [
    {
      heading: '1. Who We Are',
      body: 'Syntrix Hub is represented by Krish Rangwani (Founder) and Kunal Kumawat (Co-Builder). Privacy contact: syntrix.techh@gmail.com',
    },
    {
      heading: '2. Information We Collect',
      body: 'Through the contact form: name, organisation, role, city, phone number, email address, message and, for CBC enquiries, report volume and current tools. If you message us on WhatsApp, we receive your number and message. Please do not send patient records, medical reports or other sensitive information. The form is meant for people aged 18 or older.',
    },
    {
      heading: '3. Why We Collect It',
      body: 'To respond to enquiries, understand your requirements, discuss services and follow up. We do not intend to use it for unrelated purposes.',
    },
    {
      heading: '4. How Information Is Processed',
      body: 'The contact form opens a draft in your email app, which you send to us. We use Vercel for hosting and Gmail for email, and WhatsApp is run by Meta. These may process data outside India. We do not publish or sell your information.',
    },
    {
      heading: '5. Storage and Retention',
      body: "We aim to keep enquiries for up to 12 months, unless longer is reasonably necessary for an ongoing discussion or legal obligation. Copies may remain in service providers' systems under their own practices.",
    },
    {
      heading: '6. Access and Security',
      body: 'Only Krish Rangwani and Kunal Kumawat access enquiries. We aim to use reasonable technical and organisational safeguards.',
    },
    {
      heading: '7. Your Choices and Requests',
      body: "You may ask to access, correct or delete your information, or withdraw consent at any time, by emailing syntrix.techh@gmail.com. We aim to respond within 30 days. If we do not resolve your concern, you may complain to the Data Protection Board of India, as the DPDP law's complaint process takes effect.",
    },
    {
      heading: '8. B2C Contributor Platform',
      body: "The contributor platform may involve documents, surveys, selfies and other data. A separate privacy notice and a withdrawal and deletion process are planned. This notice does not cover that platform. No contributor documents or selfies are collected through this website's contact form.",
    },
    {
      heading: '9. DPDP',
      body: 'We are developing our privacy practices with the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 in mind. This notice is not a certification of legal compliance.',
    },
  ],
}

export const SEO_PAGES = {
  home: {
    title: 'Syntrix — Real-world data, made AI-lab-ready.',
    description:
      'Syntrix collects, secures and verifies documents, medical reports and X-rays so AI teams can use them safely. Early-stage ecosystem built with privacy and human review.',
    path: '/',
  },
  b2c: {
    title: 'Syntrix B2C — Contribute to the Future of AI',
    description:
      'Individual contributors participate through documents, surveys and guided image tasks with quality checks and clear consent. Early-stage prototype preview with sample data.',
    path: '/b2c',
  },
  b2bPii: {
    title: 'B2B PII Engine — Local-first redaction design | Syntrix',
    description:
      'Prototype scrubbing pipeline design for medical claim documents built around a cloud gate, local OCR, leak checks, and JSONL output. Concept and architecture stage; tested in English only.',
    path: '/b2b-pii-engine',
  },
  cbc: {
    title: 'CBC Report Automation for Labs | PDF to Excel Templates | Syntrix Hub',
    description:
      'Prototype in development aimed at extracting CBC report PDFs into Excel templates with human review. Needs further testing and validation.',
    path: '/cbc-report-automation',
  },
  xray: {
    title: 'Syntrix X-ray Assist — Planned imaging workflow concept',
    description:
      'Planned concept to organize X-rays, prepare draft reports from fixed templates, and keep a radiologist in charge. Development and validation pending.',
    path: '/xray-assist',
  },
}
