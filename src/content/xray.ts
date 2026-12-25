export const XRAY_COPY = {
  badge: 'planned' as const,
  badgeLabel: 'Planned',
  title: 'Syntrix X-ray Assist',
  headline: 'Organize X-rays, prepare draft reports, and keep a radiologist in charge.',
  summary:
    'Concept and planned functionality; development and validation pending. Syntrix X-ray Assist is planned to help labs and research teams handle X-ray images safely by removing patient details, storing images encrypted, preparing a draft report from fixed templates, and letting a radiologist check and sign it. It is not a diagnostic tool.',
  banner: 'Concept preview · Research use only, not for diagnosis',
  howItWorks: {
    eyebrow: '01 / HOW IT WILL WORK',
    heading: 'Seven planned steps with a radiologist in control.',
    steps: [
      {
        number: '01',
        title: 'Upload',
        body: 'A lab will upload an X-ray. The system will keep only the picture and drop hidden patient details in the file.',
      },
      {
        number: '02',
        title: 'Protect',
        body: "Each case will receive a random code instead of the patient's identity. Both the image and patient ID will be encrypted.",
      },
      {
        number: '03',
        title: 'Check the image',
        body: 'Blank, too dark, too bright or too small images will be rejected before anything else happens.',
      },
      {
        number: '04',
        title: 'Draft',
        body: 'A model will suggest how likely each finding is, such as fracture, pneumonia or effusion, only after approval, development and testing. Drafts will be built strictly from fixed, carefully worded sentences, and the AI will never write free text.',
      },
      {
        number: '05',
        title: 'Radiologist review',
        body: 'The radiologist will accept, change or reject each finding. Only the radiologist will be able to finalize the report, with their name and registration number.',
      },
      {
        number: '06',
        title: 'Record',
        body: 'Every step will be logged, and every final report will be saved as a numbered version.',
      },
      {
        number: '07',
        title: 'Learning',
        body: 'Cases where the AI and the radiologist disagree will be saved, only with permission, to help improve future models.',
      },
    ],
  },
  demo: {
    eyebrow: '02 / CONCEPT PREVIEW',
    heading: 'Concept preview: planned draft review panel.',
    banner: 'Concept preview · Research use only, not for diagnosis',
    tag: 'Concept preview · Sample numbers from a placeholder model',
    caseCode: 'CASE-SYN-0042 (De-identified sample)',
    imageCaption: 'Abstract schematic illustration — not a real X-ray. Sample data, illustration only.',
    findings: [
      { id: 'f1', label: 'Fracture', score: 18, template: 'No obvious cortical discontinuity noted in sample template.' },
      { id: 'f2', label: 'Pneumonia', score: 34, template: 'Placeholder draft sentence: correlate airspace opacity clinically.' },
      { id: 'f3', label: 'Effusion', score: 12, template: 'Placeholder draft sentence: costophrenic angles appear preserved.' },
    ],
    actionsNote: 'Concept preview only — Accept / Change / Reject buttons are non-functional in this web preview.',
  },
  forLab: {
    eyebrow: '03 / PLANNED FOR A LAB',
    heading: 'What it is planned to do for a lab',
    items: [
      'Reduce time spent organizing and typing.',
      'Provide a consistent report format.',
      'Keep a clear record of who checked what and when.',
      'Collect training data only from cases that are approved and consented to.',
    ],
  },
  notDo: {
    eyebrow: '04 / BOUNDARIES',
    heading: 'What it will not do',
    items: [
      'It will not diagnose.',
      'It will not replace a radiologist.',
      'It does not process real patient data.',
      'It will not handle scans or photos of printed films in its initial scope.',
    ],
  },
  privacy: {
    eyebrow: '05 / PLANNED PRIVACY & SAFETY',
    heading: 'Planned privacy and safety',
    items: [
      'The AI will never decide. A qualified person will.',
      'Patient identity will be stored separately from the images.',
      'Images will be encrypted, and labs will only see their own data.',
      "Any training data will require the patient's permission.",
      'Every report will carry the line "Research use only, not for diagnosis".',
    ],
  },
  status: {
    eyebrow: '06 / CURRENT STATUS',
    heading: 'Current status',
    body: 'Planned concept and functionality; development and validation are pending. Before any real patient use, we will need legal agreements with each lab, ethics approval for AI training, a security review and, if AI findings are used for patient care, the right CDSCO approval.',
    requirements: [
      { index: '01', label: 'Legal agreements with each lab' },
      { index: '02', label: 'Ethics approval for AI training' },
      { index: '03', label: 'A security review' },
      { index: '04', label: 'The right CDSCO approval (if AI findings are used for patient care)' },
    ],
  },
  faqs: {
    eyebrow: '07 / FAQ',
    heading: 'Frequently asked questions.',
    items: [
      {
        q: 'Will Syntrix read my X-ray with AI?',
        a: 'Not yet. X-ray Assist is a planned concept; development and validation are pending. Any real AI model will be added only after testing and required approvals.',
      },
      {
        q: 'Can I send real patient X-rays?',
        a: 'No. Real patient X-rays will not be accepted unless development, validation, agreements, and required approvals are completed.',
      },
      {
        q: 'Who will be responsible for the final report?',
        a: 'The radiologist who reviews and signs it.',
      },
      {
        q: 'Will you sell our data?',
        a: 'No. Data will stay with the lab that owns it. Anything used for AI training will require written agreement and patient permission.',
      },
    ],
  },
}
