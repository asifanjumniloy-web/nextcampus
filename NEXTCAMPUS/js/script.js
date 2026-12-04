'use strict';

/* ==========================================================================
   NextCampus Version 3 — Static Frontend Prototype
   Aethermind 2026
   Strict constraints: No backend, no database, no APIs, no localStorage,
   no real AI/scoring/auth/payment/booking. In-memory UI preview only.
   ========================================================================== */

/* --------------------------------------------------------------------------
   SVG Icons & Escaping Helpers
   -------------------------------------------------------------------------- */

const paths = {
  logo: '<path d="M3 19V5l9 4 9-4v14l-9-4-9 4Z"/><path d="M12 9v6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  book: '<path d="M4 5h6a2 2 0 0 1 2 2v13a3 3 0 0 0-3-3H4zM20 5h-6a2 2 0 0 0-2 2v13a3 3 0 0 1 3-3h5z"/>',
  uni: '<path d="m3 9 9-6 9 6M4 10h16M6 10v8m4-8v8m4-8v8m4-8v8M3 21h18M4 18h16"/>',
  users: '<circle cx="9" cy="7" r="3"/><path d="M2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 4 5v2"/>',
  cap: '<path d="m2 10 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v7"/>',
  spark: '<path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chart: '<path d="M4 20V4m0 16h16M8 15l4-5 4 3 4-7"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  message: '<path d="M20 4H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4l4 4 4-4h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z"/>',
  up: '<path d="m5 14 7-7 7 7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  shield: '<path d="m12 2 9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6z"/><path d="m8 12 3 3 5-6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15.3-6.3L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.3 6.3L3 16M3 21v-5h5"/>'
};

const esc = s =>
  String(s ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));

const icon = (name, size = 18) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.info}</svg>`;

const notice = text =>
  `<div class="notice">${icon('info', 16)}<span>${text}</span></div>`;

const btnLink = (label, href, kind = '') =>
  `<a class="btn ${kind}" href="#${href}">${label} ${icon('arrow', 15)}</a>`;

function pageHead(kicker, title, desc, action = '') {
  return `
    <div class="pagehead">
      <div class="eyebrow">${kicker}</div>
      <div class="row between">
        <div>
          <h1>${title}</h1>
          <p>${desc}</p>
        </div>
        ${action}
      </div>
    </div>`;
}

/* --------------------------------------------------------------------------
   Navigation & Global DOM References
   -------------------------------------------------------------------------- */

const publicPages = [
  ['home', 'Home'],
  ['universities', 'Universities'],
  ['preparation', 'Preparation'],
  ['mock-test', 'Mock tests'],
  ['community', 'Community'],
  ['tutors', 'Find a tutor']
];

const workspacePages = [
  ['preparation', 'chart', 'Preparation'],
  ['mock-test', 'book', 'Mock tests'],
  ['community', 'users', 'Community'],
  ['tutors', 'cap', 'Find a tutor']
];

const app = document.getElementById('app');
const nav = document.getElementById('navigation');
const menu = document.getElementById('menu-toggle');

document.getElementById('brand-icon').innerHTML = icon('logo', 22);
menu.innerHTML = icon('menu', 22);
document.querySelectorAll('[data-icon]').forEach(el => {
  el.innerHTML = icon(el.dataset.icon, el.dataset.icon === 'logo' ? 19 : 15);
});

/* --------------------------------------------------------------------------
   Catalogue & Presentation Data (Static Illustrative Examples)
   -------------------------------------------------------------------------- */

// Real university names, locations, and official root websites only.
// Admissions numbers/deadlines/fees are never fabricated for real institutions.
const universitiesList = [
  {
    code: 'BRACU',
    name: 'BRAC University',
    region: 'Dhaka',
    area: 'Dhaka · Merul Badda',
    programs: ['CSE', 'BBA', 'Architecture'],
    keywords: ['engineering', 'computer science', 'business', 'design', 'brac'],
    url: 'https://www.bracu.ac.bd/'
  },
  {
    code: 'NSU',
    name: 'North South University',
    region: 'Dhaka',
    area: 'Dhaka · Bashundhara',
    programs: ['CSE', 'BBA', 'Economics'],
    keywords: ['business', 'computer science', 'finance', 'north south'],
    url: 'https://www.northsouth.edu/'
  },
  {
    code: 'IUB',
    name: 'Independent University, Bangladesh',
    region: 'Dhaka',
    area: 'Dhaka · Bashundhara',
    programs: ['CSE', 'BBA', 'Economics'],
    keywords: ['independent', 'liberal arts', 'business', 'computer science'],
    url: 'https://www.iub.edu.bd/'
  },
  {
    code: 'EWU',
    name: 'East West University',
    region: 'Dhaka',
    area: 'Dhaka · Aftabnagar',
    programs: ['CSE', 'BBA', 'Pharmacy'],
    keywords: ['east west', 'pharmacy', 'business', 'engineering'],
    url: 'https://www.ewubd.edu/'
  },
  {
    code: 'AIUB',
    name: 'American International University-Bangladesh',
    region: 'Dhaka',
    area: 'Dhaka · Kuratoli',
    programs: ['CSE', 'BBA', 'EEE'],
    keywords: ['engineering', 'electrical', 'computer science', 'american'],
    url: 'https://www.aiub.edu/'
  },
  {
    code: 'UIU',
    name: 'United International University',
    region: 'Dhaka',
    area: 'Dhaka · United City',
    programs: ['CSE', 'BBA', 'EEE'],
    keywords: ['united', 'engineering', 'electrical', 'business'],
    url: 'https://www.uiu.ac.bd/'
  },
  {
    code: 'AUST',
    name: 'Ahsanullah University of Science and Technology',
    region: 'Dhaka',
    area: 'Dhaka · Tejgaon',
    programs: ['CSE', 'EEE', 'Architecture'],
    keywords: ['ahsanullah', 'engineering', 'science', 'technology', 'architecture'],
    url: 'https://www.aust.edu/'
  },
  {
    code: 'DIU',
    name: 'Daffodil International University',
    region: 'Savar',
    area: 'Savar · Birulia',
    programs: ['CSE', 'BBA', 'Pharmacy'],
    keywords: ['daffodil', 'savar', 'pharmacy', 'software', 'business'],
    url: 'https://daffodilvarsity.edu.bd/'
  },
  {
    code: 'ULAB',
    name: 'University of Liberal Arts Bangladesh',
    region: 'Dhaka',
    area: 'Dhaka · Mohammadpur',
    programs: ['CSE', 'BBA', 'Economics'],
    keywords: ['liberal arts', 'media', 'business', 'ulab'],
    url: 'https://ulab.edu.bd/'
  }
];

// Separately labeled fictional institutions for illustrating numeric comparison UI.
const fictionalComparisonDemo = {
  headers: ['Sample University Alpha (Fictional)', 'Sample University Beta (Fictional)'],
  rows: [
    ['Sample intake window', 'Fall 2026 · Round 1 (fictional)', 'Fall 2026 · Rolling (fictional)'],
    ['Sample HSC / A-Level baseline', 'Combined GPA 7.5+ / 5 O & 2 A-Levels (fictional)', 'Combined GPA 7.0+ / 5 O & 2 A-Levels (fictional)'],
    ['Sample tuition per credit', '৳6,200 / credit (fictional)', '৳5,400 / credit (fictional)'],
    ['Sample merit waiver tier', '25%–100% admission rank waiver (fictional)', '15%–75% GPA & test waiver (fictional)'],
    ['Sample test format', 'MCQ + short essay (fictional)', 'MCQ + math reasoning (fictional)']
  ]
};

// Hardcoded presentation presets keyed by onboarding program & study duration.
// No recommendation algorithm or dynamic AI scoring is performed.
const programPresets = {
  CSE: {
    focusTopic: 'Mathematics & Logical Reasoning',
    focusDesc: 'Preset example for Computing applicants: prioritize algebra, calculus basics, and quantitative problem solving.',
    focusAreas: 'Focus areas in this preset: algebra, functions, mechanics, and quantitative reasoning.',
    subjects: [
      ['English Comprehension', 84],
      ['Higher Mathematics', 61],
      ['Physics Foundations', 49],
      ['Quantitative Reasoning', 73]
    ],
    tasks: [
      ['book', 'Review quadratic equations & functions', 'Refresh core admission algebra rules'],
      ['target', 'Quantitative reasoning timed drill', 'Practice 15 multi-step logic questions'],
      ['check', 'Mechanics formula recap', 'Review laws of motion and unit conversions']
    ],
    roadmap: [
      ['Mon', 'Algebra fundamentals', 'Targeted equation drills'],
      ['Tue', 'English reading & grammar', 'Passage comprehension practice'],
      ['Wed', 'Quantitative reasoning', 'Mixed timed problem set'],
      ['Thu', 'Physics mechanics', 'Force, work & energy review'],
      ['Fri', 'Calculus & functions', 'Limits and graph interpretation'],
      ['Sat', 'University-style mock', 'Full-length timed interface preview'],
      ['Sun', 'Mistake review', 'Revisit flagged tricky questions']
    ]
  },
  EEE: {
    focusTopic: 'Physics & Applied Mathematics',
    focusDesc: 'Preset example for Engineering applicants: focus on electricity, vectors, trigonometry, and rapid calculation.',
    focusAreas: 'Focus areas in this preset: circuits, vectors, trigonometry, and analytical speed.',
    subjects: [
      ['Applied Mathematics', 64],
      ['Physics & Circuits', 52],
      ['English Communication', 81],
      ['Analytical Reasoning', 70]
    ],
    tasks: [
      ['target', 'Ohm’s law & circuit equivalents', 'Practice series-parallel problem patterns'],
      ['book', 'Trigonometry & vector resolution', 'Refresh sine/cosine identities'],
      ['check', 'Timed English sentence correction', 'Review subject-verb and modifier rules']
    ],
    roadmap: [
      ['Mon', 'Vectors & kinematics', 'Motion and vector addition drills'],
      ['Tue', 'Trigonometry & matrices', 'Core engineering math refresh'],
      ['Wed', 'Current electricity', 'Circuit analysis fundamentals'],
      ['Thu', 'English precision', 'Grammar and short comprehension'],
      ['Fri', 'Coordinate geometry', 'Lines, circles, and slopes'],
      ['Sat', 'University-style mock', 'Timed engineering track preview'],
      ['Sun', 'Formula consolidation', 'Review weak topic notes']
    ]
  },
  BBA: {
    focusTopic: 'Quantitative & Verbal Aptitude',
    focusDesc: 'Preset example for Business applicants: prioritize business arithmetic, data sufficiency, and critical reading.',
    focusAreas: 'Focus areas in this preset: percentages, ratios, reading inference, and data interpretation.',
    subjects: [
      ['English Verbal & Grammar', 82],
      ['Business Mathematics', 58],
      ['Analytical & Data Logic', 71],
      ['General & Business Awareness', 66]
    ],
    tasks: [
      ['book', 'Percentages, ratios & profit-loss', 'Review high-frequency BBA arithmetic formulas'],
      ['target', 'Reading comprehension & inference', 'Practice 2 timed business passages'],
      ['check', 'Data sufficiency & table reading', 'Interpret sample financial charts accurately']
    ],
    roadmap: [
      ['Mon', 'Business arithmetic', 'Ratios, percentages, and interest'],
      ['Tue', 'Critical reading', 'Main idea and tone questions'],
      ['Wed', 'Data interpretation', 'Charts, tables, and averages'],
      ['Thu', 'English grammar', 'Error spotting and sentence flow'],
      ['Fri', 'Analytical puzzles', 'Seating and ordering logic drills'],
      ['Sat', 'University-style mock', 'Timed BBA exam interface preview'],
      ['Sun', 'Essay outline practice', 'Structure clear 250-word responses']
    ]
  },
  Economics: {
    focusTopic: 'Analytical Math & Data Interpretation',
    focusDesc: 'Preset example for Economics applicants: balance quantitative algebra, graphs, and structured reading.',
    focusAreas: 'Focus areas in this preset: linear equations, graph reading, and analytical writing.',
    subjects: [
      ['English Analytical Reading', 85],
      ['Quantitative Math', 60],
      ['Data & Graph Logic', 68],
      ['Contemporary Economy', 74]
    ],
    tasks: [
      ['book', 'Linear functions & inequalities', 'Practice slope and equilibrium word problems'],
      ['target', 'Statistical chart interpretation', 'Compare growth rates and index shifts'],
      ['check', 'Argument evaluation drill', 'Identify assumptions in short passages']
    ],
    roadmap: [
      ['Mon', 'Functions & graphs', 'Linear and quadratic modeling'],
      ['Tue', 'Reading comprehension', 'Dense policy and essay passages'],
      ['Wed', 'Probability & averages', 'Core quantitative basics'],
      ['Thu', 'Data sufficiency', 'Evaluating missing constraints'],
      ['Fri', 'Structured essay planning', 'Clear thesis and evidence framing'],
      ['Sat', 'University-style mock', 'Timed mixed practice preview'],
      ['Sun', 'Review & reflection', 'Re-check quantitative errors']
    ]
  },
  Architecture: {
    focusTopic: 'Spatial Reasoning & Geometry',
    focusDesc: 'Preset example for Architecture applicants: combine 3D visualization, geometry, and concise verbal clarity.',
    focusAreas: 'Focus areas in this preset: spatial rotation, proportion, geometry, and composition.',
    subjects: [
      ['Spatial Visualization', 70],
      ['Geometry & Proportion', 59],
      ['Freehand Sketch Concepts', 65],
      ['English Comprehension', 80]
    ],
    tasks: [
      ['target', '3D mental rotation & nets', 'Practice orthographic projection questions'],
      ['book', 'Coordinate & solid geometry', 'Review area, volume, and symmetry ratios'],
      ['check', 'Design vocabulary & reading', 'Short architectural comprehension set']
    ],
    roadmap: [
      ['Mon', '2D to 3D visualization', 'Plan and elevation matching'],
      ['Tue', 'Plane & solid geometry', 'Angles, triangles, and volumes'],
      ['Wed', 'Perspective & proportion', 'One-point and two-point framing'],
      ['Thu', 'English & verbal clarity', 'Concise reading comprehension'],
      ['Fri', 'Visual pattern logic', 'Symmetry and figure sequences'],
      ['Sat', 'University-style mock', 'Timed aptitude preview'],
      ['Sun', 'Portfolio sketch notes', 'Review spatial composition tips']
    ]
  },
  Pharmacy: {
    focusTopic: 'Chemistry & Biology Foundations',
    focusDesc: 'Preset example for Pharmacy applicants: strengthen organic concepts, stoichiometry, and scientific reading.',
    focusAreas: 'Focus areas in this preset: molarity, organic functional groups, and cell biology.',
    subjects: [
      ['Chemistry Foundations', 57],
      ['Biology & Physiology', 66],
      ['English Scientific Reading', 81],
      ['Basic Quantitative Math', 69]
    ],
    tasks: [
      ['book', 'Stoichiometry & solution molarity', 'Practice concentration conversion drills'],
      ['target', 'Cell biology & genetics recap', 'Review high-yield HSC/A-Level concepts'],
      ['check', 'Scientific passage comprehension', 'Practice interpreting lab summaries']
    ],
    roadmap: [
      ['Mon', 'Mole concept & solutions', 'Molarity and dilution problems'],
      ['Tue', 'Organic chemistry basics', 'Functional groups and reactions'],
      ['Wed', 'Human physiology', 'Enzymes, circulation, and immunity'],
      ['Thu', 'English comprehension', 'Academic passage drills'],
      ['Fri', 'Basic math & ratios', 'Unit conversion speed practice'],
      ['Sat', 'University-style mock', 'Timed science track preview'],
      ['Sun', 'Concept flashcards', 'Consolidate key definitions']
    ]
  },
  'Other / Undecided': {
    focusTopic: 'Core English & Analytical Reasoning',
    focusDesc: 'Preset example for exploring applicants: build versatile reading, grammar, and general quantitative fluency.',
    focusAreas: 'Focus areas in this preset: grammar accuracy, reading speed, and everyday quantitative logic.',
    subjects: [
      ['English Grammar & Usage', 80],
      ['Quantitative Aptitude', 63],
      ['Analytical Reasoning', 71],
      ['Reading Comprehension', 77]
    ],
    tasks: [
      ['book', 'High-frequency grammar patterns', 'Review tense, agreement, and prepositions'],
      ['target', 'Mixed quantitative warm-up', 'Solve 12 core percentage and ratio items'],
      ['check', 'Short passage main-idea drill', 'Practice summarizing arguments quickly']
    ],
    roadmap: [
      ['Mon', 'Core grammar rules', 'Sentence correction fundamentals'],
      ['Tue', 'Arithmetic foundations', 'Fractions, ratios, and percentages'],
      ['Wed', 'Logical sequences', 'Pattern and deduction exercises'],
      ['Thu', 'Reading comprehension', 'Inference and vocabulary in context'],
      ['Fri', 'Mixed timed drill', '25-minute balanced practice'],
      ['Sat', 'University-style mock', 'Explore sample exam interface'],
      ['Sun', 'Goal reflection', 'Compare shortlisted degree tracks']
    ]
  }
};

const durationPresets = {
  '30 minutes': { total: 30, splits: [10, 10, 10], flex: [1, 1, 1] },
  '1 hour': { total: 45, splits: [15, 20, 10], flex: [15, 20, 10] },
  '2 hours': { total: 90, splits: [30, 35, 25], flex: [30, 35, 25] },
  '3+ hours': { total: 120, splits: [40, 45, 35], flex: [40, 45, 35] }
};

const mockQuestions = [
  {
    subject: 'Mathematics',
    prompt: 'If 3x + 7 = 22, what is the value of x?',
    options: ['3', '5', '7', '9'],
    sampleNote: 'Sample topic: Linear equations — isolate x by subtracting 7 and dividing by 3.'
  },
  {
    subject: 'English',
    prompt: 'Choose the grammatically correct sentence.',
    options: [
      'She go to school.',
      'She goes to school.',
      'She going to school.',
      'She gone to school.'
    ],
    sampleNote: 'Sample topic: Subject-verb agreement with third-person singular subjects.'
  },
  {
    subject: 'Reasoning',
    prompt: 'What comes next in the sequence: 2, 4, 8, 16, …?',
    options: ['18', '24', '30', '32'],
    sampleNote: 'Sample topic: Geometric progression where each term doubles.'
  },
  {
    subject: 'Physics',
    prompt: 'Which SI unit is used to measure force?',
    options: ['Joule', 'Watt', 'Newton', 'Pascal'],
    sampleNote: 'Sample topic: Base and derived SI mechanical units.'
  },
  {
    subject: 'Business Math',
    prompt: 'A book priced at ৳400 is discounted by 15%. What is the sample sale price?',
    options: ['৳320', '৳340', '৳350', '৳360'],
    sampleNote: 'Sample topic: Percentage discount calculation (15% of 400 = 60).'
  },
  {
    subject: 'Analytical Logic',
    prompt: 'If all engineering applicants take Math, and Rafi is an engineering applicant, what follows?',
    options: [
      'Rafi takes Math.',
      'Rafi only takes Physics.',
      'All Math students are engineers.',
      'Rafi studies BBA.'
    ],
    sampleNote: 'Sample topic: Direct deductive syllogism.'
  }
];

const communityPosts = [
  {
    uni: 'BRACU',
    title: 'How should I structure my preparation for a CSE admission test?',
    body: 'I am comparing private universities in Dhaka and want to organize my mathematics, English, and physics revision cleanly.',
    author: 'Tariq A. (Fictional)',
    time: '2h ago · fictional',
    upvotes: 24,
    replies: [
      {
        author: 'Nadia S. · Sample senior',
        time: '1h ago · fictional',
        text: 'Start by checking the official admission circular for your target intake. Build a topic checklist from overlapping math and English areas, then practice with timed drills.'
      }
    ]
  },
  {
    uni: 'NSU',
    title: 'How should I compare total costs and merit waivers before applying?',
    body: 'My family wants to estimate semester costs across two universities before the application window opens.',
    author: 'Nadia R. (Fictional)',
    time: '5h ago · fictional',
    upvotes: 18,
    replies: [
      {
        author: 'Farhan M. · Sample senior',
        time: '3h ago · fictional',
        text: 'Always verify per-credit tuition, lab/activity fees, and GPA renewal conditions directly on each university’s official website before finalizing.'
      }
    ]
  },
  {
    uni: 'IUB',
    title: 'What should A-Level candidates check before submitting forms?',
    body: 'I completed 3 O-Levels last year and 2 A-Levels this session and want to confirm equivalency rules.',
    author: 'Farhan K. (Fictional)',
    time: 'Yesterday · fictional',
    upvotes: 12,
    replies: [
      {
        author: 'Samira T. · Sample senior',
        time: '20h ago · fictional',
        text: 'Review the official O/A-Level minimum grade rules for your specific degree program and contact the admissions office early if any subject prerequisite is unclear.'
      }
    ]
  },
  {
    uni: 'UIU',
    title: 'How can I prepare for two different university tests without duplicating effort?',
    body: 'I am targeting both CSE and EEE intakes and have about 1–2 hours daily after college.',
    author: 'Samira T. (Fictional)',
    time: '2d ago · fictional',
    upvotes: 9,
    replies: [
      {
        author: 'Tariq A. · Sample senior',
        time: '1d ago · fictional',
        text: 'Group shared core topics (algebra, grammar, reading) into weekdays and reserve weekend sessions for university-specific question formats.'
      }
    ]
  }
];

const tutorsList = [
  {
    initials: 'RI',
    name: 'Rafiul Islam (Sample)',
    uni: 'BRACU',
    subject: 'Mathematics',
    dept: 'CSE',
    rate: 400,
    mode: 'Online',
    duration: '60 min',
    curriculum: 'HSC & A-Level',
    bio: 'Illustrative admission mentor profile focused on algebra, calculus basics, and timed MCQ pacing.'
  },
  {
    initials: 'TA',
    name: 'Tasnim Akter (Sample)',
    uni: 'NSU',
    subject: 'English',
    dept: 'BBA',
    rate: 350,
    mode: 'Online',
    duration: '60 min',
    curriculum: 'HSC & A-Level',
    bio: 'Illustrative mentor profile covering reading comprehension, grammar accuracy, and short essay structure.'
  },
  {
    initials: 'ZC',
    name: 'Zahin Chowdhury (Sample)',
    uni: 'IUB',
    subject: 'Physics',
    dept: 'CSE',
    rate: 500,
    mode: 'Online',
    duration: '75 min',
    curriculum: 'A-Level Track',
    bio: 'Illustrative mentor profile emphasizing mechanics, electricity, and conceptual multiple-choice strategies.'
  },
  {
    initials: 'MR',
    name: 'Mahira Rahman (Sample)',
    uni: 'AIUB',
    subject: 'Mathematics',
    dept: 'EEE',
    rate: 450,
    mode: 'In-person',
    duration: '60 min',
    curriculum: 'HSC Track',
    bio: 'Illustrative mentor profile supporting trigonometry, vectors, and engineering math foundations.'
  },
  {
    initials: 'NU',
    name: 'Nafis Uddin (Sample)',
    uni: 'UIU',
    subject: 'Reasoning',
    dept: 'CSE',
    rate: 350,
    mode: 'Online',
    duration: '45 min',
    curriculum: 'HSC & A-Level',
    bio: 'Illustrative mentor profile for quantitative puzzles, data sufficiency, and analytical logic.'
  },
  {
    initials: 'SK',
    name: 'Sadia Karim (Sample)',
    uni: 'EWU',
    subject: 'English',
    dept: 'BBA',
    rate: 300,
    mode: 'In-person',
    duration: '60 min',
    curriculum: 'HSC Track',
    bio: 'Illustrative mentor profile helping HSC candidates build confidence in verbal aptitude and writing.'
  }
];

/* --------------------------------------------------------------------------
   In-Memory Prototype State (Never Persisted)
   -------------------------------------------------------------------------- */

const comparison = new Set();
const votes = new Set();
const completedTasks = new Set();
const requestedTutors = new Set();
const onboardingTouched = new Set();

let target = 0;
let onStep = 0;
let heroQuery = '';
let questionIndex = 0;
let answers = {};
let showResults = false;
let focusBefore = null;
let toastTimer = null;

const profile = {
  edu: 'HSC / Equivalent',
  uni: 'BRAC University',
  subject: 'CSE',
  duration: '1 hour'
};

const onboardingSteps = [
  {
    key: 'edu',
    shortLabel: 'Background',
    title: 'Tell us about your background.',
    sub: 'Choose your current qualification track.',
    choices: ['HSC / Equivalent', 'A-Level', 'Other qualification'],
    twoCol: false
  },
  {
    key: 'uni',
    shortLabel: 'University',
    title: 'Where do you hope to apply?',
    sub: 'Pick a target campus to preview in your workspace.',
    choices: [...universitiesList.map(u => u.name), 'Still deciding'],
    twoCol: true
  },
  {
    key: 'subject',
    shortLabel: 'Program',
    title: 'Which program interests you most?',
    sub: 'Your selection updates the sample study plan presets.',
    choices: ['CSE', 'BBA', 'EEE', 'Economics', 'Architecture', 'Pharmacy', 'Other / Undecided'],
    twoCol: true
  },
  {
    key: 'duration',
    shortLabel: 'Study time',
    title: 'How much time can you study daily?',
    sub: 'Adjust the sample daily session breakdown.',
    choices: ['30 minutes', '1 hour', '2 hours', '3+ hours'],
    twoCol: true
  }
];

/* --------------------------------------------------------------------------
   Screen Templates
   -------------------------------------------------------------------------- */

function home() {
  return `
    <section class="v2hero">
      <div class="wrap v2hero-grid">
        <div class="v2hero-copy">
          <div class="eyebrow"><span class="dot" aria-hidden="true"></span> HSC &amp; A-LEVEL ADMISSIONS · BANGLADESH</div>
          <h1>Find your university.<br><span>Prepare with clarity.</span></h1>
          <p>Explore private universities in Bangladesh, organize your admission test preparation, and connect with peer mentors—in one calm workspace.</p>

          <form id="hero-search" class="hero-search" role="search">
            <label>
              <span class="sr-only">Search university, program, or area</span>
              ${icon('search', 20)}
              <input id="hero-query" placeholder="Search BRACU, NSU, CSE, BBA, or Dhaka…">
            </label>
            <button class="btn" type="submit">Explore ${icon('arrow', 16)}</button>
          </form>

          <div class="popular">
            <span>Popular:</span>
            ${['CSE', 'BBA', 'BRACU', 'NSU', 'Dhaka'].map(v =>
              `<button type="button" data-action="quick-search" data-query="${v}">${v}</button>`
            ).join('')}
          </div>

          <div class="hero-actions">
            ${btnLink('Build my study journey', 'onboarding')}
            <a class="btn secondary" href="#preparation">Preview student workspace</a>
          </div>

          <div class="hero-note">
            ${icon('shield', 16)}
            <span>Built for HSC &amp; A-Level candidates · Static demo with no account required</span>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-orbit" aria-hidden="true"></div>
          <div class="hero-product">
            <div class="hero-product-top">
              <div class="brand-mini">${icon('logo', 18)} NextCampus</div>
              <span class="tag">SIMULATED PREVIEW</span>
            </div>
            <div class="hero-product-body">
              <div class="caption">SAMPLE WORKSPACE</div>
              <div class="hero-product-title">Stay steady every day.</div>
              <p>Sample daily plan for ${esc(profile.subject)} (${esc(profile.edu)})</p>

              <div class="hero-focus">
                <span>${icon('spark', 15)} SIMULATED AI STUDY PLAN</span>
                <div class="hero-focus-title">${esc(programPresets[profile.subject].focusTopic)}</div>
                <p>3 focused tasks · ${(durationPresets[profile.duration] || durationPresets['1 hour']).total} minutes</p>
                <div class="hero-progress" aria-hidden="true"><i></i></div>
              </div>

              <div class="hero-minis">
                <div><b>76%</b><small>Sample mock accuracy</small></div>
                <div><b>124</b><small>Sample questions</small></div>
              </div>

              <div class="hero-task">${icon('check', 17)}<span>${esc(programPresets[profile.subject].tasks[0][1])}</span><small>${(durationPresets[profile.duration] || durationPresets['1 hour']).splits[0]} min</small></div>
              <div class="hero-task">${icon('book', 17)}<span>${esc(programPresets[profile.subject].tasks[1][1])}</span><small>${(durationPresets[profile.duration] || durationPresets['1 hour']).splits[1]} min</small></div>
            </div>
            <div class="hero-product-foot">
              <span><strong>${universitiesList.length}</strong> sample campuses</span>
              <a href="#universities" style="color:var(--teal);font-weight:700">Browse directory ${icon('arrow', 14)}</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="sectionhead">
          <div>
            <div class="eyebrow">ONE CONNECTED JOURNEY</div>
            <h2>Four ways to move forward.</h2>
          </div>
          <p>Discover institutions, structure your daily revision, practice mock interfaces, and learn from seniors.</p>
        </div>

        <div class="grid4 features">
          ${[
            ['uni', 'Discover', 'Filter private universities by program and campus area, then verify details via official links.', 'universities', 'Explore universities'],
            ['book', 'Prepare', 'Preview tailored subject tracks, daily tasks, and mock examination interfaces.', 'preparation', 'Open preparation'],
            ['users', 'Connect', 'Browse university-specific Q&A discussions and sample senior guidance.', 'community', 'Visit community'],
            ['cap', 'Mentor', 'Filter sample admission tutors by subject, university, curriculum, and budget.', 'tutors', 'Find a tutor']
          ].map(([ic, title, desc, href, label], idx) => `
            <article class="panel feature v2feature">
              <div class="row between">
                <div class="iconbox">${icon(ic, 22)}</div>
                <span class="feature-num">0${idx + 1}</span>
              </div>
              <h3>${title}</h3>
              <p>${desc}</p>
              ${btnLink(label, href, 'ghost')}
            </article>
          `).join('')}
        </div>

        <div class="bd-tracks">
          <div class="panel track-card">
            <div class="iconbox">${icon('book', 20)}</div>
            <div>
              <h3>HSC &amp; Equivalent Track</h3>
              <p>Organize admission test math, physics, English, and analytical practice around post-HSC intake timelines.</p>
            </div>
          </div>
          <div class="panel track-card">
            <div class="iconbox">${icon('cap', 20)}</div>
            <div>
              <h3>O/A-Level Candidate Track</h3>
              <p>Keep track of official subject prerequisite checklists and equivalency reminders before submitting applications.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="journey">
      <div class="wrap">
        <div>
          <h2>From uncertainty to opportunity.</h2>
          <p>A clearer path from school exams to university admission in Bangladesh.</p>
        </div>
        <div class="steps">
          ${['Discover', 'Prepare', 'Connect', 'Apply'].map((step, i) => `
            <span><b>0${i + 1}</b>${step}</span>
            ${i < 3 ? icon('arrow', 18) : ''}
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section compact">
      <div class="wrap impact">
        <div class="sdg"><b>4</b>QUALITY<br>EDUCATION</div>
        <div>
          <div class="eyebrow">Our intended impact · SDG Target 4.3</div>
          <h2>Make higher education guidance more accessible.</h2>
          <p>Centralized official source links, structured self-prep previews, and remote mentorship can lower barriers for applicants across Bangladesh. Proposed benefits only, not measured outcomes.</p>
        </div>
      </div>
    </section>`;
}

function onboarding() {
  const step = onboardingSteps[onStep];
  const isTouched = onboardingTouched.has(step.key);
  const mobilePills = onboardingSteps
    .map((s, i) => `<span class="${i === onStep ? 'current' : i < onStep ? 'done' : ''}">${i + 1}. ${s.shortLabel}</span>`)
    .join('');

  return `
    <div class="wrap onboarding-wrap">
      <aside class="onboarding-aside">
        <div class="eyebrow">YOUR NEXT CHAPTER</div>
        <h2>Small steps. <br>Big possibilities.</h2>
        <p>Preview how NextCampus adapts your sample preparation dashboard.</p>
        <div class="onboarding-steps">
          ${onboardingSteps.map((s, i) => `
            <div class="onboarding-step ${i === onStep ? 'current' : i < onStep ? 'done' : ''}">
              <span>${i < onStep ? icon('check', 15) : i + 1}</span>
              ${s.shortLabel}
            </div>
          `).join('')}
        </div>
        <p class="onboarding-disclaimer">
          ${icon('shield', 17)}
          <span>Demo only. Preferences stay in memory for this session and are never saved or transmitted.</span>
        </p>
      </aside>

      <section class="onboarding-panel" aria-labelledby="on-title">
        <div class="row between">
          <span class="caption">STEP ${onStep + 1} OF ${onboardingSteps.length} · ${step.shortLabel.toUpperCase()}</span>
          <a href="#home" class="caption">Exit preview</a>
        </div>
        <div class="onboarding-mobile-steps" aria-label="Onboarding steps">${mobilePills}</div>
        <div class="on-progress" aria-hidden="true">
          ${onboardingSteps.map((_, i) => `<i class="${i <= onStep ? 'filled' : ''}"></i>`).join('')}
        </div>

        <h1 id="on-title">${step.title}</h1>
        <p>${step.sub}</p>

        <div class="on-default-note">
          ${icon('info', 14)}
          <span>${isTouched ? `Selected preference: ${esc(profile[step.key])}` : `Default sample pre-selected (${esc(profile[step.key])}) — pick any option to customize`}</span>
        </div>

        <div class="on-options ${step.twoCol ? 'two-col' : ''}" role="radiogroup" aria-labelledby="on-title">
          ${step.choices.map((choice, idx) => {
            const isOddLast = step.twoCol && step.choices.length % 2 === 1 && idx === step.choices.length - 1;
            const checked = profile[step.key] === choice;
            return `
              <label class="on-option ${isOddLast ? 'span-full' : ''}">
                <input type="radio" name="on-choice" value="${idx}" ${checked ? 'checked' : ''}>
                <span>${esc(choice)}</span>
                <span class="on-radio" aria-hidden="true"></span>
              </label>`;
          }).join('')}
        </div>

        <div class="row between on-actions">
          <button type="button" class="btn secondary" data-action="on-back" ${onStep === 0 ? 'disabled' : ''}>Back</button>
          <button type="button" class="btn" data-action="on-next">
            ${onStep === onboardingSteps.length - 1 ? 'Open sample dashboard' : 'Continue'} ${icon('arrow', 16)}
          </button>
        </div>
        <p class="caption">Preferences drive hardcoded presentation presets only; no AI engine is active.</p>
      </section>
    </div>`;
}

function workspaceSidebar(current) {
  return `
    <aside class="workspace-nav" aria-label="Workspace navigation">
      <div class="workspace-label">STUDENT WORKSPACE</div>
      <div class="workspace-profile">
        <div class="avatar" aria-hidden="true">S</div>
        <div>
          <b>Demo student</b>
          <small>${esc(profile.edu)} · ${esc(profile.subject)}</small>
        </div>
      </div>
      ${workspacePages.map(([id, ic, label]) => `
        <a href="#${id}" class="${current === id ? 'active' : ''}" ${current === id ? 'aria-current="page"' : ''}>
          ${icon(ic, 18)} ${label}
        </a>
      `).join('')}
      <a class="workspace-exit" href="#universities">${icon('uni', 17)} Explore universities</a>
      <a href="#home">${icon('arrow', 17)} Public home</a>
    </aside>`;
}

function workspaceMobileBar(current) {
  return `
    <nav class="workspace-mobile-bar" aria-label="Workspace navigation">
      <span class="tag">${esc(profile.subject)} · ${esc(profile.edu)}</span>
      ${workspacePages.map(([id, , label]) => `
        <a href="#${id}" class="${current === id ? 'active' : ''}" ${current === id ? 'aria-current="page"' : ''}>${label}</a>
      `).join('')}
    </nav>`;
}

function renderTodayTasksHtml() {
  const preset = programPresets[profile.subject] || programPresets['Other / Undecided'];
  const dur = durationPresets[profile.duration] || durationPresets['1 hour'];
  const doneCount = preset.tasks.filter((_, idx) => completedTasks.has(`${profile.subject}:${idx}`)).length;
  const pct = Math.round((doneCount / preset.tasks.length) * 100);

  return `
    <div class="row between">
      <div>
        <div class="eyebrow">TODAY'S PRIORITIES</div>
        <h3>Today's study plan</h3>
      </div>
      <span class="tag">${doneCount} of ${preset.tasks.length} done (demo)</span>
    </div>
    <div class="today-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Sample daily tasks completed">
      <span style="width:${pct}%"></span>
    </div>
    ${preset.tasks.map(([ic, title, desc], idx) => {
      const key = `${profile.subject}:${idx}`;
      const isDone = completedTasks.has(key);
      return `
        <div class="today-task ${isDone ? 'done' : ''}">
          <button
            type="button"
            class="task-check"
            role="checkbox"
            aria-checked="${isDone}"
            aria-label="Mark ${esc(title)} as ${isDone ? 'incomplete' : 'complete'}"
            data-action="toggle-task"
            data-id="${idx}"
          >${isDone ? icon('check', 14) : ''}</button>
          <div class="iconbox">${icon(ic, 18)}</div>
          <div>
            <b>${esc(title)}</b>
            <p>${esc(desc)}</p>
          </div>
          <span class="caption">${dur.splits[idx]} min</span>
        </div>`;
    }).join('')}
    <div class="row between" style="margin-top:12px">
      <a class="btn ghost" href="#mock-test">Open practice preview ${icon('arrow', 15)}</a>
      <span class="caption">Temporary in-session checkboxes</span>
    </div>`;
}

function preparation() {
  const uniName = profile.uni === 'Still deciding'
    ? 'Still exploring universities'
    : (universitiesList[target]?.name || profile.uni);
  const preset = programPresets[profile.subject] || programPresets['Other / Undecided'];
  const dur = durationPresets[profile.duration] || durationPresets['1 hour'];

  return `
    <div class="wrap prep-v2">
      <div class="prep-heading">
        <div>
          <div class="eyebrow">STUDENT WORKSPACE / PREPARATION</div>
          <h1>Ready to make progress?</h1>
          <p>${esc(uniName)} · ${esc(profile.subject)} preset · ${esc(profile.edu)}</p>
        </div>
        <a class="btn secondary" href="#onboarding">Edit demo preferences</a>
      </div>

      ${notice('Prewritten demonstration preset driven by your selected program and study time. No real AI, scoring engine, or persistent storage is implemented.')}

      <section class="focus-card">
        <div class="focus-main">
          <span class="focus-kicker">${icon('spark', 16)} SIMULATED AI STUDY PLAN · ${esc(profile.subject).toUpperCase()} PRESET</span>
          <h2>Focus today: ${esc(preset.focusTopic)}</h2>
          <p>${esc(preset.focusDesc)}</p>
          <div class="hero-actions">
            <a class="btn mint" href="#mock-test">Start practice preview ${icon('arrow', 15)}</a>
            <button type="button" class="btn focus-outline" data-action="roadmap">View 7-day ${esc(profile.subject)} plan</button>
          </div>
        </div>

        <div class="focus-summary">
          <span>SAMPLE STUDY SESSION</span>
          <b>${dur.total}<span> min</span></b>
          <div class="focus-segments" aria-hidden="true">
            <i style="flex:${dur.flex[0]}"></i>
            <i style="flex:${dur.flex[1]}"></i>
            <i style="flex:${dur.flex[2]}"></i>
          </div>
          <p>3 preset tasks (${dur.splits.join(' / ')} min)</p>
          <small>Selected daily availability: ${esc(profile.duration)}</small>
        </div>
      </section>

      <div class="grid4 stats v2stats">
        ${[
          ['target', 'Sample accuracy', '76%', 'Predefined example'],
          ['book', 'Questions practiced', '124', 'Illustrative count'],
          ['chart', 'Sample mocks', '5', 'Illustrative count'],
          ['calendar', 'Demo streak', '7 days', 'Illustrative']
        ].map(([ic, label, val, note]) => `
          <div class="panel stat">
            <div class="row between"><span>${label}</span>${icon(ic, 18)}</div>
            <b>${val}</b>
            <small>${note}</small>
          </div>
        `).join('')}
      </div>

      <div class="dashboard v2dash">
        <section id="today-panel" class="panel today-panel">
          ${renderTodayTasksHtml()}
        </section>

        <section class="panel">
          <div class="row between">
            <h3>Subject readiness (${esc(profile.subject)} preset)</h3>
            <span class="tag neutral">Sample bars</span>
          </div>
          <p class="caption">Illustrative topic confidence bars (amber indicates priority focus)</p>
          ${preset.subjects.map(([name, val]) => `
            <div class="chart-row">
              <span>${esc(name)}</span>
              <div class="track" role="img" aria-label="${esc(name)} ${val} percent sample readiness">
                <span class="${val < 65 ? 'weak' : ''}" style="width:${val}%"></span>
              </div>
              <b>${val}%</b>
            </div>
          `).join('')}
          <hr class="divider">
          <p class="caption">${esc(preset.focusAreas)}</p>
        </section>

        <section class="panel trend-panel">
          <div class="row between">
            <h3>Preparation progress</h3>
            <span class="tag neutral">5 sample mocks</span>
          </div>
          <p class="caption">Illustrative accuracy trend (42% to 76%), not live graded results</p>
          <svg viewBox="0 0 430 180" role="img" aria-label="Sample accuracy rises from 42 percent in Mock 1 to 76 percent in Mock 5" class="trend-svg">
            <defs>
              <linearGradient id="trendfill" x1="0" y1="0" x2="0" y2="1">
                <stop stop-color="#0d917e" stop-opacity=".2"/>
                <stop offset="1" stop-color="#0d917e" stop-opacity="0"/>
              </linearGradient>
            </defs>
            ${[
              [26, '100%'],
              [56, '75%'],
              [86, '50%'],
              [116, '25%'],
              [146, '0%']
            ].map(([y, lbl]) => `
              <text x="6" y="${y + 4}" font-size="10" fill="#516475">${lbl}</text>
              <path d="M40 ${y}H412" stroke="#e0e8e5" stroke-dasharray="4 4"/>
            `).join('')}
            <path d="M62 96 L146 79 L230 82 L314 64 L398 55 L398 146 L62 146 Z" fill="url(#trendfill)"/>
            <path d="M62 96 L146 79 L230 82 L314 64 L398 55" fill="none" stroke="#087e72" stroke-width="3" stroke-linejoin="round"/>
            ${[
              [62, 96, 42],
              [146, 79, 56],
              [230, 82, 53],
              [314, 64, 68],
              [398, 55, 76]
            ].map(([x, y, val], idx) => `
              <circle cx="${x}" cy="${y}" r="4.5" fill="#fff" stroke="#087e72" stroke-width="2.5"/>
              <text x="${x}" y="${y - 11}" font-size="11" font-weight="650" text-anchor="middle" fill="#087e72">${val}%</text>
              <text x="${x}" y="168" font-size="10" text-anchor="middle" fill="#516475">Mock ${idx + 1}</text>
            `).join('')}
          </svg>
        </section>

        <section class="panel">
          <div class="eyebrow">PREPARATION TOOLS</div>
          <h3>Keep moving forward</h3>
          <div class="stack" style="margin-top:14px">
            <button type="button" class="btn secondary" data-action="diagnostic">Diagnostic assessment preview ${icon('arrow', 15)}</button>
            ${btnLink('Practice & mock exam interface', 'mock-test', 'secondary')}
            ${btnLink('Find a mentor for weak topics', 'tutors', 'secondary')}
          </div>
        </section>
      </div>
      <div style="height:36px"></div>
    </div>`;
}

function universities() {
  return `
    <div class="wrap">
      ${pageHead(
        'University discovery',
        'Find your future campus',
        'Explore private universities in Bangladesh, filter by program or area, and verify current circulars via official portals.'
      )}
      ${notice('Institution names, campus areas, and official links are real starting points. Current admission deadlines, eligibility rules, tuition, and scholarships must be confirmed on each university’s official website.')}

      <div class="filters">
        <label class="search">
          <span class="sr-only">Search universities</span>
          ${icon('search')}
          <input id="uni-search" placeholder="Search name, code, program (CSE/BBA), or area..." aria-label="Search universities by name, code, program, or area">
        </label>
        <select id="uni-location" aria-label="Filter by region">
          <option value="">All regions</option>
          <option value="Dhaka">Dhaka</option>
          <option value="Savar">Savar</option>
        </select>
        <select id="uni-program" aria-label="Filter by example program">
          <option value="">All programs</option>
          ${['CSE', 'BBA', 'EEE', 'Architecture', 'Economics', 'Pharmacy'].map(p => `<option>${p}</option>`).join('')}
        </select>
        <button type="button" class="btn secondary" id="uni-reset">Reset filters</button>
      </div>

      <div id="comparebar" aria-live="polite"></div>

      <div class="row between" style="margin-bottom:12px">
        <p class="caption" id="uni-count"></p>
        <button type="button" class="btn secondary small" data-action="fictional-compare">View fictional numeric comparison demo</button>
      </div>

      <div id="uni-grid" class="grid3"></div>
      <div style="height:45px"></div>
    </div>`;
}

function renderUnis() {
  const q = document.getElementById('uni-search').value.trim().toLowerCase();
  const loc = document.getElementById('uni-location').value;
  const prog = document.getElementById('uni-program').value;

  const data = universitiesList
    .map((u, idx) => ({ u, idx }))
    .filter(({ u }) => {
      const haystack = `${u.code} ${u.name} ${u.area} ${u.programs.join(' ')} ${u.keywords.join(' ')}`.toLowerCase();
      return (!q || haystack.includes(q)) && (!loc || u.region === loc) && (!prog || u.programs.includes(prog));
    });

  document.getElementById('uni-count').textContent = `${data.length} ${data.length === 1 ? 'university' : 'universities'} shown`;

  document.getElementById('uni-grid').innerHTML = data.length
    ? data.map(({ u, idx }) => `
      <article class="panel uni-card">
        <div class="uni-head">
          <div class="monogram" aria-hidden="true">${esc(u.code)}</div>
          <div>
            <h3>${esc(u.name)}</h3>
            <p>${icon('pin', 13)} ${esc(u.area)}</p>
          </div>
        </div>

        <div class="tags">
          ${u.programs.map(p => `<span class="tag neutral">${esc(p)}</span>`).join('')}
        </div>

        <div class="uni-meta">
          <span>Deadlines, fees &amp; eligibility</span>
          <a href="${u.url}" target="_blank" rel="noopener noreferrer">Official site ↗</a>
        </div>

        <div class="uni-actions">
          <button type="button" class="btn secondary small" data-action="compare" data-id="${idx}" aria-pressed="${comparison.has(idx)}">
            ${comparison.has(idx) ? '✓ Selected' : '+ Compare'}
          </button>
          <button type="button" class="btn small" data-action="uni-detail" data-id="${idx}">
            View details ${icon('arrow', 14)}
          </button>
        </div>
      </article>
    `).join('')
    : '<div class="empty">No matching universities. Try searching by name (BRACU, NSU), program (CSE, BBA), or region (Dhaka, Savar).</div>';

  document.getElementById('comparebar').innerHTML = comparison.size
    ? `
      <div class="comparebar">
        <div>
          <b>${comparison.size} / 3 selected for comparison</b>
          <p>${[...comparison].map(i => esc(universitiesList[i].code)).join(' · ')}</p>
        </div>
        <div class="actions">
          <button type="button" class="btn mint small" data-action="compare-open" ${comparison.size < 2 ? 'disabled' : ''}>Compare selected</button>
          <button type="button" class="btn small" data-action="compare-clear">Clear</button>
        </div>
      </div>`
    : '';
}

function uniDetail(i) {
  const u = universitiesList[i];
  openModal(
    esc(u.name),
    `
      ${notice('Catalogue summary only. This prototype does not store live circulars or fees—verify official details before applying.')}
      <dl>
        <dt>Campus area</dt><dd>${esc(u.area)}</dd>
        <dt>Example programs</dt><dd>${esc(u.programs.join(', '))}</dd>
        <dt>Applicant tracks</dt><dd>HSC / Equivalent &amp; O/A-Level candidates</dd>
        <dt>Official source</dt><dd><a href="${u.url}" target="_blank" rel="noopener noreferrer" style="color:var(--teal);font-weight:650;text-decoration:underline">${esc(u.url)} ↗</a></dd>
      </dl>
      <hr class="divider">
      <h3>What to verify on the official website</h3>
      <ul class="checklist">
        <li>Current intake application deadline and admission test schedule</li>
        <li>Minimum HSC/SSC GPA or O/A-Level grade requirements for your program</li>
        <li>Per-credit tuition, semester fees, and merit scholarship/waiver conditions</li>
        <li>Written, MCQ, or interview format for your chosen department</li>
      </ul>
      <div class="actions" style="margin-top:20px">
        <a class="btn" href="#preparation" data-action="target" data-id="${i}">Set as workspace target ${icon('arrow', 15)}</a>
        <a class="btn secondary" href="${u.url}" target="_blank" rel="noopener noreferrer">Open official website ↗</a>
      </div>`
  );
}

function mock() {
  if (showResults) {
    const answeredCount = Object.keys(answers).length;
    return `
      <div class="wrap">
        ${pageHead(
          'Mock examination · preview',
          'Sample results preview',
          'Predefined demonstration screen showing how post-exam feedback would look. Selected answers are not graded.'
        )}
        ${notice('No assessment or scoring engine is implemented. Metrics below are fixed sample placeholders; your selections are shown for interface preview only.')}

        <div class="grid3">
          <div class="panel stat"><span class="caption">Predefined sample score</span><b>4 / 6</b><small>Illustrative placeholder</small></div>
          <div class="panel stat"><span class="caption">Predefined sample accuracy</span><b>67%</b><small>Not calculated from answers</small></div>
          <div class="panel stat"><span class="caption">Questions selected in demo</span><b>${answeredCount} / ${mockQuestions.length}</b><small>In-memory session count</small></div>
        </div>

        <div class="panel" style="margin:18px 0">
          <div class="row between wrap-row">
            <div>
              <h3>Sample question review</h3>
              <p class="caption">Shows your in-session choice alongside static topic notes (not an answer key check).</p>
            </div>
            <button type="button" class="btn secondary" data-action="mock-restart">${icon('refresh', 15)} Restart sample exam</button>
          </div>
          <div class="review-list">
            ${mockQuestions.map((item, idx) => {
              const picked = answers[idx];
              const pickedText = picked !== undefined ? `${'ABCD'[picked]}. ${item.options[picked]}` : 'Not selected in this preview';
              return `
                <div class="review-item">
                  <div class="row between wrap-row">
                    <b>Q${idx + 1} · ${esc(item.subject)}</b>
                    <span class="tag neutral">Your selection: ${esc(pickedText)}</span>
                  </div>
                  <p>${esc(item.prompt)}</p>
                  <p class="caption" style="margin-top:6px">${esc(item.sampleNote)}</p>
                </div>`;
            }).join('')}
          </div>
          <div class="actions" style="margin-top:18px">
            ${btnLink('Return to preparation', 'preparation')}
            <button type="button" class="btn secondary" data-action="mock-restart">Try preview again</button>
          </div>
        </div>
      </div>`;
  }

  const q = mockQuestions[questionIndex];
  const answeredCount = Object.keys(answers).length;
  const isLast = questionIndex === mockQuestions.length - 1;

  return `
    <div class="wrap">
      ${pageHead(
        'Mock examination · preview',
        'Practice in an exam-like interface.',
        'Original sample questions for demonstrating the proposed admission test interface.'
      )}
      ${notice('UI demonstration only. The timer is a static display and submission opens a predefined results screen without grading.')}

      <div class="exam-layout">
        <section class="panel exam-panel" aria-live="polite">
          <div class="row between">
            <span class="tag">${esc(q.subject)}</span>
            <span class="caption">Question ${questionIndex + 1} of ${mockQuestions.length}</span>
          </div>
          <h2 class="question">${esc(q.prompt)}</h2>
          <div role="group" aria-label="Answer options for question ${questionIndex + 1}">
            ${q.options.map((opt, idx) => {
              const selected = answers[questionIndex] === idx;
              return `
                <button type="button" class="option ${selected ? 'selected' : ''}" data-action="answer" data-id="${idx}" aria-pressed="${selected}">
                  <span class="letter">${'ABCD'[idx]}</span>
                  <span>${esc(opt)}</span>
                </button>`;
            }).join('')}
          </div>
          <hr class="divider">
          <div class="row between">
            <button type="button" class="btn secondary" data-action="prev-q" ${questionIndex === 0 ? 'disabled' : ''}>Previous</button>
            ${isLast
              ? `<button type="button" class="btn" data-action="submit-mock">Review &amp; preview results ${icon('arrow', 15)}</button>`
              : `<button type="button" class="btn" data-action="next-q">Next question ${icon('arrow', 15)}</button>`}
          </div>
        </section>

        <aside class="panel">
          <span class="label">Sample time remaining</span>
          <div class="exam-timer" aria-label="Sample static timer 12 minutes 45 seconds">${icon('clock', 24)} 12:45</div>
          <h3>Question navigator</h3>
          <div class="questionnav">
            ${mockQuestions.map((_, idx) => {
              const isCur = idx === questionIndex;
              const isAns = answers[idx] !== undefined;
              const status = isCur && isAns ? 'current, answered' : isCur ? 'current' : isAns ? 'answered' : 'unanswered';
              return `
                <button
                  type="button"
                  class="${isCur ? 'current' : ''} ${isAns ? 'answered' : ''}"
                  data-action="jump-q"
                  data-id="${idx}"
                  aria-label="Question ${idx + 1}, ${status}"
                  ${isCur ? 'aria-current="step"' : ''}
                >${idx + 1}</button>`;
            }).join('')}
          </div>
          <p class="caption">${answeredCount} of ${mockQuestions.length} selected · session only</p>
          <div class="stack" style="margin-top:16px">
            <button type="button" class="btn" data-action="submit-mock">Preview submission</button>
            <button type="button" class="btn secondary small" data-action="mock-restart">${icon('refresh', 14)} Restart demo</button>
          </div>
        </aside>
      </div>
      <div style="height:45px"></div>
    </div>`;
}

function community() {
  return `
    <div class="wrap">
      ${pageHead(
        'Student community',
        'Get guidance from people who have been there.',
        'A preview of university-specific Q&A discussions and peer mentorship.',
        '<button type="button" class="btn" data-action="ask">+ Ask a question</button>'
      )}
      ${notice('All posts, timestamps, senior profiles, and badges are fictional UI examples. Temporary questions or replies stay in memory for this session only.')}

      <div class="filters">
        <label class="search">
          <span class="sr-only">Search discussions</span>
          ${icon('search')}
          <input id="post-search" placeholder="Search discussions..." aria-label="Search discussions">
        </label>
        <select id="post-filter" aria-label="Filter by university">
          <option value="">All universities</option>
          ${universitiesList.map(u => `<option value="${esc(u.code)}">${esc(u.code)}</option>`).join('')}
        </select>
      </div>

      <div class="forum-layout">
        <div id="posts" class="stack"></div>
        <aside class="stack" style="align-content:start">
          <div class="panel">
            <h3>Sample seniors</h3>
            <p class="caption" style="margin-top:6px">Fictional mentor verification preview.</p>
            ${[
              ['TA', 'Tariq Ahmed (Fictional)', 'BRACU · CSE Senior'],
              ['NR', 'Nadia Rahman (Fictional)', 'NSU · BBA Senior'],
              ['FK', 'Farhan Karim (Fictional)', 'IUB · CSE Senior']
            ].map(([init, name, sub]) => `
              <div class="mentor">
                <div class="avatar" aria-hidden="true">${init}</div>
                <div>
                  <b>${esc(name)}</b>
                  <p>${esc(sub)}</p>
                  <span class="tag" style="font-size:10px;margin-top:4px">${icon('shield', 11)} Demo badge</span>
                </div>
              </div>
            `).join('')}
            ${btnLink('Explore tutor profiles', 'tutors', 'ghost')}
          </div>
          <div class="panel subtle">
            <h3>Community principles</h3>
            <p style="font-size:13px;margin-top:8px">Respectful peer discussion, links to official university circulars, and verified student mentors are planned for the production release.</p>
          </div>
        </aside>
      </div>
      <div style="height:45px"></div>
    </div>`;
}

function renderPosts() {
  const q = document.getElementById('post-search').value.trim().toLowerCase();
  const f = document.getElementById('post-filter').value;
  const data = communityPosts
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => {
      const hay = `${p.uni} ${p.title} ${p.body} ${p.author}`.toLowerCase();
      return (!f || p.uni === f) && (!q || hay.includes(q));
    });

  document.getElementById('posts').innerHTML = data.length
    ? data.map(({ p, idx }) => `
      <article class="panel post">
        <div class="vote">
          <button
            type="button"
            data-action="vote"
            data-id="${idx}"
            class="${votes.has(idx) ? 'on' : ''}"
            aria-label="Upvote discussion: ${esc(p.title)}"
            aria-pressed="${votes.has(idx)}"
          >${icon('up', 19)}</button>
          <b>${p.upvotes + (votes.has(idx) ? 1 : 0)}</b>
        </div>
        <div class="post-body">
          <div class="row wrap-row">
            <span class="tag">${esc(p.uni)}</span>
            <span class="caption">${esc(p.time)}</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.body)}</p>
          <div class="meta">
            <span>${esc(p.author)}</span>
            <span>·</span>
            <span>${p.replies.length} ${p.replies.length === 1 ? 'reply' : 'replies'}</span>
            <button type="button" class="btn ghost small" data-action="post-open" data-id="${idx}">
              ${icon('message', 15)} View &amp; preview reply
            </button>
          </div>
        </div>
      </article>
    `).join('')
    : '<div class="empty">No matching discussions found.</div>';
}

function tutorPage() {
  return `
    <div class="wrap">
      ${pageHead(
        'Tutor marketplace',
        'Find the right support for your goals.',
        'Browse illustrative tutor profiles filtered by university, subject, curriculum track, and budget.'
      )}
      ${notice('Fictional tutors, rates, and affiliations. No actual tutors are advertised, verified, booked, or paid.')}

      <div class="filters">
        <label class="search">
          <span class="sr-only">Search mentors</span>
          ${icon('search')}
          <input id="tutor-search" placeholder="Search mentor name, subject, or curriculum..." aria-label="Search mentors">
        </label>
        <select id="tutor-uni" aria-label="Filter by university">
          <option value="">All universities</option>
          ${universitiesList.map(u => `<option value="${esc(u.code)}">${esc(u.code)}</option>`).join('')}
        </select>
        <select id="tutor-subject" aria-label="Filter by subject">
          <option value="">All subjects</option>
          ${['Mathematics', 'English', 'Physics', 'Reasoning'].map(s => `<option>${s}</option>`).join('')}
        </select>
        <select id="tutor-price" aria-label="Filter by budget">
          <option value="">Any budget</option>
          <option value="350">Up to ৳350</option>
          <option value="450">Up to ৳450</option>
          <option value="500">Up to ৳500</option>
        </select>
        <select id="tutor-mode" aria-label="Filter by session mode">
          <option value="">Any format</option>
          <option>Online</option>
          <option>In-person</option>
        </select>
      </div>

      <div id="tutor-grid" class="grid3"></div>
      <div style="height:45px"></div>
    </div>`;
}

function renderTutors() {
  const getVal = id => document.getElementById(id).value;
  const q = getVal('tutor-search').trim().toLowerCase();
  const u = getVal('tutor-uni');
  const s = getVal('tutor-subject');
  const b = getVal('tutor-price');
  const m = getVal('tutor-mode');

  const data = tutorsList
    .map((t, idx) => ({ t, idx }))
    .filter(({ t }) => {
      const hay = `${t.name} ${t.uni} ${t.subject} ${t.dept} ${t.curriculum} ${t.mode}`.toLowerCase();
      return (!u || t.uni === u) &&
        (!s || t.subject === s) &&
        (!b || t.rate <= Number(b)) &&
        (!m || t.mode === m) &&
        (!q || hay.includes(q));
    });

  document.getElementById('tutor-grid').innerHTML = data.length
    ? data.map(({ t, idx }) => {
      const isRequested = requestedTutors.has(idx);
      return `
        <article class="panel tutor-card">
          <div class="row">
            <div class="avatar" aria-hidden="true">${esc(t.initials)}</div>
            <div>
              <h3>${esc(t.name)}</h3>
              <p class="caption">${esc(t.uni)} · ${esc(t.dept)} · ${esc(t.curriculum)}</p>
              <span class="tag" style="margin-top:4px">${icon('shield', 12)} Demo badge</span>
            </div>
          </div>
          <div class="tags">
            <span class="tag neutral">${esc(t.subject)}</span>
            <span class="tag neutral">${esc(t.mode)}</span>
            <span class="tag neutral">${esc(t.duration)}</span>
          </div>
          <p style="font-size:13px">${esc(t.bio)}</p>
          <hr class="divider" style="margin:0">
          <div class="row between">
            <span class="caption">Sample rate (${esc(t.duration)})</span>
            <span class="rate">৳${t.rate} <small>/ session</small></span>
          </div>
          <div class="uni-actions">
            <button type="button" class="btn secondary small" data-action="tutor-profile" data-id="${idx}">View profile</button>
            <button type="button" class="btn small" data-action="booking" data-id="${idx}">
              ${isRequested ? '✓ Requested (preview)' : 'Request session'}
            </button>
          </div>
        </article>`;
    }).join('')
    : '<div class="empty">No sample mentors match these filters.</div>';
}

/* --------------------------------------------------------------------------
   Modals & Toast Notifications
   -------------------------------------------------------------------------- */

function openModal(title, body, large = false) {
  focusBefore = document.activeElement;
  document.getElementById('modal-root').innerHTML = `
    <div class="modal-backdrop">
      <section class="modal ${large ? 'large' : ''}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="row between">
          <h2 id="modal-title">${title}</h2>
          <button type="button" class="close" data-action="close" aria-label="Close dialog">${icon('close')}</button>
        </div>
        ${body}
      </section>
    </div>`;
  document.body.classList.add('modal-open');
  document.querySelector('.modal .close')?.focus();
}

function closeModal() {
  const root = document.getElementById('modal-root');
  if (!root.innerHTML) return;
  root.innerHTML = '';
  document.body.classList.remove('modal-open');
  if (focusBefore?.isConnected) {
    focusBefore.focus();
  }
  focusBefore = null;
}

function toast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3400);
}

function openFictionalCompareModal() {
  openModal(
    'Fictional comparison demonstration',
    `
      ${notice('These numbers belong to fictional example institutions only, showing how comparative data appears without fabricating real university fees or deadlines.')}
      <div class="tablewrap">
        <table class="comparison">
          <thead>
            <tr>
              <th>Comparison field</th>
              ${fictionalComparisonDemo.headers.map(h => `<th>${esc(h)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${fictionalComparisonDemo.rows.map(([field, a, b]) => `
              <tr>
                <td><strong>${esc(field)}</strong></td>
                <td>${esc(a)}</td>
                <td>${esc(b)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>`,
    true
  );
}

function openPostModal(idx) {
  const p = communityPosts[idx];
  const repliesHtml = p.replies.map(r => `
    <div class="reply-card">
      <div class="row between wrap-row">
        <b>${esc(r.author)}</b>
        <span class="caption">${esc(r.time)}</span>
      </div>
      <p>${esc(r.text)}</p>
    </div>
  `).join('');

  openModal(
    esc(p.title),
    `
      <p style="margin-top:12px">${esc(p.body)}</p>
      ${notice('Fictional thread. Replies you add stay in memory for this session only.')}
      <div class="stack" style="margin-top:14px">${repliesHtml}</div>
      <form id="reply-form" style="margin-top:16px">
        <label class="field">
          <span>Add a temporary reply preview</span>
          <textarea id="reply-input" placeholder="Write a helpful sample reply (not saved or transmitted)..."></textarea>
        </label>
        <div id="reply-error" class="form-error hidden" role="alert"></div>
        <div class="actions" style="margin-top:12px">
          <button type="submit" class="btn">Add preview reply</button>
        </div>
      </form>`
  );

  document.getElementById('reply-form').onsubmit = ev => {
    ev.preventDefault();
    const val = document.getElementById('reply-input').value.trim();
    const err = document.getElementById('reply-error');
    if (!val) {
      err.textContent = 'Please enter a short sample reply before submitting.';
      err.classList.remove('hidden');
      document.getElementById('reply-input').focus();
      return;
    }
    p.replies.push({
      author: 'You (Session preview)',
      time: 'Just now · session only',
      text: val
    });
    renderPosts();
    openPostModal(idx);
    toast('Temporary reply added for this session preview.');
  };
}

/* --------------------------------------------------------------------------
   Routing & Partial Rendering (Preserving Focus)
   -------------------------------------------------------------------------- */

function getCurrentRoute() {
  const hash = location.hash.slice(1) || 'home';
  if (hash === 'onboarding') return 'onboarding';
  return publicPages.some(p => p[0] === hash) ? hash : 'home';
}

function render(scroll = true, restoreFocusSelector = null) {
  const current = getCurrentRoute();
  closeModal();

  nav.innerHTML = [...publicPages, ['onboarding', 'Get started']]
    .map(([id, label]) => `
      <a href="#${id}" class="${current === id ? 'active' : ''}" ${current === id ? 'aria-current="page"' : ''}>
        ${label}
      </a>
    `).join('');

  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');

  const views = {
    home,
    universities,
    preparation,
    'mock-test': mock,
    community,
    tutors: tutorPage,
    onboarding
  };

  const content = views[current]();
  const isWorkspace = ['preparation', 'mock-test', 'community', 'tutors'].includes(current);

  app.innerHTML = isWorkspace
    ? `<div class="workspace-shell">${workspaceSidebar(current)}<div class="workspace-content">${workspaceMobileBar(current)}${content}</div></div>`
    : content;

  bindRouteEvents(current);

  const pageLabel = publicPages.find(p => p[0] === current)?.[1] || 'Get started';
  document.title = `NextCampus — ${pageLabel}`;

  if (restoreFocusSelector) {
    app.querySelector(restoreFocusSelector)?.focus({ preventScroll: true });
  } else if (scroll) {
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
}

function bindRouteEvents(current) {
  const heroForm = document.getElementById('hero-search');
  if (heroForm) {
    heroForm.onsubmit = e => {
      e.preventDefault();
      heroQuery = document.getElementById('hero-query').value.trim();
      location.hash = 'universities';
    };
  }

  if (current === 'onboarding') {
    document.querySelectorAll('[name="on-choice"]').forEach(radio => {
      radio.onchange = () => {
        const step = onboardingSteps[onStep];
        profile[step.key] = step.choices[Number(radio.value)];
        onboardingTouched.add(step.key);
        const note = document.querySelector('.on-default-note span');
        if (note) {
          note.textContent = `Selected preference: ${profile[step.key]}`;
        }
      };
    });
  }

  if (current === 'universities') {
    if (heroQuery) {
      const programs = ['CSE', 'BBA', 'EEE', 'Architecture', 'Economics', 'Pharmacy'];
      const regions = ['Dhaka', 'Savar'];
      const progMatch = programs.find(p => p.toLowerCase() === heroQuery.toLowerCase());
      const regMatch = regions.find(r => r.toLowerCase() === heroQuery.toLowerCase());
      if (progMatch) {
        document.getElementById('uni-program').value = progMatch;
      } else if (regMatch) {
        document.getElementById('uni-location').value = regMatch;
      } else {
        document.getElementById('uni-search').value = heroQuery;
      }
      heroQuery = '';
    }

    renderUnis();
    ['uni-search', 'uni-location', 'uni-program'].forEach(id => {
      document.getElementById(id).addEventListener(id.endsWith('search') ? 'input' : 'change', renderUnis);
    });
    document.getElementById('uni-reset').onclick = () => {
      ['uni-search', 'uni-location', 'uni-program'].forEach(id => {
        document.getElementById(id).value = '';
      });
      renderUnis();
      document.getElementById('uni-search').focus();
    };
  }

  if (current === 'community') {
    renderPosts();
    document.getElementById('post-search').oninput = renderPosts;
    document.getElementById('post-filter').onchange = renderPosts;
  }

  if (current === 'tutors') {
    renderTutors();
    ['tutor-search', 'tutor-uni', 'tutor-subject', 'tutor-price', 'tutor-mode'].forEach(id => {
      document.getElementById(id).addEventListener(id.endsWith('search') ? 'input' : 'change', renderTutors);
    });
  }
}

/* --------------------------------------------------------------------------
   Global Event Delegation
   -------------------------------------------------------------------------- */

menu.onclick = () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
};

window.addEventListener('hashchange', () => render(true));

document.addEventListener('keydown', e => {
  const modal = document.querySelector('.modal');
  if (!modal) return;
  if (e.key === 'Escape') {
    closeModal();
    return;
  }
  if (e.key === 'Tab') {
    const items = [...modal.querySelectorAll('button:not(:disabled), a[href], input, select, textarea')];
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-backdrop')) {
    closeModal();
    return;
  }

  const trigger = e.target.closest('[data-action]');
  if (!trigger) return;

  const id = Number(trigger.dataset.id);
  const action = trigger.dataset.action;

  switch (action) {
    case 'quick-search':
      heroQuery = trigger.dataset.query || '';
      location.hash = 'universities';
      break;

    case 'on-back':
      onStep = Math.max(0, onStep - 1);
      render(false, '#on-title');
      app.querySelector('.onboarding-panel h1')?.setAttribute('tabindex', '-1');
      app.querySelector('.onboarding-panel h1')?.focus({ preventScroll: true });
      break;

    case 'on-next':
      if (onStep < onboardingSteps.length - 1) {
        onStep++;
        render(false);
        const heading = app.querySelector('.onboarding-panel h1');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
      } else {
        const selectedIdx = universitiesList.findIndex(u => u.name === profile.uni);
        if (selectedIdx >= 0) target = selectedIdx;
        onStep = 0;
        location.hash = 'preparation';
      }
      break;

    case 'toggle-task': {
      const key = `${profile.subject}:${id}`;
      if (completedTasks.has(key)) completedTasks.delete(key);
      else completedTasks.add(key);
      const panel = document.getElementById('today-panel');
      if (panel) {
        panel.innerHTML = renderTodayTasksHtml();
        panel.querySelector(`[data-action="toggle-task"][data-id="${id}"]`)?.focus({ preventScroll: true });
      }
      break;
    }

    case 'close':
      closeModal();
      break;

    case 'uni-detail':
      uniDetail(id);
      break;

    case 'compare':
      if (comparison.has(id)) comparison.delete(id);
      else if (comparison.size < 3) comparison.add(id);
      else return toast('Select up to three universities to compare.');
      renderUnis();
      app.querySelector(`[data-action="compare"][data-id="${id}"]`)?.focus({ preventScroll: true });
      break;

    case 'compare-clear':
      comparison.clear();
      renderUnis();
      break;

    case 'compare-open': {
      const list = [...comparison].map(idx => universitiesList[idx]);
      openModal(
        'Compare selected universities',
        `
          ${notice('Compares verified catalogue basics only. Check each university’s official website for deadlines, eligibility, and tuition.')}
          <div class="tablewrap">
            <table class="comparison">
              <thead>
                <tr><th>Field</th>${list.map(u => `<th>${esc(u.code)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${[
                  ['Campus area', u => esc(u.area)],
                  ['Example programs', u => esc(u.programs.join(', '))],
                  ['Candidate tracks', () => 'HSC &amp; O/A-Level'],
                  ['Official website', u => `<a href="${u.url}" target="_blank" rel="noopener noreferrer" style="color:var(--teal);font-weight:650">Visit portal ↗</a>`]
                ].map(([label, fn]) => `
                  <tr><td><strong>${label}</strong></td>${list.map(u => `<td>${fn(u)}</td>`).join('')}</tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="demo-compare-box">
            <h3>Fictional numeric comparison demonstration</h3>
            <p class="caption">Separate fictional institutions illustrating how tuition, waiver, and GPA comparisons would look once verified data is added.</p>
            <div class="tablewrap" style="margin-top:10px">
              <table class="comparison">
                <thead>
                  <tr><th>Metric</th>${fictionalComparisonDemo.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${fictionalComparisonDemo.rows.map(([m, a, b]) => `<tr><td>${esc(m)}</td><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>`,
        true
      );
      break;
    }

    case 'fictional-compare':
      openFictionalCompareModal();
      break;

    case 'target':
      target = id;
      profile.uni = universitiesList[id].name;
      onboardingTouched.add('uni');
      closeModal();
      toast(`Workspace target set to ${universitiesList[id].code} (session preview).`);
      break;

    case 'roadmap': {
      const preset = programPresets[profile.subject] || programPresets['Other / Undecided'];
      openModal(
        `Seven-day ${esc(profile.subject)} roadmap`,
        `
          ${notice('Prewritten static example aligned to your selected program preset. Not generated by a live AI model.')}
          ${preset.roadmap.map(([day, topic, sub]) => `
            <div class="day">
              <span class="daynum">${esc(day)}</span>
              <div><b>${esc(topic)}</b><p>${esc(sub)}</p></div>
              <span class="tag neutral">Planned</span>
            </div>
          `).join('')}`
      );
      break;
    }

    case 'diagnostic':
      openModal(
        'Diagnostic assessment preview',
        `
          ${notice('No live diagnostic or scoring engine is active in this static prototype.')}
          <p>In a full build, an initial diagnostic would identify topic strengths before creating a study plan. You can try the mock examination interface preview right now.</p>
          <div style="margin-top:18px">${btnLink('Open sample exam', 'mock-test')}</div>`
      );
      break;

    case 'answer':
      answers[questionIndex] = id;
      render(false, `[data-action="answer"][data-id="${id}"]`);
      break;

    case 'prev-q':
      questionIndex = Math.max(0, questionIndex - 1);
      render(false, '[data-action="prev-q"]');
      break;

    case 'next-q':
      if (questionIndex < mockQuestions.length - 1) {
        questionIndex++;
        render(false, '[data-action="next-q"]');
      }
      break;

    case 'jump-q':
      questionIndex = id;
      render(false, `[data-action="jump-q"][data-id="${id}"]`);
      break;

    case 'submit-mock': {
      const answeredCount = Object.keys(answers).length;
      const unanswered = mockQuestions.length - answeredCount;
      openModal(
        'Preview mock submission',
        `
          ${notice('This opens a predefined sample results screen and does not grade or score your answers.')}
          <p>You have selected options for <strong>${answeredCount} of ${mockQuestions.length}</strong> sample questions${unanswered > 0 ? ` (${unanswered} left unselected)` : ''}.</p>
          <div class="actions" style="margin-top:18px">
            <button type="button" class="btn" data-action="show-results">Show sample results ${icon('arrow', 15)}</button>
            <button type="button" class="btn secondary" data-action="close">Continue practicing</button>
          </div>`
      );
      break;
    }

    case 'show-results':
      showResults = true;
      render(true);
      break;

    case 'mock-restart':
      showResults = false;
      questionIndex = 0;
      answers = {};
      render(true);
      toast('Mock exam demo reset.');
      break;

    case 'vote':
      if (votes.has(id)) votes.delete(id);
      else votes.add(id);
      renderPosts();
      app.querySelector(`[data-action="vote"][data-id="${id}"]`)?.focus({ preventScroll: true });
      break;

    case 'post-open':
      openPostModal(id);
      break;

    case 'ask':
      openModal(
        'Ask a sample question',
        `
          ${notice('Session preview only. Do not enter personal information; nothing is saved or sent.')}
          <form id="ask-form">
            <label class="field">
              <span>University</span>
              <select id="ask-uni">${universitiesList.map(u => `<option value="${esc(u.code)}">${esc(u.code)} — ${esc(u.name)}</option>`).join('')}</select>
            </label>
            <label class="field">
              <span>Question title</span>
              <input id="ask-title" placeholder="e.g., How should I plan HSC math revision?">
            </label>
            <label class="field">
              <span>Details (optional)</span>
              <textarea id="ask-body" placeholder="Add context for your sample question..."></textarea>
            </label>
            <div id="ask-error" class="form-error hidden" role="alert"></div>
            <div class="actions" style="margin-top:14px">
              <button type="submit" class="btn">Preview question in feed</button>
            </div>
          </form>`
      );
      document.getElementById('ask-form').onsubmit = ev => {
        ev.preventDefault();
        const title = document.getElementById('ask-title').value.trim();
        const body = document.getElementById('ask-body').value.trim();
        const uni = document.getElementById('ask-uni').value;
        const err = document.getElementById('ask-error');
        if (!title) {
          err.textContent = 'Please enter a sample question title.';
          err.classList.remove('hidden');
          document.getElementById('ask-title').focus();
          return;
        }
        communityPosts.unshift({
          uni,
          title,
          body: body || 'No additional details provided in this session preview.',
          author: 'You (Session preview)',
          time: 'Just now · session only',
          upvotes: 1,
          replies: [
            {
              author: 'Community guide (Sample)',
              time: 'Auto-preview',
              text: 'Sample placeholder: peers and verified seniors would reply here in the live platform.'
            }
          ]
        });
        closeModal();
        renderPosts();
        toast('Sample question added to this session view.');
      };
      break;

    case 'tutor-profile': {
      const t = tutorsList[id];
      openModal(
        esc(t.name),
        `
          ${notice('Fictional mentor profile and affiliation. No real verification or booking occurs.')}
          <div class="row">
            <div class="avatar" aria-hidden="true">${esc(t.initials)}</div>
            <div>
              <h3>${esc(t.uni)} · ${esc(t.dept)}</h3>
              <p>${esc(t.subject)} · ${esc(t.mode)} · ${esc(t.duration)} · ${esc(t.curriculum)}</p>
            </div>
          </div>
          <p style="margin:16px 0">${esc(t.bio)}</p>
          <b>৳${t.rate} / ${esc(t.duration)} sample session</b>
          <div style="margin-top:18px">
            <button type="button" class="btn" data-action="booking" data-id="${id}">Preview session request</button>
          </div>`
      );
      break;
    }

    case 'booking': {
      const t = tutorsList[id];
      openModal(
        'Preview session request',
        `
          ${notice('Simulated booking UI only. No message, payment, or booking request is transmitted.')}
          <h3>${esc(t.name)} · ${esc(t.subject)}</h3>
          <p class="caption">Sample rate: ৳${t.rate} / ${esc(t.duration)} · ${esc(t.curriculum)}</p>
          <form id="booking-form">
            <label class="field">
              <span>Preferred slot (sample)</span>
              <select id="book-slot">
                <option>Weekday evening (7:00 PM)</option>
                <option>Weekend morning (10:30 AM)</option>
                <option>Weekend afternoon (4:00 PM)</option>
              </select>
            </label>
            <label class="field">
              <span>Preparation focus</span>
              <select id="book-topic">
                <option>Diagnostic review</option>
                <option>Topic practice</option>
                <option>Mock-test discussion</option>
              </select>
            </label>
            <label class="field">
              <span>Short study note (required for preview)</span>
              <input id="book-note" placeholder="e.g., Need help with calculus and timed MCQs">
            </label>
            <div id="book-error" class="form-error hidden" role="alert"></div>
            <div class="actions" style="margin-top:14px">
              <button type="submit" class="btn">Preview request</button>
            </div>
          </form>`
      );
      document.getElementById('booking-form').onsubmit = ev => {
        ev.preventDefault();
        const note = document.getElementById('book-note').value.trim();
        const slot = document.getElementById('book-slot').value;
        const err = document.getElementById('book-error');
        if (!note) {
          err.textContent = 'Please add a short sample study note to preview the request.';
          err.classList.remove('hidden');
          document.getElementById('book-note').focus();
          return;
        }
        requestedTutors.add(id);
        closeModal();
        renderTutors();
        toast(`Preview request noted for ${t.name} (${slot}). No data was sent.`);
      };
      break;
    }
  }
});

render(false);
