import type { BadgeStatus } from './common'
import { XRAY_COPY } from './xray'

export const HOME_COPY = {
  hero: {
    headline: 'Real-world data, made AI-lab-ready.',
    sub: 'Syntrix collects, secures and verifies documents, medical reports and X-rays so AI teams can use them safely.',
    monoStrip: ['01 / COLLECT', '02 / VERIFY', '03 / PREPARE'],
    primaryCta: 'Explore the ecosystem',
    secondaryCta: 'Partner with us',
    stageLine: 'Early stage. Tested with sample data.',
    audiences: [
      {
        id: 'lab',
        label: 'Diagnostic lab',
        summary: 'Workflow tools that adapt to your own sheet and keep staff in control of every report.',
        primaryLabel: 'CBC Automation & pilot',
        primaryTo: '/cbc-report-automation',
        secondaryLabel: 'X-ray Assist (planned)',
        secondaryTo: '/xray-assist',
        contactTopic: 'Diagnostic lab pilot',
        contactLabel: 'Request a lab pilot',
      },
      {
        id: 'ai',
        label: 'AI developer',
        summary: 'Local-first redaction behind a leak-check gate plus consent-bound data contribution pipelines.',
        primaryLabel: 'B2B PII Engine',
        primaryTo: '/b2b-pii-engine',
        secondaryLabel: 'B2C consent model',
        secondaryTo: '/b2c',
        contactTopic: 'AI lab or developer',
        contactLabel: 'Developer enquiry',
      },
      {
        id: 'investor',
        label: 'Grant or investor',
        summary: 'Transparent maturity badges, two-sided architecture, and what is required before real-world scale.',
        primaryLabel: 'Jump to Status Board',
        primaryTo: '#status',
        secondaryLabel: 'Team & roadmap',
        secondaryTo: '#team',
        contactTopic: 'Grant or investor',
        contactLabel: 'Start a conversation',
      },
    ],
  },
  problem: {
    eyebrow: '01 / PROBLEM',
    heading: 'Raw real-world data is rarely usable as it arrives.',
    sub: 'Before AI systems can work responsibly with documents, lab reports, or medical images, four structural gaps stand in the way.',
    cards: [
      {
        index: '01',
        title: 'Unverified uploads',
        body: 'Raw submissions arrive incomplete, blurry, duplicated, or off-topic. Without structured verification and task checks, noisy inputs weaken downstream workflows.',
      },
      {
        index: '02',
        title: 'Data held inside individual labs',
        body: 'Diagnostic reports often sit locked in PDFs and disconnected local folders inside each lab, making consistent structuring slow and repetitive.',
      },
      {
        index: '03',
        title: 'Personal identifiers',
        body: 'Documents and medical claims routinely contain names, phone numbers, IDs, addresses, and hospital codes. One missed identifier can expose a real person.',
      },
      {
        index: '04',
        title: 'X-ray images that text tools cannot handle',
        body: 'Medical imaging requires separate metadata stripping, image-quality checks, encryption, and qualified radiologist review—outside what plain text pipelines support.',
      },
    ],
  },
  ecosystem: {
    eyebrow: '02 / ECOSYSTEM',
    heading: 'One spine connecting collection, protection, and preparation.',
    sub: 'Select any node to inspect its role and open its module page. Data moves only along permitted paths.',
    bandTitle: 'Syntrix data infrastructure: verification, classification, quality control, structuring',
    leftSources: [
      {
        id: 'contributors',
        label: 'Individual contributors',
        description: 'People contributing documents, surveys, and guided images under clear task consent.',
        to: '/b2c',
      },
      {
        id: 'labs',
        label: 'Diagnostic labs',
        description: 'Labs exploring workflow tools on their own reports and images under strict ownership.',
        to: '/cbc-report-automation',
      },
    ],
    modules: [
      {
        id: 'b2c',
        label: 'Syntrix B2C',
        status: 'prototype' as BadgeStatus,
        statusLabel: 'Prototype',
        description: 'Document, survey and selfie modes, AI verification and SYNX rewards are under development. Some features are planned and need testing.',
        to: '/b2c',
      },
      {
        id: 'pii',
        label: 'B2B PII Engine',
        status: 'prototype' as BadgeStatus,
        statusLabel: 'Prototype, in development',
        description: 'Concept and architecture stage, not yet operational. Designed for local-first redaction; tested in English only.',
        to: '/b2b-pii-engine',
      },
      {
        id: 'cbc',
        label: 'CBC Automation',
        status: 'prototype' as BadgeStatus,
        statusLabel: 'Prototype, in development',
        description: 'Goal: extract CBC data from PDFs into Excel templates. Needs further testing and validation.',
        to: '/cbc-report-automation',
      },
      {
        id: 'xray',
        label: 'X-ray Assist',
        status: 'planned' as BadgeStatus,
        statusLabel: 'Planned',
        description: 'Planned concept for de-identified imaging workflows, fixed-template drafts, and radiologist sign-off.',
        to: '/xray-assist',
      },
    ],
    rightStages: [
      {
        id: 'outputs',
        label: 'Prepared data outputs (planned)',
        description: 'Quality-checked, structured outputs prepared only where contributor consent and permissions apply.',
      },
      {
        id: 'customers',
        label: 'AI developers and businesses (potential customers)',
        description: 'Future B2B customers seeking relevant, properly licensed, quality-controlled datasets.',
      },
    ],
    dashedLabel: 'only with written agreement and patient permission',
    caption: 'Data is used only as each contributor, patient and lab has agreed.',
    defaultHint: 'Hover or tap any node to trace its path. Click a module node to open its page.',
  },
  modules: {
    eyebrow: '03 / MODULES',
    heading: 'Four focused modules. Honest maturity.',
    items: [
      {
        index: '01',
        title: 'Syntrix B2C',
        badge: 'prototype' as BadgeStatus,
        badgeLabel: 'Prototype',
        summary:
          'Document, survey and selfie modes, AI verification and SYNX rewards are under development. Some features are planned and need testing.',
        cta: 'Explore Syntrix B2C',
        to: '/b2c',
      },
      {
        index: '02',
        title: 'B2B PII Engine',
        badge: 'prototype' as BadgeStatus,
        badgeLabel: 'Prototype, in development',
        summary:
          'Concept and architecture stage, not yet operational. Designed to scrub 10 categories of personal and medical identifiers behind a local-first cloud gate. Tested in English only; other languages are planned.',
        cta: 'Explore B2B PII Engine',
        to: '/b2b-pii-engine',
      },
      {
        index: '03',
        title: 'CBC Report Automation',
        badge: 'prototype' as BadgeStatus,
        badgeLabel: 'Prototype, in development',
        summary:
          'Goal: extract CBC data from PDFs into Excel templates, with unusual values flagged for human review. Needs further testing and validation.',
        cta: 'Explore CBC Automation',
        to: '/cbc-report-automation',
      },
      {
        index: '04',
        title: 'Syntrix X-ray Assist',
        badge: 'planned' as BadgeStatus,
        badgeLabel: 'Planned',
        summary: XRAY_COPY.summary,
        cta: 'Explore X-ray Assist',
        to: '/xray-assist',
      },
    ],
  },
  principles: {
    eyebrow: '04 / PRINCIPLES',
    heading: 'Rules we build into the architecture.',
    items: [
      {
        index: '01',
        title: 'Consent first',
        body: 'Data use must match each contributor, patient, and lab agreement. Nothing is sold behind a user’s back or folded into a dataset automatically.',
      },
      {
        index: '02',
        title: 'A qualified human decides',
        body: 'Automation drafts, organizes, and flags. Qualified professionals review, edit, and sign every clinical or regulated output.',
      },
      {
        index: '03',
        title: 'Privacy by design (local-first)',
        body: 'Cloud processing stays off by default in our redaction gate. Personal identifiers are separated, masked, and checked locally first.',
      },
      {
        index: '04',
        title: 'Honest status',
        body: 'Every module carries a clear maturity badge. Prototypes are labelled prototypes, goals are labelled goals, and planned systems stay clearly distinguished from validated tools.',
      },
    ],
  },
  statusBoard: {
    eyebrow: '05 / STATUS BOARD',
    heading: 'Current build state, plainly stated.',
    sub: 'No hidden roadmap claims. Here is where each module stands today.',
    columns: ['Module', 'Stage', 'Current note'],
    rows: [
      {
        module: 'Syntrix B2C',
        status: 'prototype' as BadgeStatus,
        badgeLabel: 'Prototype',
        note: 'Document, survey and selfie modes, AI verification and SYNX rewards are under development. Some features are planned and need testing.',
        to: '/b2c',
      },
      {
        module: 'B2B PII Engine',
        status: 'prototype' as BadgeStatus,
        badgeLabel: 'Prototype, in development',
        note: 'Concept and architecture stage, not yet operational. Tested in English only; other languages are planned.',
        to: '/b2b-pii-engine',
      },
      {
        module: 'CBC Automation',
        status: 'prototype' as BadgeStatus,
        badgeLabel: 'Prototype, in development',
        note: 'Goal: extract CBC data from PDFs into Excel templates. Needs further testing and validation.',
        to: '/cbc-report-automation',
      },
      {
        module: 'X-ray Assist',
        status: 'planned' as BadgeStatus,
        badgeLabel: 'Planned',
        note: 'Concept and planned functionality; development and validation pending.',
        to: '/xray-assist',
      },
    ],
  },
  teamRoadmap: {
    eyebrow: '06 / TEAM & HORIZON',
    heading: 'Small team. Deliberate build order.',
    sub: 'Building cautiously with sample data first, before any real patient or commercial scale.',
    members: [
      {
        initials: 'KR',
        name: 'Krish Rangwani',
        role: 'Founder, Syntrix Hub',
        linkedin: 'https://www.linkedin.com/in/krish-rangvani-034566426/',
        intro:
          'Building Syntrix Hub to make real-world data collection and preparation more useful for AI development.',
        work: 'vision and product development; AI-powered data collection and verification workflows; real-world AI data opportunities; partnerships and business opportunities.',
        skills:
          'product development, AI tools, business strategy, startup building, Python, JavaScript, API integration.',
      },
      {
        initials: 'KK',
        name: 'Kunal Kumawat',
        role: 'Co-Builder, Syntrix Hub',
        linkedin: 'https://linkedin.com/in/23-7099kunalkumawat/',
        intro:
          'Building the technology behind Syntrix Hub, focusing on AI-powered systems, software development and practical automation.',
        work: 'technical infrastructure; backend systems and AI integrations; data processing and automation workflows; new technical solutions.',
        skills:
          'software development, AI integration, Python, JavaScript, backend, databases, API integration.',
        other: 'Founder of Aurora AI.',
      },
    ],
    roadmap: [
      {
        stage: 'NOW',
        borderStyle: 'solid',
        title: 'Prototypes & architecture design',
        body: 'Developing B2C contribution modes and verification flows, designing the B2B PII Engine architecture (tested in English only so far), and building the CBC Automation prototype aimed at extracting PDF data into Excel templates.',
      },
      {
        stage: 'NEXT',
        borderStyle: 'dashed',
        title: 'Testing, validation & scoped pilots',
        body: 'Testing and validating CBC extraction on scrubbed sample reports, refining messy-text redaction rules across planned languages, and testing B2C contributor flows with a planned deletion and withdrawal process.',
      },
      {
        stage: 'LATER',
        borderStyle: 'dotted',
        title: 'X-ray Assist, approvals & wider formats',
        body: 'Developing and validating X-ray Assist, expanding to scans/photos and additional lab panels, plus legal agreements, ethics approvals, security reviews, and required CDSCO approval before any clinical patient use.',
      },
    ],
  },
}
