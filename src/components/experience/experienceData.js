// Authorized Experience facts only; missing specifics are marked with [PLACEHOLDER].
export const EXPERIENCE_META = {
  role: 'Full stack Dev intern',
  company: 'Inovamax Technologies',
  period: '2 months',
  summary:
    "As a Full stack Dev intern at Inovamax Technologies (2 months), I migrated the company's platform from PHP and Smarty templates to the MERN stack.",
}

export const CHAPTERS = [
  {
    id: 'intro',
    number: '01',
    name: 'Intro',
    title: 'Rebuilding the core platform',
    bg: '#fafaf5',
    dark: false,
    avatarAccessory: 'neutral',
    speech: 'Let me walk you through how we rebuilt it.',
    statement:
      "At Inovamax Technologies, I helped migrate the company's platform from PHP and Smarty templates to a modern MERN stack.",
    details: {
      heading: 'Migration Overview',
      summary:
        'Full stack Dev intern at Inovamax Technologies for 2 months. Focused on moving an existing production platform off legacy templates onto a decoupled JavaScript stack.',
      bullets: [
        'Role: Full stack Dev intern at Inovamax Technologies',
        'Duration: 2 months',
        'Scope: Migrated the company platform from PHP + Smarty templates to MERN',
        'Key additions: Recharts data visualisation, MD5 hashing techniques, and TortoiseGit workflow',
      ],
    },
  },
  {
    id: 'before',
    number: '02',
    name: 'Before',
    title: 'PHP + Smarty',
    lead: 'The legacy platform relied on server-rendered PHP handlers paired with Smarty (.tpl) templates, coupling business logic directly to HTML output.',
    bg: '#ffe98a',
    dark: false,
    avatarAccessory: 'glasses',
    speech: 'Smarty templates kept markup and PHP tightly glued.',
    details: {
      heading: 'Before: PHP + Smarty Templates',
      summary:
        'The previous platform relied on server-rendered PHP scripts paired with Smarty template files for page assembly.',
      bullets: [
        'Server-side template compilation using Smarty (.tpl) paired with PHP',
        'Full page reloads for route transitions and form submissions',
        'Tightly coupled presentation markup and server business logic',
        'Legacy module details: [PLACEHOLDER: Specific legacy modules migrated]',
      ],
    },
  },
  {
    id: 'after',
    number: '03',
    name: 'After',
    title: 'MERN stack',
    lead: 'Decoupled the interface and server into a React SPA communicating with Express and Node.js REST APIs backed by MongoDB.',
    bg: '#c9d8fb',
    dark: false,
    avatarAccessory: 'cap',
    speech: 'Four pieces in sync: Mongo, Express, React, and Node.',
    stackBadges: ['Mongo', 'Express', 'React', 'Node'],
    details: {
      heading: 'After: MERN Stack Architecture',
      summary:
        'Replaced legacy templates with a React frontend backed by an Express and Node.js API layer connected to MongoDB.',
      bullets: [
        'MongoDB: Document storage for migrated application records',
        'Express + Node: Structured REST API routes replacing inline PHP handlers',
        'React: Component-based client UI replacing Smarty templates',
        'Migration scope note: [PLACEHOLDER: Key routes or pages rebuilt first]',
      ],
    },
  },
  {
    id: 'modules',
    number: '04',
    name: 'Add-ons',
    title: 'Charts & MD5 hashing',
    lead: 'Built interactive reporting dashboards with Recharts and applied MD5 hashing techniques for user profile password privacy.',
    bg: '#3066e4',
    dark: true,
    compact: true,
    avatarAccessory: 'visor',
    speech: 'Added Recharts dashboards and MD5 hashing along the way.',
    sampleChartData: [
      { label: 'W1', records: 24, throughput: 18 },
      { label: 'W2', records: 38, throughput: 31 },
      { label: 'W3', records: 52, throughput: 44 },
      { label: 'W4', records: 64, throughput: 58 },
      { label: 'W5', records: 78, throughput: 71 },
    ],
    md5Explanation:
      'MD5 hashing techniques were used to protect user profile password privacy and generate fixed 128-bit digests during the migration.',
    details: {
      heading: 'Recharts Visualisation & MD5 Hashing',
      summary:
        'Two focused capabilities built inside the migrated MERN platform: interactive reporting charts with Recharts (shown with sample data) and MD5 hashing techniques for user profile password privacy.',
      bullets: [
        'Recharts: Bar and line reporting charts inside the React UI ([PLACEHOLDER: Actual metrics])',
        'MD5 hashing: Deterministic 32-hex-character digests for user profile password privacy',
        'Scratch the security card or press Reveal to test live client-side MD5 hashing',
      ],
    },
  },
  {
    id: 'workflow',
    number: '05',
    name: 'Workflow',
    title: 'TortoiseGit',
    lead: 'Managed the 2-month migration through TortoiseGit with branch separation, visual diff inspection, and staged commits.',
    bg: '#e6ecfb',
    dark: false,
    avatarAccessory: 'pin',
    speech: 'TortoiseGit kept every migration branch tidy.',
    commits: [
      {
        hash: 'a1b2c3d',
        stage: 'Stage 1',
        message: '[PLACEHOLDER: Audit PHP + Smarty views and map target routes]',
        date: '[PLACEHOLDER: Date]',
      },
      {
        hash: 'e4f5g6h',
        stage: 'Stage 2',
        message: '[PLACEHOLDER: Set up Express + Node API and MongoDB schemas]',
        date: '[PLACEHOLDER: Date]',
      },
      {
        hash: 'i7j8k9l',
        stage: 'Stage 3',
        message: '[PLACEHOLDER: Build React views, Recharts dashboards, and MD5 helpers]',
        date: '[PLACEHOLDER: Date]',
      },
      {
        hash: 'm0n1o2p',
        stage: 'Stage 4',
        message: '[PLACEHOLDER: Review diffs and merge migration branch via TortoiseGit]',
        date: '[PLACEHOLDER: Date]',
      },
    ],
    details: {
      heading: 'Version Control with TortoiseGit',
      summary:
        'Managed the migration workflow over the 2-month internship using TortoiseGit for visual diffs, branch management, and staged commits.',
      bullets: [
        'Tool: TortoiseGit (Windows Shell Git client)',
        'Tracked staged migration commits from legacy PHP + Smarty to MERN',
        'Repository / branching details: [PLACEHOLDER: Branching strategy used by the team]',
      ],
    },
  },
  {
    id: 'wrapup',
    number: '06',
    name: 'Summary',
    title: '2 months at Inovamax',
    bg: '#fafaf5',
    dark: false,
    compact: true,
    avatarAccessory: 'thumbsup',
    speech: '2 months, one complete stack migration.',
    outcomes: [
      {
        label: 'Role & Duration',
        value: 'Full stack Dev intern · 2 months',
        note: 'Inovamax Technologies',
      },
      {
        label: 'Migrated From',
        value: 'PHP + Smarty',
        note: 'Legacy server templates replaced',
      },
      {
        label: 'Migrated To',
        value: 'MERN Stack',
        note: 'MongoDB, Express, React, Node',
      },
      {
        label: 'Visualisation',
        value: 'Recharts',
        note: 'Bar and line reporting dashboards',
      },
      {
        label: 'Security',
        value: 'MD5 Hashing',
        note: 'User profile password privacy',
      },
      {
        label: 'Version Control',
        value: 'TortoiseGit',
        note: 'Visual diffs and staged commits',
      },
    ],
    details: {
      heading: 'Internship Summary (2 Months)',
      summary:
        'Summary of the 2-month Full stack Dev internship at Inovamax Technologies migrating the platform from PHP + Smarty templates to the MERN stack.',
      bullets: [
        'Duration: 2 months as Full stack Dev intern at Inovamax Technologies',
        'Platform migrated from PHP + Smarty templates to MERN stack',
        'Integrated Recharts dashboards, MD5 password hashing, and TortoiseGit workflow',
      ],
    },
  },
]
