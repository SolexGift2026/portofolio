/* ==========================================================================
   David Solomon Yakubu · SolexGift Tech Limited — portfolio application
   Plain JavaScript, no build step.

   SECTIONS
     1. CONFIGURATION  ← the part you edit (Supabase keys, contact links,
                         projects, expertise, journey)
     2. Helpers
     3. Public site rendering
     4. Forms (contact + project inquiry)
     5. Visitor private conversation
     6. Owner dashboard (#/owner)
     7. Boot / router
   ========================================================================== */
(function () {
  'use strict';

  /* ======================================================================
     1. CONFIGURATION
     ====================================================================== */

  const CONFIG = {
    /* Supabase — ONLY the public project URL and the anon / publishable key.
       Find both in Supabase → Project Settings → API.
       NEVER paste the service_role key here. */
    supabaseUrl: 'https://nkzwrycnbmblsalndpul.supabase.co',
    supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5rendyeWNuYm1ibHNhbG5kcHVsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0ODM5NDAsImV4cCI6MjEwOTA1OTk0MH0.NLQsWg81s8xhb33lp6qVJCi7mEwv82M7bxBYL1ib0r4',

    /* Hero availability label. Set enabled:false to hide it. */
    availability: { enabled: true, label: 'Open to project conversations' },

    /* Optional profile photo. Put the image next to index.html and set
       src: 'david.jpg'. Leave '' to show the DSY monogram. */
    profilePhoto: { src: 'david.jpg', alt: 'David Solomon Yakubu seated in a navy sweater, holding a phone' },

    /* Direct contact. Leave a value '' to hide that button.
         email    → name@example.com
         whatsapp → digits only with country code, e.g. 2348012345678
         linkedin → full https:// profile URL
         github   → full https:// profile URL
       Values saved in the owner dashboard (Settings tab) override these. */
    contact: { email: '', whatsapp: '2347035765331', linkedin: '', github: '' },

    /* Opening message shown in WhatsApp when a visitor taps a WhatsApp button. */
    whatsappGreeting: 'Hello David, I found your portfolio website and would like to talk.',
  };

  const INQUIRY_CATEGORIES = [
    ['website-development', 'Website development'],
    ['software-development', 'Software development'],
    ['academic-management-systems', 'Academic management systems'],
    ['ai-and-automation', 'AI and automation'],
    ['business-collaboration', 'Business collaboration'],
    ['employment-opportunity', 'Employment opportunity'],
    ['other', 'Other'],
  ];
  const PROJECT_CATEGORIES = [
    ['website', 'Website'],
    ['web-application', 'Web application'],
    ['academic-management', 'Academic management system'],
    ['ai-automation', 'AI or workflow automation'],
    ['desktop-utility', 'Desktop or system utility'],
    ['other', 'Something else'],
  ];
  const TIMELINES = [
    ['asap', 'As soon as possible'],
    ['1-3-months', 'Within 1–3 months'],
    ['3-6-months', 'Within 3–6 months'],
    ['flexible', 'Flexible'],
  ];

  /* Status labels — use the most conservative accurate wording.
     Do not mark a project deployed/completed without verification. */
  const STATUS_LABELS = {
    proposed: 'Proposed', concept: 'Concept', 'in-development': 'In development',
    prototype: 'Prototype', completed: 'Completed', 'completed-used': 'Completed and used', deployed: 'Deployed',
  };

  /* Built-in project list. When Supabase is connected, the projects managed in the
     Admin portal (Projects) replace this list; it is the fallback if the database is unreachable. */
  const PROJECTS = [
  {
    "id": "fce-odugbo-result-management",
    "name": "FCE Odugbo Result Management System",
    "category": "Academic management",
    "status": "completed",
    "thumb": "results",
    "summary": "A result management system for Federal College of Education, Odugbo, covering NCE I to NCE III: broadsheets, semester results, programme result summaries, GPA and CGPA, and graduated students.",
    "description": [
      "The FCE Odugbo Result Management System handles the results workflow of Federal College of Education, Odugbo, Benue State, for students across NCE I, NCE II and NCE III.",
      "It serves the people who work with results: the Exam Officer, the HOD, the Dean and lecturers. Results are processed into broadsheets, semester results and programme result summaries, with GPA and CGPA calculated by one shared grading engine so that every screen agrees."
    ],
    "highlights": [
      "NCE I, NCE II and NCE III students",
      "Exam Officer, HOD, Dean and lecturer roles",
      "Broadsheet, semester result and programme result summary",
      "GPA and CGPA from one shared grading engine",
      "Outstanding (carryover) courses and graduated students"
    ],
    "stack": [
      "JavaScript"
    ],
    "metrics": [
      {
        "label": "NCE levels",
        "value": 3
      },
      {
        "label": "User roles",
        "value": 4
      },
      {
        "label": "Result views",
        "value": 3
      },
      {
        "label": "Lines of JavaScript (app.js)",
        "value": 6700,
        "suffix": "+"
      }
    ],
    "practical": "Produces broadsheets, semester results and programme result summaries, with GPA and CGPA calculated in one place."
  },
  {
    "id": "college-admission-management",
    "name": "FCE Odugbo Admission Management System",
    "category": "Admission workflow",
    "status": "completed",
    "thumb": "admissions",
    "summary": "An admission management website for Federal College of Education, Odugbo: schools, departments, course combinations, automatic matric numbers and printable departmental registers.",
    "description": [
      "The FCE Odugbo Admission Management System records each admitted student once, places the student in a school and department with a first course and an optional combined course, and feeds the departmental student registers from that single record.",
      "Matric numbers are generated by the database in the format FCEO/SCHOOL/YY/SEQUENCE (for example FCEO/SCI/25/001), counted separately for each school and session. The Admission Officer signs in with secure authentication, and each department has a portal with a printable, downloadable list of its students."
    ],
    "highlights": [
      "Five schools: Science, Art and Social Science, Language, Early Childhood Care, Vocational and Technical Education",
      "Automatic matric numbers per school and session",
      "First course and optional combined course",
      "Admission Officer and HOD / Department roles",
      "Printable, downloadable departmental registers"
    ],
    "stack": [
      "HTML",
      "JavaScript",
      "CSS",
      "Tailwind CSS",
      "PostgreSQL"
    ],
    "metrics": [
      {
        "label": "Schools",
        "value": 5
      },
      {
        "label": "User roles",
        "value": 2
      },
      {
        "label": "Matric number parts",
        "value": 4
      }
    ],
    "practical": "Generates matric numbers automatically and gives each department a printable register."
  },
  {
    "id": "christ-the-king-academy-results",
    "name": "Christ the King Result Management System",
    "category": "Academic management",
    "status": "completed",
    "thumb": "school",
    "summary": "A completed result management system for a secondary school: teachers enter scores online, the system processes everything, and students check their results online.",
    "description": [
      "The Christ the King Result Management System is a result system for a secondary school. Teachers enter their students’ scores online, and the system does all of the processing.",
      "Students then check their own results online, so results reach them directly. The system is completed and was built with HTML, CSS, JavaScript and SQL (PostgreSQL)."
    ],
    "highlights": [
      "Teachers enter scores online",
      "The system processes all results",
      "Students check their results online"
    ],
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "SQL (PostgreSQL)"
    ],
    "metrics": [
      {
        "label": "User roles",
        "value": 2
      },
      {
        "label": "Core steps",
        "value": 3
      }
    ],
    "practical": "Teachers enter scores online, the system processes the results, and students view their own results online."
  },
  {
    "id": "fce-odugbo-matric-number-workbook",
    "name": "FCE Odugbo Matric Number Automation Workbook",
    "category": "Excel automation",
    "status": "completed-used",
    "thumb": "workbook",
    "summary": "An Excel workbook designed to automate student matric number allocation at Federal College of Education, Odugbo.",
    "description": [
      "The FCE Odugbo Matric Number Automation Workbook is a Microsoft Excel workbook designed to automate the allocation of matric numbers to students at Federal College of Education, Odugbo.",
      "The workbook is completed and in use."
    ],
    "highlights": [
      "Automates student matric number allocation",
      "Built in Microsoft Excel",
      "Completed and in use at Federal College of Education, Odugbo"
    ],
    "stack": [
      "Microsoft Excel"
    ],
    "metrics": [],
    "practical": "In use at Federal College of Education, Odugbo to automate student matric number allocation."
  },
  {
    "id": "solexgift-tech-local-server",
    "name": "SolexGift Tech Local Server",
    "category": "Developer tooling",
    "status": "completed",
    "thumb": "server",
    "summary": "A local application-hosting and management system for running web projects across a local network.",
    "description": [
      "SolexGift Tech Local Server is a completed local application-hosting and management system. It lets web projects run on one machine and be opened from other devices (a phone, a tablet or another computer) on the same local network.",
      "It focuses on four things: hosting applications locally, keeping track of the projects being served, monitoring the state of running applications, and making them reachable over the local network without repetitive manual setup. The client has three pages: Dashboard, Project Detail and Settings."
    ],
    "highlights": [
      "Local application hosting",
      "Project management",
      "Application monitoring",
      "LAN access from other devices"
    ],
    "stack": [
      "HTML",
      "JavaScript",
      "Tailwind CSS"
    ],
    "metrics": [
      {
        "label": "Client pages",
        "value": 3
      },
      {
        "label": "Focus areas",
        "value": 4
      }
    ],
    "practical": "Runs and manages web projects across a local network so they can be opened from other devices."
  },
  {
    "id": "solexgift-pc-health-inspector",
    "name": "SolexGift PC Health Inspector",
    "category": "System utility",
    "status": "in-development",
    "thumb": "health",
    "summary": "A portable Windows diagnostic utility intended to inspect computer information, storage health indicators, battery information where supported, and other hardware diagnostics.",
    "description": [
      "SolexGift PC Health Inspector is a portable Windows utility intended to give a clear picture of a computer: general system information, storage health indicators, battery information on devices that support it, and other hardware diagnostics.",
      "It is designed to be portable, so it can be carried and run on the machine that needs checking without a lengthy installation."
    ],
    "highlights": [
      "Computer and system information",
      "Storage health indicators",
      "Battery information where supported",
      "Other hardware diagnostics"
    ],
    "stack": [],
    "metrics": [
      {
        "label": "Diagnostic areas",
        "value": 4
      }
    ],
    "note": "Reported hardware health depends on the data a device makes available. The results are an inspection aid, not a guarantee, and they do not predict future failure."
  }
];

  /* Skills and areas of development — deliberately no percentages or ratings. */
  const EXPERTISE = [
    { title: 'Software Development', items: ['Web application development', 'Frontend development', 'Backend integration', 'Application workflows'] },
    { title: 'Databases and Systems', items: ['PostgreSQL', 'Database-backed application development', 'Local application hosting', 'Systems and hardware diagnostics'] },
    { title: 'AI and Automation', items: ['AI-assisted development', 'Workflow automation', 'Intelligent software concepts', 'Practical AI integration'] },
    { title: 'Product Development', items: ['User interface design', 'Role-based application workflows', 'Requirements analysis', 'Iterative testing and improvement'] },
  ];

  /* Timeline, oldest first. Add `when: '2024'` ONLY if you are certain of the
     date; entries without it are shown undated. */
  const JOURNEY = [
    { title: 'SolexGift Tech Limited', text: 'Established the brand under which I organise and present my software projects and digital solutions.' },
    { title: 'Academic result management', text: 'Began shaping the FCE Odugbo Result Management System: student records, course registration, GPA calculation and carryover tracking as one structured workflow.' },
    { title: 'Admission workflows', text: 'Designed the College Admission Management System concept around candidate records, departments, course combinations and departmental registers.' },
    { title: 'Local hosting tools', text: 'Completed SolexGift Tech Local Server, a local application-hosting and management system for running web projects across a local network.' },
    { title: 'Excel automation', text: 'Completed the FCE Odugbo Matric Number Automation Workbook, an Excel workbook now in use to automate student matric number allocation at Federal College of Education, Odugbo.' },
    { title: 'Hardware diagnostics', text: 'Exploring system diagnostics through SolexGift PC Health Inspector, a portable Windows utility.' },
    { title: 'This portfolio and communication platform', text: 'Building a database-backed way for visitors, institutions and collaborators to contact me and hold a private conversation.' },
  ];

  /* ======================================================================
     2. HELPERS
     ====================================================================== */

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    const b = new Uint8Array(16);
    (window.crypto || window.msCrypto).getRandomValues(b);
    b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
    const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  }

  function fmtDate(s) {
    try { return new Date(s).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }); }
    catch (e) { return String(s); }
  }

  const labelOf = (list, value) => (list.find((x) => x[0] === value) || [0, value])[1];
  const optionsHtml = (list, placeholder) =>
    `<option value="">${esc(placeholder)}</option>` + list.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('');

  function store(op, key, val) {
    try {
      if (op === 'set') sessionStorage.setItem(key, val);
      else if (op === 'del') sessionStorage.removeItem(key);
      else return sessionStorage.getItem(key);
    } catch (e) { /* storage unavailable: ignore */ }
    return null;
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 4200);
  }

  function friendlyError(err) {
    const m = String((err && (err.message || err.error_description)) || err || '');
    if (/rate_limited/.test(m)) return 'You have sent several messages recently. Please wait a while and try again.';
    if (/invalid_input|check constraint|violates/i.test(m)) return 'Some of the details were not accepted. Please review the form and try again.';
    if (/not_verified/.test(m)) return 'Please verify your email address first.';
    if (/forbidden|permission denied|row-level security/i.test(m)) return 'You do not have permission to do that.';
    if (/archived/.test(m)) return 'This conversation has been archived.';
    if (/failed to fetch|networkerror|load failed/i.test(m)) return 'Network problem. Check your connection and try again.';
    return 'Something went wrong. Please try again in a moment.';
  }

  const HASH_AT_LOAD = location.hash;                                   // read before Supabase consumes it
  const RECOVERY_LINK = /[#&]type=recovery\b/.test(HASH_AT_LOAD);
  const LINK_ERROR = /[#&]error(_code|_description)?=/.test(HASH_AT_LOAD);

  /* ---------- Supabase ---------- */

  const looksConfigured =
    /^https?:\/\//.test(CONFIG.supabaseUrl) && CONFIG.supabaseAnonKey &&
    !/^your_/.test(CONFIG.supabaseUrl) && !/^your_/.test(CONFIG.supabaseAnonKey);

  let sb = null;
  if (looksConfigured && window.supabase && window.supabase.createClient) {
    try {
      sb = window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      });
    } catch (e) { sb = null; }
  }

  /* ---------- small public API used by programme.js (applications module) ---------- */
  window.DSY = {
    $, $$, esc, uuid, toast, fmtDate, friendlyError, CONFIG,
    get sb() { return sb; },
    projects: PROJECTS, statusLabels: STATUS_LABELS,
    views: {},       // full-page views registered by programme.js: 'apply', 'status'
    ownerTabs: [],   // extra owner-dashboard tabs registered by programme.js
  };

  /* ---------- validation (the database re-validates everything) ---------- */

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const L = (v) => String(v || '').trim().length;

  function vName(v) { if (L(v) < 2) return 'Please enter your full name.'; if (L(v) > 120) return 'Name must be 120 characters or fewer.'; }
  function vEmail(v) { const t = String(v || '').trim(); if (!t) return 'Please enter your email address.'; if (t.length > 254 || !EMAIL_RE.test(t)) return 'Please enter a valid email address.'; }
  function vText(v, min, max, what) {
    if (L(v) < min) return min <= 3 ? `Please enter ${what}.` : `Please write at least ${min} characters for ${what}.`;
    if (L(v) > max) return `Please keep ${what} under ${max} characters.`;
  }
  function vOpt(v, max, what) { if (L(v) > max) return `Please keep ${what} under ${max} characters.`; }
  function vReq(v, msg) { if (!v) return msg; }

  const contactRules = (v) => ({
    name: vName(v.name), email: vEmail(v.email), organization: vOpt(v.organization, 160, 'the organization name'),
    category: vReq(v.category, 'Please choose an inquiry category.'),
    subject: vText(v.subject, 3, 160, 'a subject'), message: vText(v.message, 10, 5000, 'your message'),
  });
  const projectRules = (v) => ({
    name: vName(v.name), email: vEmail(v.email), organization: vOpt(v.organization, 160, 'the organization name'),
    category: vReq(v.category, 'Please choose a project category.'),
    problem: vText(v.problem, 10, 3000, 'the problem to solve'), features: vText(v.features, 5, 3000, 'the desired features'),
    timeline: vReq(v.timeline, 'Please choose an expected timeline.'),
    budget: vOpt(v.budget, 120, 'the budget'), details: vOpt(v.details, 3000, 'the additional details'),
  });

  /* ======================================================================
     3. PUBLIC SITE RENDERING
     ====================================================================== */

  function thumbSvg(kind) {
    const base = '<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">' +
      '<rect width="320" height="180" fill="#E3F1EF"/>';
    const frame = '<rect x="28" y="22" width="264" height="136" rx="6" fill="#fff" stroke="#BDC9C6"/>' +
      '<rect x="28" y="22" width="264" height="18" rx="6" fill="#F1F4F3" stroke="#BDC9C6"/>' +
      '<circle cx="40" cy="31" r="3" fill="#BDC9C6"/><circle cx="51" cy="31" r="3" fill="#BDC9C6"/><circle cx="62" cy="31" r="3" fill="#BDC9C6"/>';
    const bits = {
      results:
        '<rect x="40" y="52" width="92" height="9" fill="#005C55"/>' +
        '<g fill="#F1F4F3" stroke="#BDC9C6"><rect x="40" y="68" width="240" height="14"/><rect x="40" y="86" width="240" height="14"/><rect x="40" y="104" width="240" height="14"/></g>' +
        '<g fill="#9B4500"><rect x="46" y="72" width="60" height="6"/><rect x="46" y="90" width="84" height="6"/><rect x="46" y="108" width="48" height="6"/></g>' +
        '<g fill="#005C55"><text x="250" y="79" font-family="Cambria,Georgia,serif" font-size="9" text-anchor="middle">4.62</text><text x="250" y="97" font-family="Cambria,Georgia,serif" font-size="9" text-anchor="middle">3.80</text><text x="250" y="115" font-family="Cambria,Georgia,serif" font-size="9" text-anchor="middle">4.10</text></g>' +
        '<rect x="40" y="130" width="70" height="16" rx="3" fill="#005C55"/>',
      school:
        '<rect x="40" y="52" width="92" height="9" fill="#005C55"/>' +
        '<g fill="#F1F4F3" stroke="#BDC9C6"><rect x="40" y="68" width="240" height="14"/><rect x="40" y="86" width="240" height="14"/><rect x="40" y="104" width="240" height="14"/></g>' +
        '<g fill="#9B4500"><rect x="46" y="72" width="60" height="6"/><rect x="46" y="90" width="84" height="6"/><rect x="46" y="108" width="48" height="6"/></g>' +
        '<g fill="#005C55"><text x="250" y="79" font-family="Cambria,Georgia,serif" font-size="9" text-anchor="middle">A1</text><text x="250" y="97" font-family="Cambria,Georgia,serif" font-size="9" text-anchor="middle">B2</text><text x="250" y="115" font-family="Cambria,Georgia,serif" font-size="9" text-anchor="middle">4.10</text></g>' +
        '<rect x="40" y="130" width="70" height="16" rx="3" fill="#005C55"/>',
      admissions:
        '<g fill="#fff" stroke="#BDC9C6"><rect x="40" y="52" width="76" height="92" rx="3"/><rect x="122" y="52" width="76" height="92" rx="3"/><rect x="204" y="52" width="76" height="92" rx="3"/></g>' +
        '<g fill="#005C55"><rect x="40" y="52" width="76" height="12" rx="3"/><rect x="122" y="52" width="76" height="12" rx="3"/><rect x="204" y="52" width="76" height="12" rx="3"/></g>' +
        '<g fill="#9B4500"><rect x="48" y="72" width="60" height="14" rx="2"/><rect x="48" y="92" width="60" height="14" rx="2"/><rect x="130" y="72" width="60" height="14" rx="2"/><rect x="212" y="72" width="60" height="14" rx="2"/><rect x="212" y="92" width="60" height="14" rx="2"/><rect x="212" y="112" width="60" height="14" rx="2"/></g>',
      server:
        '<g fill="#181C1C"><rect x="60" y="52" width="130" height="26" rx="3"/><rect x="60" y="84" width="130" height="26" rx="3"/><rect x="60" y="116" width="130" height="26" rx="3"/></g>' +
        '<g fill="#9B4500"><circle cx="76" cy="65" r="4"/><circle cx="76" cy="97" r="4"/><circle cx="76" cy="129" r="4"/></g>' +
        '<g stroke="#9B4500" stroke-width="2" fill="none"><path d="M190 97 H220"/><path d="M220 80 V114"/><path d="M220 80 H236"/><path d="M220 114 H236"/></g>' +
        '<g fill="#fff" stroke="#005C55" stroke-width="2"><rect x="238" y="68" width="30" height="24" rx="3"/><rect x="238" y="102" width="30" height="24" rx="3"/></g>',
      workbook:
        '<rect x="40" y="48" width="240" height="14" rx="2" fill="#2F6A3A"/>' +
        '<g fill="#fff" stroke="#BDC9C6"><rect x="40" y="66" width="48" height="16"/><rect x="88" y="66" width="96" height="16"/><rect x="184" y="66" width="96" height="16"/><rect x="40" y="82" width="48" height="16"/><rect x="88" y="82" width="96" height="16"/><rect x="184" y="82" width="96" height="16"/><rect x="40" y="98" width="48" height="16"/><rect x="88" y="98" width="96" height="16"/><rect x="184" y="98" width="96" height="16"/><rect x="40" y="114" width="48" height="16"/><rect x="88" y="114" width="96" height="16"/><rect x="184" y="114" width="96" height="16"/></g>' +
        '<g fill="#005C55" font-family="Cambria,Georgia,serif" font-size="8"><text x="94" y="78">FCEO/SCI/25/001</text><text x="94" y="94">FCEO/SCI/25/002</text><text x="94" y="110">FCEO/ART/25/001</text></g>' +
        '<g fill="#9B4500"><rect x="46" y="71" width="30" height="6"/><rect x="46" y="87" width="30" height="6"/><rect x="46" y="103" width="30" height="6"/><rect x="190" y="71" width="60" height="6"/><rect x="190" y="87" width="44" height="6"/><rect x="190" y="103" width="52" height="6"/></g>' +
        '<rect x="40" y="136" width="70" height="14" rx="3" fill="#2F6A3A"/>',
      health:
        '<circle cx="110" cy="100" r="40" fill="none" stroke="#BDC9C6" stroke-width="12"/>' +
        '<path d="M110 60 A40 40 0 1 1 72 112" fill="none" stroke="#9B4500" stroke-width="12" stroke-linecap="round"/>' +
        '<text x="110" y="105" text-anchor="middle" font-family="Cambria,Georgia,serif" font-size="16" fill="#005C55" font-weight="700">PC</text>' +
        '<g fill="#F1F4F3" stroke="#BDC9C6"><rect x="174" y="56" width="96" height="16" rx="2"/><rect x="174" y="80" width="96" height="16" rx="2"/><rect x="174" y="104" width="96" height="16" rx="2"/></g>' +
        '<g fill="#005C55"><rect x="178" y="61" width="42" height="6"/><rect x="178" y="85" width="62" height="6"/><rect x="178" y="109" width="30" height="6"/></g>',
    };
    return base + frame + (bits[kind] || '') + '</svg>';
  }

  const DONE = ['completed', 'completed-used', 'deployed'];
  const GROUP_LABELS = { academic: 'Academic', tooling: 'Tooling & Automation' };
  const groupOf = (p) => (/academic|admission|result|school|education|exam/i.test(p.category || '') ? 'academic' : 'tooling');
  let projectFilter = 'all';
  function applyProjectFilter() {
    $$('#project-grid .pcard').forEach((c) => { c.hidden = !(projectFilter === 'all' || c.dataset.group === projectFilter); });
    $$('#project-filter [data-filter]').forEach((t) => { const on = t.dataset.filter === projectFilter; t.setAttribute('aria-selected', String(on)); t.classList.toggle('on', on); });
  }
  function renderProjects() {
    const grid = $('#project-grid');
    const pad = (n) => String(n + 1).padStart(2, '0');
    grid.innerHTML = PROJECTS.length ? PROJECTS.map((p, i) => `
      <article class="pcard reveal in${DONE.includes(p.status) ? ' is-done' : ''}" data-group="${groupOf(p)}">
        <div class="pbody">
          <div class="pmeta"><span class="pcat">${pad(i)} &middot; ${esc(p.category)}</span><span class="badge s-${esc(p.status)}">${esc(STATUS_LABELS[p.status] || p.status)}</span></div>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.summary)}</p>
          ${p.practical ? `<p class="practical"><strong>Practical use</strong>${esc(p.practical)}</p>` : ''}
          <div class="tags" aria-label="Technology stack">${(p.stack || []).length
            ? p.stack.map((t) => `<span class="tag">${esc(t)}</span>`).join('')
            : '<span class="tag pending">Technology stack to be confirmed</span>'}</div>
        </div>
        <div class="pfoot"><button class="plink" type="button" data-project="${i}" aria-haspopup="dialog">View project details <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>
      </article>`).join('') : '<p class="muted">Projects will appear here soon.</p>';

    const groups = { academic: 0, tooling: 0 }; PROJECTS.forEach((p) => { groups[groupOf(p)]++; });
    const tabs = [['all', 'All (' + PROJECTS.length + ')']].concat(Object.keys(groups).filter((g) => groups[g]).map((g) => [g, GROUP_LABELS[g] + ' (' + groups[g] + ')']));
    if (projectFilter !== 'all' && !groups[projectFilter]) projectFilter = 'all';
    const bar = $('#project-filter');
    if (bar) {
      bar.hidden = tabs.length < 3;
      bar.innerHTML = tabs.map(([k, l]) => `<button type="button" role="tab" data-filter="${k}" aria-selected="false">${esc(l)}</button>`).join('');
      if (!bar.dataset.bound) { bar.dataset.bound = '1'; bar.addEventListener('click', (e) => { const t = e.target.closest('[data-filter]'); if (!t) return; projectFilter = t.dataset.filter; applyProjectFilter(); }); }
    }
    applyProjectFilter();

    const sum = $('#projects-summary');
    const done = PROJECTS.filter((p) => DONE.includes(p.status)).length, dev = PROJECTS.filter((p) => p.status === 'in-development').length;
    if (sum) sum.textContent = PROJECTS.length ? `${PROJECTS.length} projects · ${done} completed${dev ? ` · ${dev} in development` : ''}` : '';
    // hero ledger: counted from the same project records
    const lt = $('#ledger-total'), ld = $('#ledger-done'), ls = $('#ledger-stack');
    if (lt) lt.textContent = PROJECTS.length;
    if (ld) ld.textContent = done;
    if (ls) {
      const count = {}; PROJECTS.forEach((p) => (p.stack || []).forEach((t) => { const k = /^sql \(postgresql\)$/i.test(t) ? 'PostgreSQL' : t; count[k] = (count[k] || 0) + 1; }));
      const top = Object.keys(count).sort((x, y) => count[y] - count[x] || x.localeCompare(y)).slice(0, 5);
      ls.innerHTML = top.length ? top.map((t) => `<span class="tag">${esc(t)}</span>`).join('') : '<span class="tag pending">Stack to be confirmed</span>';
    }
  }

  function normalizeProject(r) {
    return { id: r.slug, name: r.name, category: r.category, status: r.status, thumb: r.thumb, summary: r.summary,
      description: r.description || [], highlights: r.highlights || [], stack: r.stack || [], practical: r.practical || '',
      note: r.note || '', metrics: Array.isArray(r.metrics) ? r.metrics : [] };
  }
  /* Published projects come from Supabase (managed in Admin → Projects). On any error
     (table not created yet, offline) the built-in list above stays on screen. */
  async function loadProjects() {
    if (!sb) return;
    try {
      const { data, error } = await sb.from('portfolio_projects').select('*').eq('published', true).order('sort_order').order('created_at');
      if (error || !Array.isArray(data)) return;
      PROJECTS.splice(0, PROJECTS.length, ...data.map(normalizeProject));
      renderProjects();
      if (window.DSY.renderInsights) window.DSY.renderInsights();
    } catch (e) { /* keep the built-in list */ }
  }

  function openProject(i, trigger) {
    const p = PROJECTS[i]; const dlg = $('#project-dialog'); if (!p || !dlg) return;
    $('#pd-body').innerHTML = `
      <div class="pthumb">${thumbSvg(p.thumb)}</div>
      <div class="dlg-body">
        <div class="pmeta"><span class="pcat">${esc(p.category)}</span><span class="badge s-${esc(p.status)}">${esc(STATUS_LABELS[p.status] || p.status)}</span></div>
        <h3 id="pd-title">${esc(p.name)}</h3>
        ${(p.description || []).map((d) => `<p>${esc(d)}</p>`).join('')}
        ${p.practical ? `<h4>Practical application</h4><p class="practical" style="margin-top:6px">${esc(p.practical)}</p>` : ''}
        <h4>Focus areas</h4>
        <ul>${(p.highlights || []).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
        <h4>Technology stack</h4>
        <div class="tags">${(p.stack || []).length ? p.stack.map((t) => `<span class="tag">${esc(t)}</span>`).join('') : '<span class="tag pending">To be confirmed once verified</span>'}</div>
        ${p.note ? `<div class="caveat"><strong>Please note.</strong> ${esc(p.note)}</div>` : ''}
        <p style="margin-top:22px"><a class="btn btn-primary" href="#contact" data-close-dialog>Discuss this project</a></p>
      </div>`;
    dlg.dataset.returnTo = trigger ? String(i) : '';
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  const EX_ICONS = [
    '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5"/>',
  ];
  function renderExpertise() {
    $('#expertise-grid').innerHTML = EXPERTISE.map((g, i) => `
      <div class="ecol reveal"><div class="ecol-head"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${EX_ICONS[i % EX_ICONS.length]}</svg><h3>${esc(g.title)}</h3></div><ul>${g.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
  }

  function renderJourney() {
    $('#timeline').innerHTML = JOURNEY.map((j) => `
      <li class="tl-item reveal">${j.when ? `<span class="when">${esc(j.when)}</span>` : ''}<h3>${esc(j.title)}</h3><p>${esc(j.text)}</p></li>`).join('');
  }

  function renderStatic() {
    const av = CONFIG.availability;
    if (av && av.enabled) { $('#availability').hidden = false; $('#availability-label').textContent = av.label; }
    const ph = CONFIG.profilePhoto;
    if (ph && ph.src) {
      const box = $('#portrait'); box.innerHTML = (ph.src === 'david.jpg' && window.SG_IMAGES) ? window.SG_IMAGES.html('profile', { alt: ph.alt }) : `<img src="${esc(ph.src)}" alt="${esc(ph.alt)}" loading="lazy" decoding="async" width="720" height="720">`; box.removeAttribute('role'); box.removeAttribute('aria-label');
    }
    $('#year').textContent = new Date().getFullYear();
    $('#c-category').innerHTML = optionsHtml(INQUIRY_CATEGORIES, 'Select a category');
    $('#p-category').innerHTML = optionsHtml(PROJECT_CATEGORIES, 'Select a category');
    $('#p-timeline').innerHTML = optionsHtml(TIMELINES, 'Select a timeline');
    $('#backend-notice').hidden = !!sb;
    renderProjects(); renderExpertise(); renderJourney();
  }

  /* ---------- direct contact links ---------- */

  let waUrl = '';
  function waAnchor(text) { return waUrl ? `<a class="wa-link" href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer">${text}</a>` : ''; }

  function applyContactLinks(settings) {
    const s = Object.assign({}, CONFIG.contact);
    ['email', 'whatsapp', 'linkedin', 'github'].forEach((k) => { if (settings && settings[k]) s[k] = settings[k]; });
    const defs = [];
    if (s.email && EMAIL_RE.test(s.email)) defs.push(['Email', 'mailto:' + s.email]);
    
    if (s.linkedin && /^https:\/\//.test(s.linkedin)) defs.push(['LinkedIn', s.linkedin]);
    if (s.github && /^https:\/\//.test(s.github)) defs.push(['GitHub', s.github]);
    waUrl = (s.whatsapp && /^\d{6,20}$/.test(s.whatsapp))
      ? 'https://wa.me/' + s.whatsapp + '?text=' + encodeURIComponent(CONFIG.whatsappGreeting || '') : '';
    ['#wa-float', '#wa-btn'].forEach((sel) => { const a = $(sel); if (!a) return; a.hidden = !waUrl; if (waUrl) a.href = waUrl; });
    const gate = $('#wa-gate'); if (gate) gate.innerHTML = waAnchor('Chat on WhatsApp');
    const ext = (u) => (u.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '');
    $('#direct-list').innerHTML = defs.map(([l, u]) => `<li><a href="${esc(u)}"${ext(u)}>${l}</a></li>`).join('');
    $('#direct-empty').hidden = defs.length > 0 || !!waUrl;
    const footDefs = waUrl ? defs.slice(0, 1).concat([['WhatsApp', waUrl]], defs.slice(1)) : defs;
    $('#foot-links').innerHTML = footDefs.length
      ? footDefs.map(([l, u]) => `<li><a href="${esc(u)}"${ext(u)}>${l}</a></li>`).join('')
      : '';
  }

  function applyProfile(s) {
    const av = CONFIG.availability || {}; const box = $('#availability');
    let on = !!av.enabled, label = av.label || 'Open to project conversations';
    if (s && typeof s.availability_enabled === 'boolean') on = s.availability_enabled;
    if (s && s.availability_label) label = s.availability_label;
    if (box) { box.hidden = !on; $('#availability-label').textContent = label; }
    const ad = $('#contact-address'); if (ad) ad.textContent = (s && s.address) || 'Federal College of Education Odugbo';
  }

  async function loadPublicSettings() {
    applyContactLinks(null);
    if (!sb) return;
    try {
      let r = await sb.from('site_settings').select('email,whatsapp,linkedin,github,availability_enabled,availability_label,address').eq('id', 1).maybeSingle();
      if (r.error) r = await sb.from('site_settings').select('email,whatsapp,linkedin,github').eq('id', 1).maybeSingle();   // PART 3 not run yet
      if (r.data) { applyContactLinks(r.data); applyProfile(r.data); }
    } catch (e) { /* keep file configuration */ }
  }

  /* ---------- nav, reveal, scroll-spy ---------- */

  function initNav() {
    const btn = $('#menu-btn'); const nav = $('#nav');
    const set = (open) => { nav.classList.toggle('open', open); document.body.classList.toggle('menu-open', open); btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
    document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !e.target.closest('#nav, #menu-btn')) set(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 860 && nav.classList.contains('open')) set(false); });
    btn.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });

    if ('IntersectionObserver' in window) {
      const links = $$('[data-spy]');
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            links.forEach((a) => {
              const on = a.dataset.spy === en.target.id;
              a.classList.toggle('active', on);
              if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
            });
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      ['home', 'programme', 'about', 'projects', 'expertise', 'journey', 'contact'].forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    }
  }

  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { items.forEach((i) => i.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    items.forEach((i) => io.observe(i));
    // safety net: never leave content hidden
    setTimeout(() => items.forEach((i) => i.classList.add('in')), 2500);
  }

  function initDialog() {
    const dlg = $('#project-dialog');
    $('#project-grid').addEventListener('click', (e) => { const b = e.target.closest('[data-project]'); if (b) openProject(Number(b.dataset.project), b); });
    $('#pd-close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close-dialog]')) dlg.close(); });
  }

  /* ======================================================================
     4. FORMS — contact and project inquiry
     ====================================================================== */

  function bindInquiryForm(cfg) {
    const form = $(cfg.form); const status = $(cfg.status); const btn = $('button[type=submit]', form);
    const idFor = (name) => `${cfg.prefix}-${name}-err`;
    let token = uuid(); let busy = false;

    function showErrors(errs) {
      let first = null;
      $$('.field', form).forEach((f) => f.classList.remove('invalid'));
      $$('.err', form).forEach((p) => { p.textContent = ''; });
      Object.keys(errs).forEach((k) => {
        if (!errs[k]) return;
        const p = document.getElementById(idFor(k)); if (!p) return;
        p.textContent = errs[k];
        const field = p.closest('.field'); if (field) field.classList.add('invalid');
        const input = field && $('input,select,textarea', field);
        if (input) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', p.id); if (!first) first = input; }
      });
      if (first) first.focus();
      return !first;
    }

    form.addEventListener('input', (e) => {
      const f = e.target.closest('.field'); if (!f) return;
      f.classList.remove('invalid'); e.target.removeAttribute('aria-invalid');
      const p = $('.err', f); if (p) p.textContent = '';
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (busy) return;
      const fd = new FormData(form); const v = {};
      fd.forEach((val, k) => { v[k] = String(val); });
      status.className = 'status'; status.textContent = '';
      if (!showErrors(cfg.rules(v))) { status.className = 'status bad'; status.textContent = 'Please correct the highlighted fields.'; return; }
      if (!sb) { status.className = 'status bad'; status.textContent = 'Messaging is not available yet because the site has not been connected to its database. Please use a direct contact option instead.'; return; }

      busy = true; btn.disabled = true; const label = btn.textContent; btn.textContent = 'Sending…';
      status.textContent = 'Sending…';
      try {
        const { data, error } = await sb.rpc(cfg.rpc, cfg.params(v, token));
        if (error) throw error;
        if (!data || typeof data !== 'string') throw new Error('No confirmation returned');   // never claim success without a stored row
        form.hidden = true;
        const card = document.createElement('div');
        card.className = 'success-card'; card.setAttribute('role', 'status');
        card.innerHTML = `<strong>Thank you &mdash; your ${esc(cfg.noun)} has been received.</strong>` +
          `<p style="margin:6px 0 14px">Your confirmation reference is <code>${esc(data)}</code>. Please keep it if you need to follow up.</p>` +
          `<button class="btn btn-ghost btn-sm" type="button">Send another</button>`;
        form.parentElement.appendChild(card);
        $('button', card).addEventListener('click', () => { card.remove(); form.reset(); form.hidden = false; token = uuid(); status.textContent = ''; $('input', form).focus(); });
        card.setAttribute('tabindex', '-1'); card.focus();
      } catch (err) {
        status.className = 'status bad'; status.textContent = friendlyError(err);
      } finally {
        busy = false; btn.disabled = false; btn.textContent = label;
      }
    });
  }

  function initForms() {
    bindInquiryForm({
      form: '#contact-form', status: '#contact-status', prefix: 'c', noun: 'message',
      rpc: 'submit_contact', rules: contactRules,
      params: (v, token) => ({
        p_name: v.name, p_email: v.email, p_organization: v.organization || null, p_category: v.category,
        p_subject: v.subject, p_message: v.message, p_token: token, p_hp: v.website || '',
      }),
    });
    bindInquiryForm({
      form: '#project-form', status: '#project-status', prefix: 'p', noun: 'project inquiry',
      rpc: 'submit_project_inquiry', rules: projectRules,
      params: (v, token) => ({
        p_name: v.name, p_email: v.email, p_organization: v.organization || null, p_category: v.category,
        p_problem: v.problem, p_features: v.features, p_timeline: v.timeline, p_budget: v.budget || null,
        p_details: v.details || null, p_token: token, p_hp: v.website || '',
      }),
    });

    // tabs
    const tabs = $$('.tabs [role=tab]');
    function select(name) {
      tabs.forEach((t) => {
        const on = t.dataset.tab === name;
        t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (name === 'chat') Chat.show(); else Chat.hide();
    }
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t.dataset.tab));
      t.addEventListener('keydown', (e) => {
        let n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length; else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        if (n !== null) { e.preventDefault(); tabs[n].focus(); select(tabs[n].dataset.tab); }
      });
    });
    window.__selectContactTab = select;
  }

  /* ======================================================================
     5. VISITOR PRIVATE CONVERSATION
     Verified by email (Supabase magic link). RLS ensures a visitor can only
     ever read their own conversations; a conversation id alone grants nothing.
     ====================================================================== */

  const Chat = (function () {
    const root = () => $('#chat-root');
    let user = null, convs = [], unread = {}, current = null, msgs = [], pending = [], visible = false, timer = null, creating = false, lastUnreadTotal = null;

    const isVerified = (u) => !!(u && u.email && !u.is_anonymous);

    async function refreshUser() {
      if (!sb) { user = null; return; }
      const { data } = await sb.auth.getSession();
      user = data && data.session ? data.session.user : null;
    }

    function gate(message) {
      root().innerHTML = `<div class="chat-gate"><p>${message}</p></div>`;
    }

    function renderSignIn(note) {
      root().innerHTML = `
        <div class="chat-gate">
          <h3>Start or continue a private conversation</h3>
          <p>Enter your email address and we&rsquo;ll send you a one-time sign-in link. This keeps your conversation private: only you and David can read it, and you can return to it later the same way.</p>
          <form id="chat-signin" class="form" novalidate>
            <div class="field"><label for="chat-email">Email address</label><input id="chat-email" type="email" autocomplete="email" maxlength="254" required><p class="err" id="chat-email-err" role="alert"></p></div>
            <div class="form-foot"><button class="btn btn-primary" type="submit">Email me a sign-in link</button><p class="status ${note ? note.cls : ''}" id="chat-signin-status" role="status" aria-live="polite">${note ? esc(note.text) : ''}</p></div>
          </form>
          ${waUrl ? `<p class="small muted" style="margin-top:18px">Prefer WhatsApp? <span id="wa-gate">${waAnchor('Chat on WhatsApp')}</span> instead.</p>` : ''}
        </div>`;
      const form = $('#chat-signin');
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = $('#chat-email').value.trim(); const err = vEmail(email); const st = $('#chat-signin-status'); const eEl = $('#chat-email-err');
        eEl.textContent = err || ''; $('#chat-email').closest('.field').classList.toggle('invalid', !!err);
        if (err) { $('#chat-email').focus(); return; }
        const b = $('button', form); b.disabled = true; st.className = 'status'; st.textContent = 'Sending…';
        try {
          store('set', 'dsy_open_chat', '1');
          const redirect = location.origin === 'null' ? undefined : location.origin + location.pathname;
          const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: redirect, shouldCreateUser: true } });
          if (error) throw error;
          st.className = 'status ok'; st.textContent = 'Check your inbox for the sign-in link. You can close this tab; the link brings you back here.';
        } catch (er) { st.className = 'status bad'; st.textContent = friendlyError(er); }
        finally { b.disabled = false; }
      });
    }

    async function loadConversations() {
      const { data, error } = await sb.from('conversations').select('*').order('last_message_at', { ascending: false });
      if (error) throw error;
      convs = data || [];
      const u = await sb.from('messages').select('conversation_id').eq('sender_role', 'owner').is('read_at', null);
      unread = {}; (u.data || []).forEach((r) => { unread[r.conversation_id] = (unread[r.conversation_id] || 0) + 1; });
      const total = Object.values(unread).reduce((a, b) => a + b, 0);
      if (lastUnreadTotal !== null && total > lastUnreadTotal) toast('You have a new reply from David.');
      lastUnreadTotal = total;
      const tab = $('#tab-chat'); if (tab) tab.textContent = total ? `Private conversation (${total})` : 'Private conversation';
    }

    async function loadMessages() {
      if (!current) { msgs = []; return; }
      const { data, error } = await sb.from('messages').select('*').eq('conversation_id', current).order('created_at', { ascending: true });
      if (error) throw error;
      msgs = data || [];
      if (visible && msgs.some((m) => m.sender_role === 'owner' && !m.read_at)) {
        await sb.rpc('mark_read', { p_conversation: current });
        msgs.forEach((m) => { if (m.sender_role === 'owner') m.read_at = m.read_at || new Date().toISOString(); });
        delete unread[current];
      }
    }

    function bubbles() {
      const all = msgs.map((m) => ({ role: m.sender_role, body: m.body, at: m.created_at, state: 'sent' }))
        .concat(pending.map((p) => ({ role: 'visitor', body: p.body, at: p.at, state: p.state, token: p.token })));
      if (!all.length) return '<div class="empty">No messages yet.</div>';
      return all.map((b) => {
        const mine = b.role === 'visitor';
        const cls = `bubble ${mine ? 'mine' : 'theirs'}${b.state === 'sending' ? ' sending' : ''}${b.state === 'failed' ? ' failed' : ''}`;
        const st = b.state === 'sending' ? '<span class="state">Sending…</span>'
          : b.state === 'failed' ? `<span class="state">Not sent. <button type="button" class="btn btn-sm btn-danger" data-retry="${esc(b.token)}">Retry</button></span>`
          : (mine ? '<span class="state">Sent</span>' : '');
        return `<div class="${cls}"><strong class="sr" style="display:block;font-size:.78rem;opacity:.8">${mine ? 'You' : 'David'}</strong>${esc(b.body)}<time datetime="${esc(b.at)}">${esc(fmtDate(b.at))}${st}</time></div>`;
      }).join('');
    }

    function paintThread(keepScroll) {
      const t = $('#thread'); if (!t) return;
      const atBottom = t.scrollHeight - t.scrollTop - t.clientHeight < 60;
      t.innerHTML = bubbles();
      if (!keepScroll || atBottom) t.scrollTop = t.scrollHeight;
    }

    function paintList() {
      const ul = $('#clist'); if (!ul) return;
      ul.innerHTML = convs.map((c) => `
        <li><button type="button" data-conv="${esc(c.id)}" ${c.id === current ? 'aria-current="true"' : ''}>
          <span class="c-sub">${esc(c.subject)}${unread[c.id] ? `<span class="unread-dot" aria-label="${unread[c.id]} unread">${unread[c.id]}</span>` : ''}</span>
          <span class="c-meta">${esc(c.reference)} · ${esc(fmtDate(c.last_message_at))}</span></button></li>`).join('');
      const c = convs.find((x) => x.id === current);
      const head = $('#thread-title'); if (head && c) head.textContent = c.subject;
      const sub = $('#thread-ref'); if (sub && c) sub.innerHTML = `<span class="badge ${esc(c.status)}">${esc(c.status)}</span> ${esc(c.reference)}`;
    }

    function renderNew() {
      root().innerHTML = shell(`
        <form id="new-conv" class="form" novalidate>
          <h3>New conversation</h3>
          <div class="field"><label for="n-name">Your name</label><input id="n-name" maxlength="120" autocomplete="name" required><p class="err" id="n-name-err" role="alert"></p></div>
          <div class="field"><label for="n-subject">Subject</label><input id="n-subject" maxlength="160" required><p class="err" id="n-subject-err" role="alert"></p></div>
          <div class="field"><label for="n-message">Message</label><textarea id="n-message" rows="5" maxlength="4000" required></textarea><p class="err" id="n-message-err" role="alert"></p></div>
          <div class="form-foot"><button class="btn btn-primary" type="submit">Send</button>${convs.length ? '<button class="btn btn-ghost" type="button" id="cancel-new">Cancel</button>' : ''}<p class="status" id="new-status" role="status" aria-live="polite"></p></div>
        </form>`);
      const f = $('#new-conv'); let token = uuid();
      const cancel = $('#cancel-new'); if (cancel) cancel.addEventListener('click', async () => { current = convs[0] && convs[0].id; await loadMessages(); renderThread(); });
      f.addEventListener('submit', async (e) => {
        e.preventDefault(); if (creating) return;
        const v = { name: $('#n-name').value, subject: $('#n-subject').value, message: $('#n-message').value };
        const errs = { name: vName(v.name), subject: vText(v.subject, 3, 160, 'a subject'), message: vText(v.message, 2, 4000, 'your message') };
        let bad = false;
        Object.keys(errs).forEach((k) => { const p = $('#n-' + k + '-err'); p.textContent = errs[k] || ''; p.closest('.field').classList.toggle('invalid', !!errs[k]); if (errs[k]) bad = true; });
        if (bad) return;
        creating = true; const b = $('button[type=submit]', f); b.disabled = true; const st = $('#new-status'); st.className = 'status'; st.textContent = 'Sending…';
        try {
          const { data, error } = await sb.rpc('start_conversation', { p_name: v.name, p_subject: v.subject, p_body: v.message, p_token: token });
          if (error) throw error;
          if (!data || !data.conversation_id) throw new Error('No confirmation returned');
          current = data.conversation_id; token = uuid();
          await loadConversations(); await loadMessages(); renderThread();
          toast('Conversation started. Reference ' + data.reference);
        } catch (er) { st.className = 'status bad'; st.textContent = friendlyError(er); }
        finally { creating = false; b.disabled = false; }
      });
    }

    function shell(inner) {
      return `
        <div class="chat-top"><p class="small muted" style="margin:0">Signed in as <strong>${esc(user.email)}</strong></p>
          <div style="display:flex;gap:8px"><button class="btn btn-ghost btn-sm" type="button" id="chat-new">New conversation</button><button class="btn btn-ghost btn-sm" type="button" id="chat-out">Sign out</button></div></div>
        <div class="chat-layout">
          <ul class="clist" id="clist" aria-label="Your conversations"></ul>
          <div>${inner}</div>
        </div>`;
    }

    function renderThread() {
      root().innerHTML = shell(`
        <div class="thread-box">
          <div class="thread-head"><strong id="thread-title"></strong><span class="small muted" id="thread-ref"></span></div>
          <div class="thread" id="thread" tabindex="0" aria-label="Messages" aria-live="polite"></div>
          <form class="composer" id="composer">
            <label class="sr" for="reply-text" style="position:absolute;left:-9999px">Your message</label>
            <textarea id="reply-text" rows="2" maxlength="4000" placeholder="Write a message…" required></textarea>
            <button class="btn btn-primary" type="submit">Send</button>
          </form>
        </div>`);
      paintList(); paintThread(false);
      $('#composer').addEventListener('submit', (e) => { e.preventDefault(); const ta = $('#reply-text'); const body = ta.value.trim(); if (!body) return; ta.value = ''; send(body, uuid()); });
      $('#reply-text').addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $('#composer').requestSubmit(); } });
    }

    async function send(body, token) {
      if (!current) return;
      let p = pending.find((x) => x.token === token);
      if (!p) { p = { token, body, at: new Date().toISOString(), state: 'sending' }; pending.push(p); } else p.state = 'sending';
      paintThread(false);
      try {
        const { data, error } = await sb.rpc('send_message', { p_conversation: current, p_body: body, p_token: token });
        if (error) throw error;
        if (!data || !data.id) throw new Error('No confirmation returned');
        pending = pending.filter((x) => x.token !== token);
        if (!msgs.some((m) => m.id === data.id)) msgs.push(data);
        paintThread(false); loadConversations().then(paintList).catch(() => {});
      } catch (er) { p.state = 'failed'; paintThread(false); toast(friendlyError(er)); }
    }

    async function render() {
      if (!sb) { gate('Private conversations need the site to be connected to its database, which has not been set up yet. Please use the contact form or a direct contact option.'); return; }
      await refreshUser();
      if (!isVerified(user)) { renderSignIn(); return; }
      root().innerHTML = '<p class="muted">Loading your conversations…</p>';
      try {
        await loadConversations();
        if (!convs.length) { current = null; msgs = []; await ensureShell(); renderNew(); return; }
        if (!current || !convs.some((c) => c.id === current)) current = convs[0].id;
        await loadMessages(); renderThread();
      } catch (er) { gate(esc(friendlyError(er))); }
    }
    async function ensureShell() { /* shell is built inside renderNew */ }

    async function poll() {
      if (!sb || !isVerified(user)) return;
      try {
        await loadConversations();
        if (visible && current && $('#thread')) { const before = msgs.length; await loadMessages(); if (msgs.length !== before) paintThread(true); paintList(); }
      } catch (e) { /* transient */ }
    }

    function startPolling() { stopPolling(); timer = setInterval(() => { if (!document.hidden) poll(); }, 8000); }
    function stopPolling() { clearInterval(timer); timer = null; }

    function wire() {
      root().addEventListener('click', async (e) => {
        const c = e.target.closest('[data-conv]');
        if (c) { current = c.dataset.conv; await loadMessages(); pending = []; renderThread(); return; }
        const r = e.target.closest('[data-retry]');
        if (r) { const p = pending.find((x) => x.token === r.dataset.retry); if (p) send(p.body, p.token); return; }
        if (e.target.id === 'chat-new') { renderNew(); paintList(); return; }
        if (e.target.id === 'chat-out') { await sb.auth.signOut(); user = null; convs = []; current = null; msgs = []; pending = []; stopPolling(); renderSignIn(); }
      });
    }

    return {
      init() { wire(); if (sb) { sb.auth.onAuthStateChange((evt) => { if (evt === 'SIGNED_IN' || evt === 'SIGNED_OUT' || evt === 'INITIAL_SESSION') { refreshUser().then(() => { if (visible) render(); if (isVerified(user)) startPolling(); }); } }); } },
      show() { visible = true; render(); if (sb) startPolling(); },
      hide() { visible = false; },
      renderSignInNote(note) { renderSignIn(note); },
    };
  })();

  /* ======================================================================
     6. ADMIN PORTAL
        #/admin/login        sign in (Supabase Auth, e-mail + password)
        #/admin/dashboard    real statistics
        #/admin/inquiries    contact + project inquiries
        #/admin/messages     private visitor conversations (reply here)
        #/admin/projects     add / edit / hide / reorder / delete portfolio projects
        #/admin/settings     contact + profile settings, change password
        #/admin/programme    Digital Skills Programme management
     (also reachable as /admin/login etc. when the host rewrites /admin/* to index.html)

     Authentication: Supabase Auth. Authorisation: enforced by the DATABASE —
     public.is_admin() and Row Level Security. This interface only hides things;
     it is never the lock. Every route re-checks is_admin() before drawing.
     ====================================================================== */

  const Admin = (function () {
    const main = () => $('#admin-main');
    const ic = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const PAGES = [
      ['dashboard', 'Dashboard', ic('<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>')],
      ['inquiries', 'Inquiries', ic('<path d="M4 4h16v13H8l-4 4z"/><path d="M8 9h8M8 13h5"/>')],
      ['messages', 'Messages', ic('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>')],
      ['projects', 'Projects', ic('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>')],
      ['programme', 'Programme', ic('<path d="M12 3l9 5-9 5-9-5z"/><path d="M7 11v5c0 1.2 2.2 3 5 3s5-1.800 5-3v-5"/>')],
      ['settings', 'Settings', ic('<circle cx="12" cy="12" r="3"/><path d="M19.400 15a1.700 1.700 0 0 0 .3 1.800l.1.1a2 2 0 1 1-2.800 2.800l-.1-.1a1.700 1.700 0 0 0-1.800-.3 1.700 1.700 0 0 0-1 1.500V21a2 2 0 1 1-4 0v-.1a1.700 1.700 0 0 0-1.100-1.500 1.700 1.700 0 0 0-1.800.3l-.1.1a2 2 0 1 1-2.800-2.800l.1-.1a1.700 1.700 0 0 0 .3-1.800 1.700 1.700 0 0 0-1.500-1H3a2 2 0 1 1 0-4h.1a1.700 1.700 0 0 0 1.500-1.100 1.700 1.700 0 0 0-.3-1.800l-.1-.1a2 2 0 1 1 2.800-2.800l.1.1a1.700 1.700 0 0 0 1.800.3H9a1.700 1.700 0 0 0 1-1.500V3a2 2 0 1 1 4 0v.1a1.700 1.700 0 0 0 1 1.500 1.700 1.700 0 0 0 1.800-.3l.1-.1a2 2 0 1 1 2.800 2.800l-.1.1a1.700 1.700 0 0 0-.3 1.800V9a1.700 1.700 0 0 0 1.500 1H21a2 2 0 1 1 0 4h-.1a1.700 1.700 0 0 0-1.500 1z"/>')],
    ];
    const TITLES = { dashboard: 'Dashboard', inquiries: 'Inquiries', messages: 'Private messages', projects: 'Portfolio projects', programme: 'Digital Skills Programme', settings: 'Settings' };
    const THUMBS = [['results', 'Results table'], ['school', 'School results'], ['admissions', 'Admission registers'], ['workbook', 'Excel workbook'], ['server', 'Server / hosting'], ['health', 'PC diagnostics']];
    const PSTATUS = ['proposed', 'concept', 'in-development', 'prototype', 'completed', 'completed-used', 'deployed'];

    let session = null, navSeq = 0, recovery = false, loginNote = null;
    let pollTimer = null, unreadTotal = 0, inqKey = 'contact', selConv = null, convMsgs = [], editing = null, wired = false, currentPage = '';
    const cache = { contact: [], project: [], convs: [], unread: {}, projects: [] };
    const filters = { contact: { q: '', status: '' }, project: { q: '', status: '' }, convs: { q: '', status: '' } };
    const INQ = { contact: 'contact_inquiries', project: 'project_inquiries' };

    const say = (html) => { main().innerHTML = html; };
    const notice = (msg) => `<div class="notice" style="margin:0" role="alert">${esc(msg)}</div>`;
    const num = (n) => (n === null || n === undefined ? '—' : Number(n).toLocaleString('en-NG'));
    const isAuthErr = (er) => /jwt|not authenticated|invalid refresh|refresh token|session.*(missing|expired)/i.test(String((er && er.message) || er || ''));
    function adminMsg(er) {
      if (isAuthErr(er)) return 'Your session has expired. Please sign in again.';
      const m = String((er && er.message) || '');
      if (er && (er.code === '23505' || /duplicate key/i.test(m))) return 'That web name (slug) is already used by another project.';
      if (/relation .* does not exist|could not find the table|schema cache/i.test(m)) return 'The database is missing the admin tables. Run the database setup script (PART 3) in the SQL Editor.';
      return friendlyError(er);
    }
    async function guardErr(er) {
      if (isAuthErr(er)) { try { await sb.auth.signOut(); } catch (e) { /* ignore */ } session = null; loginNote = 'Your session has expired. Please sign in again.'; go('login'); return true; }
      return false;
    }
    function go(p, s) {
      const h = '#/admin/' + p + (s ? '/' + s : '');
      if (location.hash === h) route(); else location.hash = h;
    }
    function stopPoll() { clearInterval(pollTimer); pollTimer = null; window.DSY.ownerTabs.forEach((x) => { if (x && x.stop) x.stop(); }); }

    /* ---------------- authentication ---------------- */

    async function authorised() {
      const { data } = await sb.auth.getSession();
      session = data && data.session ? data.session : null;
      if (!session) return false;
      const { data: ok, error } = await sb.rpc('is_admin');
      if (error) { if (isAuthErr(error)) { session = null; return false; } throw error; }
      if (ok !== true) { loginNote = 'The account you are signed in with is not an administrator. Sign in with the administrator account.'; session = null; return false; }
      return true;
    }

    function loginView() {
      const note = loginNote; loginNote = null;
      say(`<div class="od-login"><div class="panel">
        <p class="eyebrow">Admin portal</p><h1>Administrator sign-in</h1>
        <p class="muted">Authorised administrators only. Sign in with the administrator e-mail and your password.</p>
        <form id="ad-login" class="form" novalidate>
          <div class="field"><label for="ad-email">Email</label><input id="ad-email" type="email" autocomplete="username" maxlength="254" required></div>
          <div class="field"><label for="ad-pass">Password</label><input id="ad-pass" type="password" autocomplete="current-password" maxlength="200" required></div>
          <div class="form-foot"><button class="btn btn-primary" type="submit">Sign in</button><p class="status ${note ? 'bad' : ''}" id="ad-login-status" role="alert">${note ? esc(note) : ''}</p></div>
        </form>
        <p class="small" style="margin:18px 0 0"><button type="button" class="linklike" id="ad-forgot">Forgot password, or setting it for the first time?</button></p>
        <p class="small muted" style="margin:10px 0 0"><a href="#home">&larr; Back to the website</a></p>
      </div></div>`);
    }

    function recoveryView(msg) {
      say(`<div class="od-login"><div class="panel">
        <p class="eyebrow">Admin portal</p><h1>Choose a new password</h1>
        <p class="muted">Use at least 12 characters with letters and numbers. The password is sent straight to the secure authentication service and is never stored in this website.</p>
        <form id="ad-newpass" class="form" novalidate>
          <div class="field"><label for="np1">New password</label><input id="np1" type="password" autocomplete="new-password" maxlength="200" required></div>
          <div class="field"><label for="np2">Repeat new password</label><input id="np2" type="password" autocomplete="new-password" maxlength="200" required></div>
          <div class="form-foot"><button class="btn btn-primary" type="submit">Save password</button><p class="status ${msg ? 'bad' : ''}" id="np-status" role="alert">${msg ? esc(msg) : ''}</p></div>
        </form></div></div>`);
    }

    function passwordProblem(a, b) {
      if (a.length < 12) return 'Use at least 12 characters.';
      if (!/[A-Za-z]/.test(a) || !/[0-9]/.test(a)) return 'Include both letters and numbers.';
      if (a !== b) return 'The two passwords do not match.';
      return '';
    }

    /* ---------------- shell ---------------- */

    function shell(active) {
      const email = (session && session.user && session.user.email) || '';
      say(`<div class="ad-shell">
        <aside class="ad-side" aria-label="Admin portal navigation">
          <div class="ad-who"><span class="ad-av" aria-hidden="true">${esc(email.charAt(0).toUpperCase() || 'A')}</span><div><b>Administrator</b><small title="${esc(email)}">${esc(email)}</small></div></div>
          <nav class="ad-nav" aria-label="Admin sections">
            ${PAGES.map(([k, l, i]) => `<a href="#/admin/${k}" ${k === active ? 'aria-current="page"' : ''}>${i}<span>${l}</span>${k === 'messages' ? `<i class="ad-count" id="ad-unread" ${unreadTotal ? '' : 'hidden'}>${unreadTotal}</i>` : ''}</a>`).join('')}
          </nav>
          <div class="ad-side-foot"><a class="btn btn-ghost btn-sm" href="#home">View website</a><button type="button" class="btn btn-ghost btn-sm" id="ad-out">Sign out</button></div>
        </aside>
        <section class="ad-main">
          <header class="ad-top"><div><p class="eyebrow">Admin portal</p><h1 id="ad-title">${esc(TITLES[active] || '')}</h1></div><div class="item-actions"><button class="btn btn-ghost btn-sm" id="ad-refresh" type="button">Refresh</button></div></header>
          <div id="ad-content" tabindex="-1"></div>
        </section></div>`);
    }

    async function refreshUnread() {
      try {
        const { count, error } = await sb.from('messages').select('id', { count: 'exact', head: true }).eq('sender_role', 'visitor').is('read_at', null);
        if (error) return;
        unreadTotal = count || 0;
        const el = $('#ad-unread'); if (el) { el.textContent = String(unreadTotal); el.hidden = !unreadTotal; }
      } catch (e) { /* transient */ }
    }

    /* ---------------- entry point (called by the router) ---------------- */

    async function show(p, sub) {
      const seq = ++navSeq; const live = () => seq === navSeq;
      stopPoll();
      if (!sb) { say('<div class="od-login"><div class="panel"><h1>Admin portal</h1><p>The site is not connected to the database yet, so the admin portal is unavailable. Add your project URL and anon key at the top of the script and run the database setup script.</p><p><a href="#home">&larr; Back to the website</a></p></div></div>'); return; }
      try {
        if (p === 'login') {
          if (recovery) { recoveryView(); return; }
          const ok = await authorised(); if (!live()) return;
          if (ok) { go('dashboard'); return; }
          loginView(); return;
        }
        const ok = await authorised(); if (!live()) return;
        if (!ok) { go('login'); return; }
        currentPage = p;
        shell(p);
        const c = $('#ad-content'); c.innerHTML = '<p class="muted">Loading…</p>';
        refreshUnread();
        try { await PAGE[p](c, sub, live); }
        catch (er) { if (!live()) return; if (await guardErr(er)) return; c.innerHTML = notice(adminMsg(er)); }
      } catch (er) {
        if (!live()) return;
        if (await guardErr(er)) return;
        say(`<div class="od-login"><div class="panel"><h1>Admin portal</h1>${notice(adminMsg(er))}<p style="margin-top:16px"><button class="btn btn-primary" type="button" id="ad-retry">Try again</button></p></div></div>`);
      }
    }

    /* ---------------- DASHBOARD ---------------- */

    const dayLabel = (d) => { try { return new Date(d + 'T00:00:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); } catch (e) { return d; } };

    function activityChart(a) {
      if (!a || !a.length) return '<p class="muted small">The activity chart appears once PART 3 of the database setup script has been run.</p>';
      const max = Math.max(1, ...a.map((d) => d.contact + d.project + d.messages));
      const seg = (cls, n) => `<i class="${cls}" style="height:${((n / max) * 100).toFixed(1)}%${n ? ';min-height:3px' : ''}"></i>`;
      const total = a.reduce((s, d) => s + d.contact + d.project + d.messages, 0);
      return `<div class="ad-chart" role="img" aria-label="Contact inquiries, project inquiries and visitor messages received per day over the last 14 days: ${total} in total">
        ${a.map((d) => `<div class="ad-col" title="${esc(dayLabel(d.day))}: ${d.contact} contact, ${d.project} project, ${d.messages} messages"><div class="ad-bars">${seg('b-c', d.contact)}${seg('b-p', d.project)}${seg('b-m', d.messages)}</div><span>${esc(dayLabel(d.day))}</span></div>`).join('')}</div>
        <ul class="ad-legend"><li><i class="b-c"></i>Contact inquiries</li><li><i class="b-p"></i>Project inquiries</li><li><i class="b-m"></i>Visitor messages</li><li class="muted">${total} in the last 14 days</li></ul>`;
    }

    function breakdown(title, o, keys) {
      if (!o) return '';
      const t = Math.max(1, o.total || 0);
      return `<div class="ad-card"><h3>${esc(title)}</h3><ul class="ad-break">${keys.map((k) => `<li><span>${esc(k)}</span><span class="bar"><i style="width:${(((o[k] || 0) / t) * 100).toFixed(1)}%"></i></span><b>${num(o[k] || 0)}</b></li>`).join('')}</ul></div>`;
    }

    async function pageDashboard(c, sub, live) {
      let st, partial = false;
      const r = await sb.rpc('admin_dashboard_stats');
      if (!r.error) st = r.data;
      else {
        if (isAuthErr(r.error)) throw r.error;
        const o = await sb.rpc('admin_overview'); if (o.error) throw o.error;
        const d = o.data; partial = true;
        st = { contact: { total: d.total_contact, new: d.new_contact }, project: { total: d.total_project, new: d.new_project }, conversations: { open: d.open_conversations }, messages: { unread: d.unread_messages }, projects: null, activity: [] };
      }
      const [lc, lp, lv] = await Promise.all([
        sb.from('contact_inquiries').select('*').order('created_at', { ascending: false }).limit(5),
        sb.from('project_inquiries').select('*').order('created_at', { ascending: false }).limit(5),
        sb.from('conversations').select('*').order('last_message_at', { ascending: false }).limit(5),
      ]);
      if (!live()) return;
      unreadTotal = (st.messages && st.messages.unread) || 0; const bd = $('#ad-unread'); if (bd) { bd.textContent = String(unreadTotal); bd.hidden = !unreadTotal; }
      const card = (href, n, label, sub2) => `<a class="ad-stat" href="${href}"><b>${num(n)}</b><span>${esc(label)}</span><small>${esc(sub2 || '')}</small></a>`;
      const row = (r2, kind) => `<li><a href="#/admin/inquiries/${kind}"><strong>${esc(kind === 'contact' ? r2.subject : labelOf(PROJECT_CATEGORIES, r2.category))}</strong> <span class="badge ${esc(r2.status)}">${esc(r2.status)}</span><br><span class="small muted">${esc(r2.name)} · ${esc(fmtDate(r2.created_at))} · ${esc(r2.reference)}</span></a></li>`;
      const conv = (x) => `<li><a href="#/admin/messages/${esc(x.id)}"><strong>${esc(x.subject)}</strong> <span class="badge ${esc(x.status)}">${esc(x.status)}</span><br><span class="small muted">${esc(x.visitor_name)} · ${esc(fmtDate(x.last_message_at))}</span></a></li>`;
      c.innerHTML = `
        ${partial ? '<div class="notice" style="margin:0 0 18px">Showing the basic statistics only. Run PART 3 of the database setup script to add project counts and the activity chart.</div>' : ''}
        <div class="ad-stats">
          ${card('#/admin/inquiries/contact', st.contact.new, 'New contact inquiries', 'of ' + num(st.contact.total) + ' total')}
          ${card('#/admin/inquiries/project', st.project.new, 'New project inquiries', 'of ' + num(st.project.total) + ' total')}
          ${card('#/admin/messages', st.messages.unread, 'Unread visitor messages', st.messages.total !== undefined ? num(st.messages.total) + (st.messages.total === 1 ? ' message' : ' messages') + ' in all' : '')}
          ${card('#/admin/messages', st.conversations.open, 'Open conversations', st.conversations.total !== undefined ? 'of ' + num(st.conversations.total) + ' total' : '')}
          ${card('#/admin/projects', st.projects ? st.projects.published : null, 'Published projects', st.projects ? num(st.projects.total) + ' in total · ' + num(st.projects.hidden) + ' hidden' : '')}
          ${card('#/admin/projects', st.projects ? st.projects.completed : null, 'Completed projects', 'completed, completed and used, deployed')}
          ${card('#/admin/inquiries/contact', st.contact.last_7_days, 'Contact inquiries, last 7 days', '')}
          ${card('#/admin/inquiries/project', st.project.last_7_days, 'Project inquiries, last 7 days', '')}
        </div>
        <div class="ad-grid2">
          <div class="ad-card"><h3>Activity, last 14 days</h3>${activityChart(st.activity)}</div>
          <div class="ad-card-stack">${breakdown('Contact inquiries by status', st.contact.read !== undefined ? st.contact : null, ['new', 'read', 'replied', 'archived'])}${breakdown('Project inquiries by status', st.project.read !== undefined ? st.project : null, ['new', 'read', 'replied', 'archived'])}</div>
        </div>
        <div class="ad-grid3">
          <div class="ad-card"><h3>Latest contact inquiries</h3><ul class="ad-list">${(lc.data || []).map((x) => row(x, 'contact')).join('') || '<li class="muted">None yet.</li>'}</ul></div>
          <div class="ad-card"><h3>Latest project inquiries</h3><ul class="ad-list">${(lp.data || []).map((x) => row(x, 'project')).join('') || '<li class="muted">None yet.</li>'}</ul></div>
          <div class="ad-card"><h3>Latest conversations</h3><ul class="ad-list">${(lv.data || []).map(conv).join('') || '<li class="muted">None yet.</li>'}</ul></div>
        </div>`;
    }

    /* ---------------- INQUIRIES ---------------- */

    async function loadInquiries(key) {
      const { data, error } = await sb.from(INQ[key]).select('*').order('created_at', { ascending: false }).limit(500);
      if (error) throw error; cache[key] = data || [];
    }

    function inquiryHtml(r, key) {
      const isC = key === 'contact';
      const dl = isC
        ? [['Name', r.name], ['Email', r.email], ['Organization', r.organization || '—'], ['Category', labelOf(INQUIRY_CATEGORIES, r.category)], ['Message', r.message]]
        : [['Name', r.name], ['Email', r.email], ['Organization', r.organization || '—'], ['Category', labelOf(PROJECT_CATEGORIES, r.category)], ['Problem', r.problem], ['Desired features', r.features], ['Timeline', labelOf(TIMELINES, r.timeline)], ['Budget', r.budget || '—'], ['Details', r.details || '—']];
      const title = isC ? r.subject : `${labelOf(PROJECT_CATEGORIES, r.category)} — ${r.name}`;
      const subj = encodeURIComponent('Re: ' + (isC ? r.subject : 'Your project inquiry') + ' [' + r.reference + ']');
      return `<details class="item" data-key="${key}" data-id="${esc(r.id)}" data-status="${esc(r.status)}">
        <summary><span class="i-title">${esc(title)}</span><span class="i-side"><span class="badge ${esc(r.status)}">${esc(r.status)}</span></span>
          <span class="i-sub">${esc(r.name)} · ${esc(r.email)} · ${esc(fmtDate(r.created_at))} · ${esc(r.reference)}</span></summary>
        <div class="item-body"><dl>${dl.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
          <div class="item-actions">
            <a class="btn btn-primary btn-sm" href="mailto:${esc(r.email)}?subject=${subj}">Reply by email</a>
            <label class="small muted" for="st-${esc(r.id)}">Status</label>
            <select id="st-${esc(r.id)}" data-act="status">${['new', 'read', 'replied', 'archived'].map((s) => `<option ${s === r.status ? 'selected' : ''}>${s}</option>`).join('')}</select>
            <button class="btn btn-ghost btn-sm" type="button" data-act="archive">Archive</button>
            <button class="btn btn-danger btn-sm" type="button" data-act="delete">Delete</button>
          </div></div></details>`;
    }

    function renderInquiries() {
      const key = inqKey, f = filters[key]; const host = $('#ad-inq'); if (!host) return;
      const rows = cache[key].filter((r) => (!f.status || r.status === f.status) && (!f.q || JSON.stringify(r).toLowerCase().includes(f.q.toLowerCase())));
      host.innerHTML = `
        <div class="toolbar">
          <input type="search" id="ad-q" placeholder="Search name, email, subject, reference…" value="${esc(f.q)}" aria-label="Search">
          <select id="ad-st" aria-label="Filter by status"><option value="">All statuses</option>${['new', 'read', 'replied', 'archived'].map((s) => `<option ${f.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
        </div>
        <p class="small muted">${rows.length} of ${cache[key].length} shown</p>
        <div class="items">${rows.map((r) => inquiryHtml(r, key)).join('') || '<div class="empty">Nothing to show.</div>'}</div>`;
    }

    async function pageInquiries(c, sub, live) {
      inqKey = sub === 'project' ? 'project' : 'contact';
      c.innerHTML = `<div class="od-tabs" role="navigation" aria-label="Inquiry type">
          <a href="#/admin/inquiries/contact" class="ad-tab" ${inqKey === 'contact' ? 'aria-current="page"' : ''}>Contact inquiries</a>
          <a href="#/admin/inquiries/project" class="ad-tab" ${inqKey === 'project' ? 'aria-current="page"' : ''}>Project inquiries</a></div>
        <div id="ad-inq"><p class="muted">Loading…</p></div>`;
      await loadInquiries(inqKey); if (!live()) return;
      renderInquiries();
    }

    async function setStatus(table, id, status) {
      const { data, error } = await sb.from(table).update({ status }).eq('id', id).select('id');
      if (error) throw error; if (!data || !data.length) throw new Error('forbidden');
    }

    async function onInquiryAction(el, act) {
      const item = el.closest('.item'); const key = item.dataset.key; const id = item.dataset.id; const table = INQ[key];
      const rec = cache[key].find((r) => r.id === id);
      try {
        if (act === 'status' || act === 'archive') {
          const status = act === 'archive' ? 'archived' : el.value;
          await setStatus(table, id, status); rec.status = status; renderInquiries(); toast('Status updated.');
        } else if (act === 'delete') {
          if (!confirm('Delete this inquiry permanently? This cannot be undone.')) return;
          const { data, error } = await sb.from(table).delete().eq('id', id).select('id');
          if (error) throw error; if (!data || !data.length) throw new Error('forbidden');
          cache[key] = cache[key].filter((r) => r.id !== id); renderInquiries(); toast('Inquiry deleted.');
        }
      } catch (er) { if (!(await guardErr(er))) toast(adminMsg(er)); }
    }

    /* ---------------- MESSAGES (private conversations) ---------------- */

    async function loadConvs() {
      const { data, error } = await sb.from('conversations').select('*').order('last_message_at', { ascending: false }).limit(500);
      if (error) throw error; cache.convs = data || [];
      const u = await sb.from('messages').select('conversation_id').eq('sender_role', 'visitor').is('read_at', null);
      cache.unread = {}; (u.data || []).forEach((r) => { cache.unread[r.conversation_id] = (cache.unread[r.conversation_id] || 0) + 1; });
      unreadTotal = Object.values(cache.unread).reduce((a, b) => a + b, 0);
      const el = $('#ad-unread'); if (el) { el.textContent = String(unreadTotal); el.hidden = !unreadTotal; }
    }

    function convListHtml() {
      const f = filters.convs;
      const rows = cache.convs.filter((c) => (!f.status || c.status === f.status) && (!f.q || (c.subject + ' ' + c.visitor_name + ' ' + c.visitor_email + ' ' + c.reference).toLowerCase().includes(f.q.toLowerCase())));
      return rows.map((c) => `<li><button type="button" data-oc="${esc(c.id)}" ${c.id === selConv ? 'aria-current="true"' : ''}>
        <span class="c-sub">${esc(c.subject)}${cache.unread[c.id] ? `<span class="unread-dot" aria-label="${cache.unread[c.id]} unread">${cache.unread[c.id]}</span>` : ''}</span>
        <span class="c-meta">${esc(c.visitor_name)} · ${esc(fmtDate(c.last_message_at))}</span></button></li>`).join('') || '<li class="empty">No conversations.</li>';
    }

    const threadHtml = () => convMsgs.map((m) => {
      const mine = m.sender_role === 'owner';
      return `<div class="bubble ${mine ? 'mine' : 'theirs'}"><strong class="small" style="display:block;opacity:.8">${mine ? 'You' : 'Visitor'}</strong>${esc(m.body)}<time datetime="${esc(m.created_at)}">${esc(fmtDate(m.created_at))}</time></div>`;
    }).join('') || '<div class="empty">No messages.</div>';

    function renderConvs() {
      const f = filters.convs; const host = $('#ad-msgs'); if (!host) return;
      host.innerHTML = `
        <div class="toolbar">
          <input type="search" id="ac-q" placeholder="Search conversations…" value="${esc(f.q)}" aria-label="Search conversations">
          <select id="ac-st" aria-label="Filter by status"><option value="">All statuses</option>${['open', 'closed', 'archived'].map((s) => `<option ${f.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
        </div>
        <div class="od-chat">
          <ul class="clist" id="ac-list" aria-label="Conversations">${convListHtml()}</ul>
          <div id="ac-view">${selConv ? '' : '<div class="empty">Select a conversation to read it and reply.</div>'}</div>
        </div>`;
      if (selConv) renderConvView();
    }

    function renderConvView() {
      const c = cache.convs.find((x) => x.id === selConv); const v = $('#ac-view'); if (!c || !v) return;
      v.innerHTML = `
        <div class="thread-box">
          <div class="thread-head"><div><strong>${esc(c.subject)}</strong><br><span class="small muted">${esc(c.visitor_name)} · <a href="mailto:${esc(c.visitor_email)}">${esc(c.visitor_email)}</a> · ${esc(c.reference)}</span></div>
            <div class="item-actions"><select id="ac-status" aria-label="Conversation status">${['open', 'closed', 'archived'].map((s) => `<option ${s === c.status ? 'selected' : ''}>${s}</option>`).join('')}</select>
            <button class="btn btn-danger btn-sm" type="button" id="ac-del">Delete</button></div></div>
          <div class="thread" id="ac-thread" tabindex="0" aria-label="Messages">${threadHtml()}</div>
          <form class="composer" id="ac-form"><label for="ac-text" style="position:absolute;left:-9999px">Reply</label><textarea id="ac-text" rows="2" maxlength="4000" placeholder="Write a reply… (Ctrl+Enter to send)" required></textarea><button class="btn btn-primary" type="submit">Send reply</button></form>
        </div>`;
      const t = $('#ac-thread'); t.scrollTop = t.scrollHeight;
    }

    async function openConv(id) {
      selConv = id;
      const { data, error } = await sb.from('messages').select('*').eq('conversation_id', id).order('created_at', { ascending: true });
      if (error) throw error; convMsgs = data || [];
      if (convMsgs.some((m) => m.sender_role === 'visitor' && !m.read_at)) { await sb.rpc('mark_read', { p_conversation: id }); delete cache.unread[id]; unreadTotal = Object.values(cache.unread).reduce((a, b) => a + b, 0); const el = $('#ad-unread'); if (el) { el.textContent = String(unreadTotal); el.hidden = !unreadTotal; } }
      const l = $('#ac-list'); if (l) l.innerHTML = convListHtml(); renderConvView();
    }

    async function pollConvs() {
      try {
        await loadConvs(); const l = $('#ac-list'); if (l) l.innerHTML = convListHtml();
        if (selConv && $('#ac-thread')) {
          const { data } = await sb.from('messages').select('*').eq('conversation_id', selConv).order('created_at', { ascending: true });
          if (data && data.length !== convMsgs.length) {
            convMsgs = data; const t = $('#ac-thread'); const bottom = t.scrollHeight - t.scrollTop - t.clientHeight < 60;
            t.innerHTML = threadHtml(); if (bottom) t.scrollTop = t.scrollHeight;
            if (data.some((m) => m.sender_role === 'visitor' && !m.read_at)) await sb.rpc('mark_read', { p_conversation: selConv });
          }
        }
      } catch (e) { /* transient */ }
    }

    async function sendReply(body) {
      const token = uuid(); const b = $('#ac-form button'); if (b) b.disabled = true;
      try {
        const { data, error } = await sb.rpc('send_message', { p_conversation: selConv, p_body: body, p_token: token });
        if (error) throw error; if (!data || !data.id) throw new Error('No confirmation returned');
        convMsgs.push(data); const t = $('#ac-thread'); t.innerHTML = threadHtml(); t.scrollTop = t.scrollHeight; $('#ac-text').value = '';
        const c = cache.convs.find((x) => x.id === selConv); if (c) c.last_message_at = data.created_at; $('#ac-list').innerHTML = convListHtml();
        toast('Reply sent.');
      } catch (er) { if (!(await guardErr(er))) toast(adminMsg(er)); } finally { if (b) b.disabled = false; }
    }

    async function pageMessages(c, sub, live) {
      c.innerHTML = '<div id="ad-msgs"><p class="muted">Loading…</p></div>';
      selConv = /^[0-9a-f-]{36}$/i.test(sub || '') ? sub : null; convMsgs = [];
      await loadConvs(); if (!live()) return;
      if (selConv && !cache.convs.some((x) => x.id === selConv)) selConv = null;
      renderConvs();
      if (selConv) await openConv(selConv);
      pollTimer = setInterval(() => { if (!document.hidden) pollConvs(); }, 10000);
    }

    /* ---------------- PROJECTS ---------------- */

    const slugify = (s) => String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
    const lines = (s) => String(s || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
    const metricsToText = (m) => (Array.isArray(m) ? m : []).map((x) => [x.label, x.value, x.suffix || ''].filter((v, i) => i < 2 || v !== '').join(' | ')).join('\n');

    function parseMetrics(text) {
      const out = [];
      for (const ln of lines(text)) {
        const parts = ln.split('|').map((x) => x.trim());
        const label = parts[0], value = Number(parts[1]);
        if (!label || label.length > 80 || parts[1] === undefined || parts[1] === '' || !isFinite(value) || value < 0) return { error: `Figure "${ln}" must look like: Label | number (and optionally | suffix such as +).` };
        const m = { label, value }; if (parts[2]) m.suffix = parts[2].slice(0, 6); out.push(m);
      }
      if (out.length > 8) return { error: 'Use at most 8 figures.' };
      return { value: out };
    }

    function collectProject(form) {
      const g = (n) => (form.elements[n] ? form.elements[n].value : '');
      return {
        name: g('name').trim(), slug: g('slug').trim().toLowerCase(), category: g('category').trim(), status: g('status'), thumb: g('thumb'),
        summary: g('summary').trim(), description: String(g('description')).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean),
        highlights: lines(g('highlights')), stack: Array.from(new Set(String(g('stack')).split(/[,\n]/).map((x) => x.trim()).filter(Boolean))),
        practical: g('practical').trim() || null, note: g('note').trim() || null, metricsText: g('metrics'),
        sort_order: parseInt(g('sort_order'), 10), published: form.elements.published.checked,
      };
    }

    function validateProject(v) {
      const e = {};
      if (v.name.length < 2 || v.name.length > 160) e.name = 'Enter a name (2–160 characters).';
      if (!/^[a-z0-9-]{2,80}$/.test(v.slug)) e.slug = 'Use 2–80 lowercase letters, numbers and hyphens.';
      if (v.category.length < 2 || v.category.length > 80) e.category = 'Enter a category (2–80 characters).';
      if (PSTATUS.indexOf(v.status) < 0) e.status = 'Choose a status.';
      if (v.summary.length < 10 || v.summary.length > 600) e.summary = 'The summary needs 10–600 characters.';
      if (v.description.length > 10) e.description = 'Use at most 10 paragraphs.';
      if (v.highlights.length > 20 || v.highlights.some((h) => h.length > 200)) e.highlights = 'Use at most 20 lines of up to 200 characters.';
      if (v.stack.length > 20 || v.stack.some((s) => s.length > 40)) e.stack = 'Use at most 20 technologies of up to 40 characters.';
      if (v.practical && v.practical.length > 600) e.practical = 'Keep this under 600 characters.';
      if (v.note && v.note.length > 600) e.note = 'Keep this under 600 characters.';
      const m = parseMetrics(v.metricsText); if (m.error) e.metrics = m.error;
      if (!isFinite(v.sort_order)) e.sort_order = 'Enter a whole number.';
      return { e, metrics: m.value || [] };
    }

    const sortedProjects = () => cache.projects.slice().sort((a, b) => (a.sort_order - b.sort_order) || String(a.created_at).localeCompare(String(b.created_at)));

    function projectRow(p, i, n) {
      return `<article class="ad-proj" data-pid="${esc(p.id)}">
        <div class="ad-proj-main">
          <div class="pmeta"><span class="pcat">${esc(p.category)}</span><span class="badge s-${esc(p.status)}">${esc(STATUS_LABELS[p.status] || p.status)}</span><span class="badge ${p.published ? 'replied' : 'archived'}">${p.published ? 'Published' : 'Hidden'}</span></div>
          <h3>${esc(p.name)}</h3><p class="small muted" style="margin:0 0 4px">${esc(p.summary)}</p>
          <p class="small muted" style="margin:0">/${esc(p.slug)} · order ${esc(p.sort_order)}${(p.stack || []).length ? ' · ' + esc(p.stack.join(', ')) : ''}</p>
        </div>
        <div class="item-actions">
          <button class="btn btn-ghost btn-sm" type="button" data-pa="up" ${i === 0 ? 'disabled' : ''} aria-label="Move ${esc(p.name)} up">Up</button>
          <button class="btn btn-ghost btn-sm" type="button" data-pa="down" ${i === n - 1 ? 'disabled' : ''} aria-label="Move ${esc(p.name)} down">Down</button>
          <button class="btn btn-primary btn-sm" type="button" data-pa="edit">Edit</button>
          <button class="btn btn-ghost btn-sm" type="button" data-pa="toggle">${p.published ? 'Hide' : 'Publish'}</button>
          <button class="btn btn-danger btn-sm" type="button" data-pa="delete">Delete</button>
        </div></article>`;
    }

    function renderProjectList() {
      const host = $('#ad-proj'); if (!host) return; editing = null;
      const list = sortedProjects();
      host.innerHTML = `
        <div class="toolbar" style="justify-content:space-between;align-items:center"><p class="small muted" style="margin:0">${list.length} project${list.length === 1 ? '' : 's'} · ${list.filter((p) => p.published).length} published. Visitors only see published projects, in the order shown here.</p>
          <button class="btn btn-primary btn-sm" type="button" data-pa="new">+ Add project</button></div>
        <div class="items">${list.map((p, i) => projectRow(p, i, list.length)).join('') || '<div class="empty">No projects yet. Add your first project.</div>'}</div>`;
    }

    function fld(id, label, control, hint, err) {
      return `<div class="field"><label for="${id}">${label}${hint ? ` <span class="opt">(${hint})</span>` : ''}</label>${control}<p class="err" id="${id}-err" role="alert">${err || ''}</p></div>`;
    }

    function renderProjectForm(p) {
      const host = $('#ad-proj'); if (!host) return;
      const isNew = !p.id;
      host.innerHTML = `
        <p style="margin:0 0 14px"><button class="btn btn-ghost btn-sm" type="button" data-pa="back">&larr; Back to all projects</button></p>
        <form id="pj-form" class="form ad-form" novalidate>
          <h2 style="font-size:1.5rem">${isNew ? 'Add a project' : 'Edit project'}</h2>
          <div class="row2">
            ${fld('pj-name', 'Project name', `<input id="pj-name" name="name" maxlength="160" required value="${esc(p.name)}">`)}
            ${fld('pj-slug', 'Web name (slug)', `<input id="pj-slug" name="slug" maxlength="80" required value="${esc(p.slug)}">`, 'letters, numbers, hyphens')}
          </div>
          <div class="row2">
            ${fld('pj-category', 'Category', `<input id="pj-category" name="category" maxlength="80" required value="${esc(p.category)}">`, 'e.g. Academic management')}
            ${fld('pj-status', 'Status', `<select id="pj-status" name="status">${PSTATUS.map((s) => `<option value="${s}" ${s === p.status ? 'selected' : ''}>${esc(STATUS_LABELS[s] || s)}</option>`).join('')}</select>`)}
          </div>
          ${fld('pj-summary', 'Short summary', `<textarea id="pj-summary" name="summary" rows="3" maxlength="600" required>${esc(p.summary)}</textarea>`, 'shown on the project card')}
          ${fld('pj-description', 'Full description', `<textarea id="pj-description" name="description" rows="6" maxlength="6000">${esc((p.description || []).join('\n\n'))}</textarea>`, 'separate paragraphs with a blank line')}
          ${fld('pj-highlights', 'Focus areas / highlights', `<textarea id="pj-highlights" name="highlights" rows="4" maxlength="4000">${esc((p.highlights || []).join('\n'))}</textarea>`, 'one per line')}
          ${fld('pj-practical', 'Practical application', `<textarea id="pj-practical" name="practical" rows="2" maxlength="600">${esc(p.practical || '')}</textarea>`, 'how it is used in real life')}
          <div class="row2">
            ${fld('pj-stack', 'Technology stack', `<input id="pj-stack" name="stack" maxlength="600" value="${esc((p.stack || []).join(', '))}">`, 'comma separated; only verified technologies')}
            ${fld('pj-thumb', 'Card illustration', `<select id="pj-thumb" name="thumb">${THUMBS.map(([v, l]) => `<option value="${v}" ${v === p.thumb ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`)}
          </div>
          ${fld('pj-metrics', 'Figures for Project Analysis', `<textarea id="pj-metrics" name="metrics" rows="3" maxlength="800" placeholder="User roles | 4">${esc(metricsToText(p.metrics))}</textarea>`, 'one per line: Label | number | optional suffix')}
          ${fld('pj-note', 'Please-note caveat', `<textarea id="pj-note" name="note" rows="2" maxlength="600">${esc(p.note || '')}</textarea>`, 'optional')}
          <div class="row2">
            ${fld('pj-order', 'Display order', `<input id="pj-order" name="sort_order" type="number" step="1" value="${esc(p.sort_order)}">`, 'smaller shows first')}
            <div class="field"><label class="chk"><input type="checkbox" name="published" ${p.published ? 'checked' : ''}> Published (visible to visitors)</label></div>
          </div>
          <div class="form-foot"><button class="btn btn-primary" type="submit">${isNew ? 'Add project' : 'Save changes'}</button><button class="btn btn-ghost" type="button" data-pa="back">Cancel</button><p class="status" id="pj-status-msg" role="status" aria-live="polite"></p></div>
        </form>`;
      const nameEl = $('#pj-name'), slugEl = $('#pj-slug'); let slugTouched = !isNew;
      slugEl.addEventListener('input', () => { slugTouched = true; });
      nameEl.addEventListener('input', () => { if (!slugTouched) slugEl.value = slugify(nameEl.value); });
      nameEl.focus();
    }

    async function loadProjectsAdmin() {
      const { data, error } = await sb.from('portfolio_projects').select('*').order('sort_order').order('created_at');
      if (error) throw error; cache.projects = data || [];
    }

    async function saveProject(form) {
      const v = collectProject(form); const { e, metrics } = validateProject(v);
      $$('.err', form).forEach((p2) => { p2.textContent = ''; });
      const keys = { name: 'pj-name', slug: 'pj-slug', category: 'pj-category', status: 'pj-status', summary: 'pj-summary', description: 'pj-description', highlights: 'pj-highlights', stack: 'pj-stack', practical: 'pj-practical', note: 'pj-note', metrics: 'pj-metrics', sort_order: 'pj-order' };
      const bad = Object.keys(e); const st = $('#pj-status-msg');
      if (bad.length) { bad.forEach((k) => { const el = document.getElementById(keys[k] + '-err'); if (el) el.textContent = e[k]; }); st.className = 'status bad'; st.textContent = 'Please correct the highlighted fields.'; const f = document.getElementById(keys[bad[0]]); if (f) f.focus(); return; }
      const payload = { name: v.name, slug: v.slug, category: v.category, status: v.status, thumb: v.thumb, summary: v.summary, description: v.description, highlights: v.highlights, stack: v.stack, practical: v.practical, note: v.note, metrics, sort_order: v.sort_order, published: v.published };
      const b = $('button[type=submit]', form); b.disabled = true; st.className = 'status'; st.textContent = 'Saving…';
      try {
        const q = editing && editing.id ? sb.from('portfolio_projects').update(payload).eq('id', editing.id) : sb.from('portfolio_projects').insert(payload);
        const { data, error } = await q.select('*'); if (error) throw error;
        if (!data || data.length !== 1) throw new Error('forbidden');
        await loadProjectsAdmin(); renderProjectList(); toast(editing && editing.id ? 'Project saved.' : 'Project added.'); loadProjects();
      } catch (er) { if (await guardErr(er)) return; st.className = 'status bad'; st.textContent = adminMsg(er); b.disabled = false; }
    }

    async function reorder(id, dir) {
      const list = sortedProjects(); const i = list.findIndex((p) => p.id === id); const j = i + (dir === 'up' ? -1 : 1);
      if (i < 0 || j < 0 || j >= list.length) return;
      const t = list[i]; list[i] = list[j]; list[j] = t;
      const changes = list.map((p, k) => ({ p, order: (k + 1) * 10 })).filter((x) => x.p.sort_order !== x.order);
      const res = await Promise.all(changes.map((x) => sb.from('portfolio_projects').update({ sort_order: x.order }).eq('id', x.p.id).select('id')));
      const fail = res.find((r) => r.error || !r.data || !r.data.length); if (fail) throw fail.error || new Error('forbidden');
      await loadProjectsAdmin(); renderProjectList(); loadProjects();
    }

    async function onProjectAction(act, el) {
      const art = el.closest('[data-pid]'); const id = art && art.dataset.pid; const p = cache.projects.find((x) => x.id === id);
      try {
        if (act === 'new') { editing = { id: null }; renderProjectForm({ name: '', slug: '', category: '', status: 'in-development', thumb: 'results', summary: '', description: [], highlights: [], stack: [], practical: '', note: '', metrics: [], sort_order: (cache.projects.reduce((m, x) => Math.max(m, x.sort_order), 0) || 0) + 10, published: true }); }
        else if (act === 'back') renderProjectList();
        else if (act === 'edit' && p) { editing = { id: p.id }; renderProjectForm(p); }
        else if ((act === 'up' || act === 'down') && p) await reorder(p.id, act);
        else if (act === 'toggle' && p) {
          const { data, error } = await sb.from('portfolio_projects').update({ published: !p.published }).eq('id', p.id).select('id'); if (error) throw error; if (!data || !data.length) throw new Error('forbidden');
          p.published = !p.published; renderProjectList(); toast(p.published ? 'Project published.' : 'Project hidden.'); loadProjects();
        } else if (act === 'delete' && p) {
          if (!confirm('Delete "' + p.name + '" permanently? This cannot be undone. (Use Hide to keep it but remove it from the website.)')) return;
          const { data, error } = await sb.from('portfolio_projects').delete().eq('id', p.id).select('id'); if (error) throw error; if (!data || !data.length) throw new Error('forbidden');
          cache.projects = cache.projects.filter((x) => x.id !== p.id); renderProjectList(); toast('Project deleted.'); loadProjects();
        }
      } catch (er) { if (!(await guardErr(er))) toast(adminMsg(er)); }
    }

    async function pageProjects(c, sub, live) {
      c.innerHTML = '<div id="ad-proj"><p class="muted">Loading…</p></div>';
      await loadProjectsAdmin(); if (!live()) return;
      renderProjectList();
    }

    /* ---------------- SETTINGS ---------------- */

    async function pageSettings(c, sub, live) {
      const { data, error } = await sb.from('site_settings').select('*').eq('id', 1).maybeSingle(); if (error) throw error;
      if (!live()) return;
      const s = data || {}; const hasProfile = 'availability_enabled' in s;
      const email = (session && session.user && session.user.email) || '';
      c.innerHTML = `
        <div class="ad-grid2 ad-settings">
          <form id="set-form" class="form ad-card" novalidate>
            <h3>Website contact and profile</h3>
            <p class="muted small">These appear in the public Contact section, the footer and the hero. Leave a contact field empty to hide that button.</p>
            ${fld('s-email', 'Email address', `<input id="s-email" type="email" maxlength="254" value="${esc(s.email || '')}">`)}
            ${fld('s-wa', 'WhatsApp number', `<input id="s-wa" inputmode="numeric" maxlength="20" value="${esc(s.whatsapp || '')}">`, 'digits only, with country code, e.g. 2348012345678')}
            ${fld('s-li', 'LinkedIn URL', `<input id="s-li" type="url" maxlength="300" placeholder="https://www.linkedin.com/in/…" value="${esc(s.linkedin || '')}">`)}
            ${fld('s-gh', 'GitHub URL', `<input id="s-gh" type="url" maxlength="300" placeholder="https://github.com/…" value="${esc(s.github || '')}">`)}
            ${hasProfile ? `
            ${fld('s-addr', 'Address', `<input id="s-addr" maxlength="200" placeholder="Federal College of Education Odugbo" value="${esc(s.address || '')}">`, 'shown in the Contact section')}
            ${fld('s-avl', 'Availability label', `<input id="s-avl" maxlength="120" placeholder="Open to project conversations" value="${esc(s.availability_label || '')}">`, 'shown under the hero heading')}
            <div class="field"><label class="chk"><input id="s-avon" type="checkbox" ${s.availability_enabled === false ? '' : 'checked'}> Show the availability label</label></div>` : '<p class="small muted">Run PART 3 of the database setup script to unlock the address and availability settings.</p>'}
            <div class="form-foot"><button class="btn btn-primary" type="submit">Save settings</button><p class="status" id="s-status" role="status" aria-live="polite"></p></div>
          </form>
          <div class="ad-card-stack">
            <form id="pw-form" class="form ad-card" novalidate>
              <h3>Change password</h3>
              <p class="muted small">Signed in as <strong>${esc(email)}</strong>. The password is handled by the secure authentication service only; it is never stored in this website.</p>
              ${fld('pw1', 'New password', '<input id="pw1" type="password" autocomplete="new-password" maxlength="200">', 'at least 12 characters, letters and numbers')}
              ${fld('pw2', 'Repeat new password', '<input id="pw2" type="password" autocomplete="new-password" maxlength="200">')}
              <div class="form-foot"><button class="btn btn-primary" type="submit">Update password</button><p class="status" id="pw-status" role="status" aria-live="polite"></p></div>
            </form>
            <div class="ad-card"><h3>Sessions</h3><p class="muted small">Signed in on a shared or lost device? End every session for this account.</p><button class="btn btn-danger btn-sm" type="button" id="ad-out-all">Sign out on all devices</button></div>
          </div>
        </div>`;
    }

    async function saveSettings(form) {
      const v = { email: $('#s-email').value.trim(), whatsapp: $('#s-wa').value.trim(), linkedin: $('#s-li').value.trim(), github: $('#s-gh').value.trim() };
      const hasProfile = !!$('#s-avl');
      const errs = {
        'email': v.email && !EMAIL_RE.test(v.email) ? 'Enter a valid email address.' : '',
        'wa': v.whatsapp && !/^\d{6,20}$/.test(v.whatsapp) ? 'Digits only, 6–20 digits, no + or spaces.' : '',
        'li': v.linkedin && !/^https:\/\//.test(v.linkedin) ? 'The URL must start with https://' : '',
        'gh': v.github && !/^https:\/\//.test(v.github) ? 'The URL must start with https://' : '',
      };
      if (hasProfile) { v.address = $('#s-addr').value.trim(); v.availability_label = $('#s-avl').value.trim(); v.availability_enabled = $('#s-avon').checked; errs.addr = v.address.length > 200 ? 'Keep the address under 200 characters.' : ''; errs.avl = v.availability_label.length > 120 ? 'Keep the label under 120 characters.' : ''; }
      let bad = false; Object.keys(errs).forEach((k) => { const p2 = $('#s-' + k + '-err'); if (p2) p2.textContent = errs[k]; if (errs[k]) bad = true; });
      const st = $('#s-status'); if (bad) { st.className = 'status bad'; st.textContent = 'Please correct the highlighted fields.'; return; }
      const b = $('button[type=submit]', form); b.disabled = true; st.className = 'status'; st.textContent = 'Saving…';
      const row = { email: v.email || null, whatsapp: v.whatsapp || null, linkedin: v.linkedin || null, github: v.github || null };
      if (hasProfile) { row.address = v.address || null; row.availability_label = v.availability_label || null; row.availability_enabled = v.availability_enabled; }
      try {
        const { data: out, error } = await sb.from('site_settings').update(row).eq('id', 1).select('id'); if (error) throw error; if (!out || !out.length) throw new Error('forbidden');
        st.className = 'status ok'; st.textContent = 'Saved.'; applyContactLinks(v); applyProfile(row);
      } catch (er) { if (await guardErr(er)) return; st.className = 'status bad'; st.textContent = adminMsg(er); } finally { b.disabled = false; }
    }

    async function changePassword(form) {
      const a = $('#pw1').value, b2 = $('#pw2').value; const st = $('#pw-status'); const problem = passwordProblem(a, b2);
      if (problem) { st.className = 'status bad'; st.textContent = problem; return; }
      const b = $('button[type=submit]', form); b.disabled = true; st.className = 'status'; st.textContent = 'Updating…';
      try { const { error } = await sb.auth.updateUser({ password: a }); if (error) throw error; st.className = 'status ok'; st.textContent = 'Password updated.'; form.reset(); }
      catch (er) { if (await guardErr(er)) return; st.className = 'status bad'; st.textContent = /same|different/i.test(String(er.message)) ? 'Choose a password you have not used before.' : adminMsg(er); }
      finally { b.disabled = false; }
    }

    /* ---------------- PROGRAMME (module registered by the programme code) ---------------- */

    async function pageProgramme(c, sub, live) {
      const ext = window.DSY.ownerTabs.find((x) => x.key === 'programme');
      if (!ext) { c.innerHTML = notice('The programme module is not available.'); return; }
      c.innerHTML = '<div id="ad-prog"><p class="muted">Loading…</p></div>';
      await ext.render($('#ad-prog'), { sb, user: session.user });
    }

    const PAGE = { dashboard: pageDashboard, inquiries: pageInquiries, messages: pageMessages, projects: pageProjects, settings: pageSettings, programme: pageProgramme };

    /* ---------------- events (wired once) ---------------- */

    async function doSignOut(scope) {
      try { await sb.auth.signOut(scope ? { scope } : undefined); } catch (e) { /* ignore */ }
      session = null; unreadTotal = 0; cache.contact = []; cache.project = []; cache.convs = []; cache.projects = []; selConv = null; convMsgs = []; editing = null;
      stopPoll(); loginNote = null; go('login');
    }

    function wire() {
      if (wired) return; wired = true; const m = main();
      m.addEventListener('click', async (e) => {
        const t = e.target;
        if (t.id === 'ad-out') { doSignOut(); return; }
        if (t.id === 'ad-out-all') { if (confirm('Sign out on every device?')) doSignOut('global'); return; }
        if (t.id === 'ad-refresh') { show(currentPage, location.hash.split('/')[3]); return; }
        if (t.id === 'ad-retry') { route(); return; }
        if (t.id === 'ad-forgot') {
          const email = ($('#ad-email') && $('#ad-email').value.trim()) || ''; const st = $('#ad-login-status');
          if (!EMAIL_RE.test(email)) { st.className = 'status bad'; st.textContent = 'Type your administrator email above first, then choose this link again.'; $('#ad-email').focus(); return; }
          st.className = 'status'; st.textContent = 'Sending…';
          try {
            const redirect = location.origin === 'null' ? undefined : location.origin + location.pathname;
            const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: redirect });
            if (error) throw error;
            st.className = 'status ok'; st.textContent = 'If that address belongs to an account, a password link has been sent. Open it on this device to choose a password.';
          } catch (er) { st.className = 'status bad'; st.textContent = friendlyError(er); }
          return;
        }
        const oc = t.closest('[data-oc]'); if (oc) { try { await openConv(oc.dataset.oc); } catch (er) { if (!(await guardErr(er))) toast(adminMsg(er)); } return; }
        if (t.id === 'ac-del') {
          if (!confirm('Delete this conversation and all its messages permanently?')) return;
          try { const { data, error } = await sb.from('conversations').delete().eq('id', selConv).select('id'); if (error) throw error; if (!data || !data.length) throw new Error('forbidden');
            cache.convs = cache.convs.filter((c) => c.id !== selConv); selConv = null; renderConvs(); toast('Conversation deleted.'); } catch (er) { if (!(await guardErr(er))) toast(adminMsg(er)); }
          return;
        }
        const pa = t.closest('[data-pa]'); if (pa && !pa.disabled) { onProjectAction(pa.dataset.pa, pa); return; }
        const act = t.closest('[data-act]'); if (act && act.tagName === 'BUTTON') onInquiryAction(act, act.dataset.act);
      });
      m.addEventListener('change', async (e) => {
        const t = e.target;
        if (t.matches('select[data-act=status]')) onInquiryAction(t, 'status');
        else if (t.id === 'ad-st') { filters[inqKey].status = t.value; renderInquiries(); }
        else if (t.id === 'ac-st') { filters.convs.status = t.value; $('#ac-list').innerHTML = convListHtml(); }
        else if (t.id === 'ac-status') {
          try { const c = cache.convs.find((x) => x.id === selConv); const s = t.value;
            const { data, error } = await sb.from('conversations').update({ status: s }).eq('id', selConv).select('id'); if (error) throw error; if (!data || !data.length) throw new Error('forbidden');
            c.status = s; $('#ac-list').innerHTML = convListHtml(); toast('Status updated.'); } catch (er) { if (!(await guardErr(er))) toast(adminMsg(er)); }
        }
      });
      let t1;
      m.addEventListener('input', (e) => {
        const t = e.target;
        if (t.id === 'ad-q') { clearTimeout(t1); t1 = setTimeout(() => { filters[inqKey].q = t.value; const pos = t.selectionStart; renderInquiries(); const q = $('#ad-q'); if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch (er) { /* ignore */ } } }, 250); }
        else if (t.id === 'ac-q') { filters.convs.q = t.value; $('#ac-list').innerHTML = convListHtml(); }
      });
      m.addEventListener('keydown', (e) => { if (e.target.id === 'ac-text' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $('#ac-form').requestSubmit(); } });
      m.addEventListener('toggle', async (e) => {
        const d = e.target; if (!(d instanceof HTMLDetailsElement) || !d.open || d.dataset.status !== 'new') return;
        const key = d.dataset.key;
        try { await setStatus(INQ[key], d.dataset.id, 'read'); const rec = cache[key].find((r) => r.id === d.dataset.id); if (rec) rec.status = 'read'; d.dataset.status = 'read'; const bdg = $('.badge', d); bdg.className = 'badge read'; bdg.textContent = 'read'; const sel = $('select', d); if (sel) sel.value = 'read'; } catch (er) { /* ignore */ }
      }, true);
      m.addEventListener('submit', async (e) => {
        const f = e.target; e.preventDefault();
        if (f.id === 'ad-login') {
          const email = $('#ad-email').value.trim(), password = $('#ad-pass').value; const st = $('#ad-login-status'); const b = $('button', f);
          if (!email || !password) { st.className = 'status bad'; st.textContent = 'Enter your email and password.'; return; }
          b.disabled = true; st.className = 'status'; st.textContent = 'Signing in…';
          let stage = 'sign-in';
          try {
            const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
            stage = 'admin check';
            const { data: ok, error: e2 } = await sb.rpc('is_admin'); if (e2) throw e2;
            if (ok !== true) { await sb.auth.signOut(); loginNote = 'This account is signed in correctly but is not an administrator yet. Run the database setup script (last block) in the SQL Editor, then try again.'; loginView(); return; }
            go('dashboard');
          } catch (er) {
            const m = String((er && (er.message || er.error_description)) || er || '');
            let msg;
            if (/invalid login|invalid credentials/i.test(m)) msg = 'Incorrect email or password. If you have not set a password yet, use "Forgot password" below.';
            else if (/not confirmed/i.test(m)) msg = 'This e-mail address has not been confirmed yet. In the database dashboard: Authentication → Users → open the user → confirm it (or recreate it with Auto Confirm User ticked).';
            else if (/failed to fetch|networkerror|load failed/i.test(m)) msg = 'Cannot reach the server. Check your internet connection, and that the project URL and anon key at the top of app.js are correct and the project is not paused.';
            else if (/disabled|provider/i.test(m)) msg = 'Email + password sign-in is switched off in the database dashboard: Authentication → Providers → Email → enable it.';
            else if (/does not exist|schema cache|could not find/i.test(m)) msg = 'The database setup is missing. Run the database setup script in the SQL Editor, then try again.';
            else if (/api key|apikey|jwt/i.test(m)) msg = 'The server rejected the project key. Check the anon key at the top of app.js.';
            else msg = 'Login failed at the ' + stage + ' step: ' + (m || 'unknown error') + (er && er.status ? ' (HTTP ' + er.status + ')' : '');
            st.className = 'status bad'; st.textContent = msg; b.disabled = false; $('#ad-pass').value = '';
          }
        } else if (f.id === 'ad-newpass') {
          const a = $('#np1').value, b2 = $('#np2').value; const problem = passwordProblem(a, b2);
          if (problem) { $('#np-status').className = 'status bad'; $('#np-status').textContent = problem; return; }
          const b = $('button', f); b.disabled = true;
          try { const { error } = await sb.auth.updateUser({ password: a }); if (error) throw error; recovery = false; toast('Password saved.'); go('dashboard'); }
          catch (er) { recoveryView(/same|different/i.test(String(er.message)) ? 'Choose a password you have not used before.' : adminMsg(er)); }
        } else if (f.id === 'set-form') saveSettings(f);
        else if (f.id === 'pw-form') changePassword(f);
        else if (f.id === 'pj-form') saveProject(f);
        else if (f.id === 'ac-form') { const v = $('#ac-text').value.trim(); if (v && selConv) sendReply(v); }
      });
    }

    return {
      init() {
        wire();
        if (sb) sb.auth.onAuthStateChange((evt) => {
          if (evt === 'PASSWORD_RECOVERY') { recovery = true; setTimeout(() => go('login'), 0); }
          else if (evt === 'SIGNED_OUT' && session && /^#\/admin\/(?!login)/.test(location.hash)) { session = null; setTimeout(() => go('login'), 0); }
        });
      },
      show, hide() { navSeq++; stopPoll(); },
      startRecovery() { recovery = true; },
      setNote(n) { loginNote = n; },
    };
  })();

  /* ======================================================================
     7. BOOT / ROUTER
     ====================================================================== */

  const ADMIN_PAGES = ['login', 'dashboard', 'inquiries', 'messages', 'projects', 'programme', 'settings'];

  /* /admin/login (a real path, when the host rewrites /admin/* to index.html) → #/admin/login */
  function normaliseAdminPath() {
    const m = location.pathname.match(/^(.*?)\/admin(?:\/([A-Za-z-]+))?\/?$/);
    if (m && !/^#\//.test(location.hash) && !RECOVERY_LINK) {
      const p = m[2] && ADMIN_PAGES.indexOf(m[2].toLowerCase()) >= 0 ? m[2].toLowerCase() : 'dashboard';
      try { history.replaceState(null, '', (m[1] || '') + '/' + location.search + '#/admin/' + p); } catch (e) { /* file:// */ }
    }
  }

  function setRobots(on) {
    let m = document.querySelector('meta[name=robots]');
    if (on) { if (!m) { m = document.createElement('meta'); m.name = 'robots'; document.head.appendChild(m); } m.content = 'noindex, nofollow'; }
    else if (m) m.remove();
  }

  function route() {
    let h = location.hash;
    if (/^#\/owner/.test(h)) { try { history.replaceState(null, '', location.pathname + location.search + '#/admin/dashboard'); } catch (e) { /* ignore */ } h = location.hash; }
    const am = /^#\/admin(?:\/([a-z-]+))?(?:\/([A-Za-z0-9-]+))?/.exec(h);
    const isAdmin = !!am;
    let view = h.indexOf('#/apply') === 0 ? 'apply' : h.indexOf('#/status') === 0 ? 'status' : '';
    if (view && !window.DSY.views[view]) view = '';            // programme module not loaded: fall back to the home page
    $('#site').hidden = isAdmin || !!view; $('#admin').hidden = !isAdmin;
    const pv = $('#programme-views'); if (pv) pv.hidden = !view;
    $('#nav').classList.remove('open'); document.body.classList.remove('menu-open'); $('#menu-btn').setAttribute('aria-expanded', 'false');
    const na = $('.nav-admin'); if (na) { na.classList.toggle('active', isAdmin); if (isAdmin) na.setAttribute('aria-current', 'page'); else na.removeAttribute('aria-current'); }
    Object.keys(window.DSY.views).forEach((k) => { const v = window.DSY.views[k]; if (k === view) v.show(); else if (v.hide) v.hide(); });
    setRobots(isAdmin);
    document.body.classList.toggle('no-tabbar', isAdmin || !!view);
    const tb = $('#tabbar'); if (tb) { const ta = tb.querySelector('.tab-admin'); if (ta) ta.classList.toggle('active', isAdmin); }
    document.title = isAdmin ? 'Admin portal | SolexGift Tech Limited'
      : view ? window.DSY.views[view].title + ' | SolexGift Tech Limited'
      : 'David Solomon Yakubu | SolexGift Tech Limited';
    if (isAdmin) {
      const p = am[1] && ADMIN_PAGES.indexOf(am[1]) >= 0 ? am[1] : 'dashboard';
      Admin.show(p, am[2]); window.scrollTo(0, 0);
    } else if (view) { Admin.hide(); window.scrollTo(0, 0); }
    else {
      Admin.hide();
      const id = location.hash.slice(1);
      if (id && !id.startsWith('/')) { const el = document.getElementById(id); if (el) setTimeout(() => el.scrollIntoView(), 0); }
    }
  }

  function boot() {
    renderStatic(); initNav(); initDialog(); initForms(); initReveal();
    Chat.init(); Admin.init(); loadPublicSettings(); loadProjects();
    normaliseAdminPath();
    window.addEventListener('hashchange', route);
    route();
    // Password-reset / invite link: Supabase fires PASSWORD_RECOVERY, which opens the "choose a password" form.
    if (RECOVERY_LINK) Admin.startRecovery();
    if (LINK_ERROR && !RECOVERY_LINK) { Admin.setNote('That link has expired or was already used. Request a new one with "Forgot password".'); setTimeout(() => { location.hash = '#/admin/login'; }, 700); }
    // Returning from the magic link: reopen the private conversation tab.
    if (sb && store('get', 'dsy_open_chat')) {
      sb.auth.getSession().then(({ data }) => {
        if (data && data.session && !/^#\/(admin|owner)/.test(location.hash)) {
          store('del', 'dsy_open_chat');
          window.__selectContactTab('chat');
          const c = document.getElementById('contact'); if (c) c.scrollIntoView();
        }
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* =========================================================================
   Digital Skills Empowerment Programme 2026 — applications module
   SolexGift Tech Limited. Plain JavaScript, no build step, no libraries.
   Loaded after app.js, which exposes window.DSY (helpers + Supabase client).
   ========================================================================= */
(function () {
  'use strict';
  const D = window.DSY;
  if (!D) return;
  const { $, $$, esc, uuid, toast, fmtDate } = D;

  const PROG = {
    org: 'SOLEXGIFT TECH LIMITED',
    name: 'DIGITAL SKILLS EMPOWERMENT PROGRAMME 2026',
    theme: 'Empowering Individuals Through Technology and Innovation.',
    bucket: 'payment-receipts',
    maxBytes: 5 * 1024 * 1024,
    bank: { name: 'OPay', number: '9022587127', holder: 'David Solomon Yakubu' },
    fallbackCourses: [
      ['computer-fundamentals', 'Computer Fundamentals and Digital Literacy'],
      ['microsoft-excel', 'Microsoft Excel'],
      ['web-design-development', 'Web Design and Development'],
      ['microsoft-access', 'Microsoft Access'],
      ['artificial-intelligence', 'Artificial Intelligence (AI)'],
    ],
  };

  /* ======================================================================
     1. TOOLS — QR code, PDF and XLSX writers (no external libraries)
     ====================================================================== */

  /* ---------- QR code (byte mode, error correction M, versions 1-6) ---------- */
  const QR = (function () {
    const TOTAL = [0, 26, 44, 70, 100, 134, 172];      // codewords per version
    const ECC = [0, 10, 16, 26, 18, 24, 16];           // ECC codewords per block (level M)
    const BLK = [0, 1, 1, 1, 2, 2, 4];                 // blocks (level M)
    const ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34]];

    const EXP = new Array(512), LOG = new Array(256);
    (function () { let x = 1; for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; })();
    const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

    function rsGen(deg) {
      let p = [1];
      for (let i = 0; i < deg; i++) {
        const q = new Array(p.length + 1).fill(0);
        for (let j = 0; j < p.length; j++) { q[j] ^= p[j]; q[j + 1] ^= mul(p[j], EXP[i]); }
        p = q;
      }
      return p;                                        // highest degree first, leading 1
    }
    function rsEcc(data, deg) {
      const g = rsGen(deg), res = new Array(deg).fill(0);
      for (const b of data) {
        const f = b ^ res[0];
        res.shift(); res.push(0);
        for (let i = 0; i < deg; i++) res[i] ^= mul(g[i + 1], f);
      }
      return res;
    }
    const bit = (v, i) => ((v >>> i) & 1) === 1;

    function encode(text) {
      const bytes = Array.from(new TextEncoder().encode(String(text)));
      let ver = 0;
      for (let v = 1; v <= 6; v++) { if (4 + 8 + bytes.length * 8 <= (TOTAL[v] - ECC[v] * BLK[v]) * 8) { ver = v; break; } }
      if (!ver) throw new Error('QR text too long');
      const size = ver * 4 + 17;
      const dataCw = TOTAL[ver] - ECC[ver] * BLK[ver];

      // bit stream
      const bits = [];
      const push = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
      push(4, 4); push(bytes.length, 8); bytes.forEach((b) => push(b, 8));
      for (let i = 0; i < 4 && bits.length < dataCw * 8; i++) bits.push(0);
      while (bits.length % 8) bits.push(0);
      const cw = [];
      for (let i = 0; i < bits.length; i += 8) { let v = 0; for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j]; cw.push(v); }
      for (let pad = 0xec; cw.length < dataCw; pad ^= 0xec ^ 0x11) cw.push(pad);

      // split into blocks, add ECC, interleave
      const nb = BLK[ver], raw = TOTAL[ver], eccLen = ECC[ver];
      const shortLen = Math.floor(raw / nb), nShort = nb - (raw % nb);
      const blocks = []; let k = 0;
      for (let i = 0; i < nb; i++) {
        const len = shortLen - eccLen + (i < nShort ? 0 : 1);
        const d = cw.slice(k, k + len); k += len;
        blocks.push({ d, e: rsEcc(d, eccLen) });
      }
      const out = [];
      for (let i = 0; i < shortLen - eccLen + 1; i++) blocks.forEach((b) => { if (i < b.d.length) out.push(b.d[i]); });
      for (let i = 0; i < eccLen; i++) blocks.forEach((b) => out.push(b.e[i]));

      // matrix
      const m = Array.from({ length: size }, () => new Array(size).fill(false));
      const fn = Array.from({ length: size }, () => new Array(size).fill(false));
      const setF = (x, y, dark) => { if (x >= 0 && y >= 0 && x < size && y < size) { m[y][x] = dark; fn[y][x] = true; } };
      for (let i = 0; i < size; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
      [[3, 3], [size - 4, 3], [3, size - 4]].forEach(([cx, cy]) => {
        for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); setF(cx + dx, cy + dy, d !== 2 && d !== 4); }
      });
      const ap = ALIGN[ver];
      ap.forEach((cx, i) => ap.forEach((cy, j) => {
        if ((i === 0 && j === 0) || (i === 0 && j === ap.length - 1) || (i === ap.length - 1 && j === 0)) return;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) setF(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }));
      const drawFormat = (mask) => {
        const data = (0 << 3) | mask;                  // level M = 0
        let rem = data;
        for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
        const f = ((data << 10) | rem) ^ 0x5412;
        for (let i = 0; i <= 5; i++) setF(8, i, bit(f, i));
        setF(8, 7, bit(f, 6)); setF(8, 8, bit(f, 7)); setF(7, 8, bit(f, 8));
        for (let i = 9; i < 15; i++) setF(14 - i, 8, bit(f, i));
        for (let i = 0; i < 8; i++) setF(size - 1 - i, 8, bit(f, i));
        for (let i = 8; i < 15; i++) setF(8, size - 15 + i, bit(f, i));
        setF(8, size - 8, true);
      };
      drawFormat(0);

      // place data (zig-zag)
      let idx = 0;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
          const x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
          if (!fn[y][x] && idx < out.length * 8) { m[y][x] = bit(out[idx >>> 3], 7 - (idx & 7)); idx++; }
        }
      }

      const MASKS = [
        (x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
        (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
        (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
      ];
      const applyMask = (mk) => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && MASKS[mk](x, y)) m[y][x] = !m[y][x]; };
      const penalty = () => {
        let p = 0;
        const line = (get) => { for (let a = 0; a < size; a++) { let run = 1; for (let b = 1; b < size; b++) { if (get(a, b) === get(a, b - 1)) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } } };
        line((a, b) => m[a][b]); line((a, b) => m[b][a]);
        for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) if (m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
        let dark = 0; m.forEach((r) => r.forEach((c) => { if (c) dark++; }));
        p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
        return p;
      };
      let best = 0, bestP = Infinity;
      for (let mk = 0; mk < 8; mk++) { applyMask(mk); drawFormat(mk); const p = penalty(); if (p < bestP) { bestP = p; best = mk; } applyMask(mk); }
      applyMask(best); drawFormat(best);
      return { size, modules: m };
    }

    function svg(text, opts) {
      const o = Object.assign({ quiet: 4, dark: '#000', light: '#fff' }, opts || {});
      const q = encode(text), n = q.size + o.quiet * 2;
      let d = '';
      for (let y = 0; y < q.size; y++) for (let x = 0; x < q.size; x++) if (q.modules[y][x]) d += `M${x + o.quiet},${y + o.quiet}h1v1h-1z`;
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR code for ${esc(text)}"><rect width="${n}" height="${n}" fill="${o.light}"/><path d="${d}" fill="${o.dark}"/></svg>`;
    }
    return { encode, svg };
  })();
  window.__DSEP_QR = QR;      // exposed only so the test-suite can decode it

  /* ---------- PDF writer (A4, Helvetica, one page) ---------- */
  const PDF = (function () {
const HW = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  const HB = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];

    const asciiOnly = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/[^\x20-\x7e]/g, '?');
    const textWidth = (s, size, bold) => { const t = bold ? HB : HW; let w = 0; for (const ch of asciiOnly(s)) w += t[ch.charCodeAt(0) - 32]; return (w * size) / 1000; };
    const pdfStr = (s) => '(' + asciiOnly(s).replace(/([\\()])/g, '\\$1') + ')';
    const num = (n) => (Math.round(n * 100) / 100).toString();
    const hex = (h) => { const v = parseInt(h.slice(1), 16); return [(v >> 16) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255].map((x) => x.toFixed(3)).join(' '); };

    function wrap(s, width, size, bold) {
      const words = asciiOnly(s).split(/\s+/).filter(Boolean), lines = []; let cur = '';
      words.forEach((w) => {
        while (textWidth(w, size, bold) > width) {               // break a very long word
          let cut = w.length; while (cut > 1 && textWidth(w.slice(0, cut), size, bold) > width) cut--;
          if (cur) { lines.push(cur); cur = ''; }
          lines.push(w.slice(0, cut)); w = w.slice(cut);
        }
        const t = cur ? cur + ' ' + w : w;
        if (textWidth(t, size, bold) <= width) cur = t; else { lines.push(cur); cur = w; }
      });
      if (cur) lines.push(cur);
      return lines.length ? lines : [''];
    }

    // A tiny page-builder. y is measured from the TOP of the page for convenience.
    function Page() {
      const W = 595.28, H = 841.89, ops = [];
      const Y = (y) => H - y;
      const api = {
        W, H,
        text(s, x, y, o) {
          o = Object.assign({ size: 10, bold: false, italic: false, color: '#000000', align: 'left' }, o || {});
          let xx = x; const w = textWidth(s, o.size, o.bold);
          if (o.align === 'center') xx = x - w / 2; else if (o.align === 'right') xx = x - w;
          const f = o.bold ? 'F2' : o.italic ? 'F3' : 'F1';
          ops.push(`BT ${hex(o.color)} rg /${f} ${num(o.size)} Tf ${num(xx)} ${num(Y(y))} Td ${pdfStr(s)} Tj ET`);
          return w;
        },
        rect(x, y, w, h, o) {
          o = Object.assign({ fill: null, stroke: null, lw: 0.7 }, o || {});
          if (o.fill) ops.push(`${hex(o.fill)} rg ${num(x)} ${num(Y(y + h))} ${num(w)} ${num(h)} re f`);
          if (o.stroke) ops.push(`${hex(o.stroke)} RG ${num(o.lw)} w ${num(x)} ${num(Y(y + h))} ${num(w)} ${num(h)} re S`);
        },
        line(x1, y1, x2, y2, o) {
          o = Object.assign({ color: '#000000', lw: 0.7 }, o || {});
          ops.push(`${hex(o.color)} RG ${num(o.lw)} w ${num(x1)} ${num(Y(y1))} m ${num(x2)} ${num(Y(y2))} l S`);
        },
        qr(text, x, y, size) {
          const q = QR.encode(text), n = q.size + 8, u = size / n;
          ops.push(`1 1 1 rg ${num(x)} ${num(Y(y + size))} ${num(size)} ${num(size)} re f 0 0 0 rg`);
          for (let r = 0; r < q.size; r++) for (let c = 0; c < q.size; c++) if (q.modules[r][c]) ops.push(`${num(x + (c + 4) * u)} ${num(Y(y + (r + 5) * u))} ${num(u + 0.02)} ${num(u + 0.02)} re f`);
        },
        image(x, y, w, h) { ops.push(`q ${num(w)} 0 0 ${num(h)} ${num(x)} ${num(Y(y + h))} cm /Im1 Do Q`); },
        wrap, textWidth,
        ops,
      };
      return api;
    }

    // jpeg: optional { bytes: Uint8Array, w, h } embedded as /Im1
    function build(page, jpeg, title) {
      const enc = new TextEncoder();
      const parts = []; const offsets = []; let len = 0;
      const add = (u8) => { parts.push(u8); len += u8.length; };
      const addS = (s) => add(enc.encode(s));
      const obj = (n, body) => { offsets[n] = len; addS(`${n} 0 obj\n${body}\nendobj\n`); };

      addS('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
      const content = page.ops.join('\n');
      obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
      obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
      obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${page.W} ${page.H}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >>${jpeg ? ' /XObject << /Im1 8 0 R >>' : ''} >> >>`);
      const cb = enc.encode(content);
      obj(4, `<< /Length ${cb.length} >>\nstream\n${content}\nendstream`);
      obj(5, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
      obj(6, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
      obj(7, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>');
      let count = 8;
      if (jpeg) {
        offsets[8] = len;
        addS(`8 0 obj\n<< /Type /XObject /Subtype /Image /Width ${jpeg.w} /Height ${jpeg.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.bytes.length} >>\nstream\n`);
        add(jpeg.bytes); addS('\nendstream\nendobj\n'); count = 9;
      }
      obj(count, `<< /Title ${pdfStr(title || 'Application slip')} /Producer (SolexGift Tech Limited) >>`);
      const xref = len;
      let x = `xref\n0 ${count + 1}\n0000000000 65535 f \n`;
      for (let i = 1; i <= count; i++) x += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
      addS(x + `trailer\n<< /Size ${count + 1} /Root 1 0 R /Info ${count} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
      const out = new Uint8Array(len); let p = 0; parts.forEach((u) => { out.set(u, p); p += u.length; });
      return out;
    }
    return { Page, build, textWidth };
  })();

  /* ---------- XLSX writer (stored zip, inline strings) ---------- */
  const XLSX = (function () {
    const crcT = (function () { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
    const crc32 = (u8) => { let c = 0xffffffff; for (let i = 0; i < u8.length; i++) c = crcT[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
    const enc = new TextEncoder();
    function zip(files) {
      const chunks = [], central = []; let off = 0;
      const dosTime = 0, dosDate = ((2026 - 1980) << 9) | (1 << 5) | 1;
      const u16 = (v) => [v & 255, (v >>> 8) & 255], u32 = (v) => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
      files.forEach((f) => {
        const name = enc.encode(f.name), data = enc.encode(f.data), crc = crc32(data);
        const local = Uint8Array.from([0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(dosTime), ...u16(dosDate), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0)]);
        chunks.push(local, name, data);
        central.push(Uint8Array.from([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(dosTime), ...u16(dosDate), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), name);
        off += local.length + name.length + data.length;
      });
      let csize = 0; central.forEach((c) => { chunks.push(c); csize += c.length; });
      chunks.push(Uint8Array.from([0x50, 0x4b, 5, 6, ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(csize), ...u32(off), ...u16(0)]));
      let total = 0; chunks.forEach((c) => { total += c.length; });
      const out = new Uint8Array(total); let p = 0; chunks.forEach((c) => { out.set(c, p); p += c.length; });
      return out;
    }
    const clean = (s) => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f￾￿]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const colName = (i) => { let s = ''; for (i++; i > 0; i = Math.floor((i - 1) / 26)) s = String.fromCharCode(65 + ((i - 1) % 26)) + s; return s; };

    // headers: string[]; rows: array of arrays (string | number | null); widths: number[]
    function build(sheetName, headers, rows, widths) {
      const cell = (v, r, c, style) => {
        const ref = colName(c) + (r + 1);
        if (v === null || v === undefined || v === '') return '';
        if (typeof v === 'number' && isFinite(v)) return `<c r="${ref}"${style ? ` s="${style}"` : ''}><v>${v}</v></c>`;
        return `<c r="${ref}" t="inlineStr"${style ? ` s="${style}"` : ''}><is><t xml:space="preserve">${clean(v)}</t></is></c>`;
      };
      let sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
      sheet += `<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/>`;
      sheet += '<cols>' + headers.map((_, i) => `<col min="${i + 1}" max="${i + 1}" width="${(widths && widths[i]) || 18}" customWidth="1"/>`).join('') + '</cols><sheetData>';
      sheet += '<row r="1">' + headers.map((h, c) => cell(h, 0, c, 1)).join('') + '</row>';
      rows.forEach((row, r) => { sheet += `<row r="${r + 2}">` + row.map((v, c) => cell(v, r + 1, c, 0)).join('') + '</row>'; });
      sheet += `</sheetData><autoFilter ref="A1:${colName(headers.length - 1)}${rows.length + 1}"/></worksheet>`;
      const styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0A5E48"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"><alignment vertical="center" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
      const safeName = clean(sheetName).slice(0, 31);
      const files = [
        { name: '[Content_Types].xml', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>' },
        { name: '_rels/.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
        { name: 'xl/workbook.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${safeName}" sheetId="1" r:id="rId1"/></sheets></workbook>` },
        { name: 'xl/_rels/workbook.xml.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
        { name: 'xl/styles.xml', data: styles },
        { name: 'xl/worksheets/sheet1.xml', data: sheet },
      ];
      return zip(files);
    }
    return { build };
  })();

  function download(bytes, filename, mime) {
    const blob = new Blob([bytes], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  /* ======================================================================
     2. SHARED: labels, formatting, settings, showcase, slip
     ====================================================================== */

  const APP_LABEL = { successful: 'Successful', under_review: 'Under review', approved: 'Approved', not_approved: 'Not approved' };
  const PAY_LABEL = { pending_payment: 'Pending payment', payment_submitted: 'Payment submitted', payment_confirmed: 'Payment confirmed', payment_rejected: 'Payment rejected' };
  const APP_NOTE = {
    successful: 'Your application was submitted successfully. It has not been reviewed yet, and this does not mean you have been admitted.',
    under_review: 'Your application is being reviewed.',
    approved: 'Congratulations! You have been selected for the programme.',
    not_approved: 'Unfortunately you were not selected for this programme.',
  };
  const PAY_NOTE = {
    pending_payment: 'No payment has been confirmed yet. If you chose cash, please visit the programme coordinator.',
    payment_submitted: 'Your payment receipt has been received and is waiting for an administrator to verify it.',
    payment_confirmed: 'Your payment has been verified and confirmed.',
    payment_rejected: 'Your payment could not be confirmed.',
  };
  const badge = (val, label, big) => `<span class="pgb ${esc(val)}${big ? ' big' : ''}">${esc(label[val] || val)}</span>`;
  const appBadge = (v, big) => badge(v, APP_LABEL, big);
  const payBadge = (v, big) => badge(v, PAY_LABEL, big);
  const methodLabel = (m) => (m === 'cash' ? 'Cash' : m === 'transfer' ? 'Online transfer (OPay)' : m || '');
  const cap = (s) => (s ? String(s).charAt(0).toUpperCase() + String(s).slice(1) : '');
  const money = (n) => '₦' + Number(n || 0).toLocaleString('en-NG', { maximumFractionDigits: 2 });
  const fmtDay = (s) => {
    if (!s) return '';
    try { return new Date(/^\d{4}-\d\d-\d\d$/.test(s) ? s + 'T00:00:00' : s).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return String(s); }
  };
  const fmtStamp = (s) => {
    try { return new Date(s).toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch (e) { return String(s); }
  };

  const SET = { fee: 50000, open: true, loaded: false, year: 2026, name: 'Digital Skills Empowerment Programme', closedMessage: '', courses: PROG.fallbackCourses.map(([slug, title]) => ({ slug, title })) };
  const progTitle = () => SET.name + ' ' + SET.year;
  const courseTitle = (slug) => (SET.courses.find((c) => c.slug === slug) || { title: slug }).title;

  function pgError(err) {
    const m = String((err && (err.message || err.error_description)) || err || '');
    const map = [
      ['duplicate_phone', 'An application has already been submitted with this phone number. If that was you, use "Check application status" with your application number and phone number.'],
      ['applications_closed', 'Applications are currently closed.'],
      ['privacy_required', 'Please accept the privacy notice before submitting.'],
      ['invalid_course', 'One of the selected training areas is no longer available. Please go back and choose again.'],
      ['receipt_required', 'Your payment receipt could not be found. Please choose the receipt file again and resubmit.'],
      ['receipt_invalid', 'Your payment receipt must be a JPG, PNG or PDF file of 5 MB or less.'],
      ['rate_limited', 'Too many attempts. Please wait a few minutes and try again.'],
      ['invalid_input', 'Some details were not accepted. Please review the form and try again.'],
      ['forbidden', 'You do not have permission to do that.'],
      ['not_found', 'That record could not be found.'],
      ['no_change', 'Nothing was changed: it is already in that state.'],
      ['receipt_missing', 'This transfer has no uploaded receipt, so it cannot be confirmed.'],
      ['reason_required', 'Please give a reason (at least 3 characters).'],
      ['invalid_state', 'That action is not possible in the current payment state.'],
    ];
    if (/column .* (of relation|does not exist)|could not find the '.*' column/i.test(m)) return 'This setting needs the one-time database update. Run programme-settings-upgrade.sql in the Supabase SQL Editor, wait a minute, then try again.';
    for (const [k, t] of map) if (m.indexOf(k) !== -1) return t;
    if (/payload too large|exceeded the maximum/i.test(m)) return 'That file is too large. The limit is 5 MB.';
    if (/mime type|not supported/i.test(m)) return 'That file type is not accepted. Please use JPG, PNG or PDF.';
    if (/row-level security|unauthorized|not allowed/i.test(m)) return 'The receipt could not be uploaded. Please try again, or contact the programme coordinator.';
    if (/could not find the function|schema cache|does not exist|PGRST20[0-9]/i.test(m)) return 'The programme database is not set up yet. The site owner must run the database setup script in the SQL Editor (then wait a minute) and try again.';
    if (/bucket not found/i.test(m)) return 'Receipt storage is not set up yet. The site owner must run the database setup script in the SQL Editor.';
    if (/failed to fetch|networkerror|load failed|offline/i.test(m)) return 'Network problem: the site could not reach the server. Check your connection and the project URL and key, then try again.';
    const gen = D.friendlyError(err);
    return gen + (m ? ' (Technical detail: ' + m.slice(0, 160) + ')' : '');
  }

  /* Copies the programme_settings row into the live values. Columns added by
     programme-settings-upgrade.sql are optional: when they are missing the built-in defaults stay. */
  function applySettings(d) {
    SET.fee = Number(d.fee); SET.open = !!d.applications_open; SET.loaded = true;
    if (d.cohort_year) SET.year = Number(d.cohort_year);
    if (d.programme_name) SET.name = String(d.programme_name);
    if (d.theme) PROG.theme = String(d.theme);
    SET.closedMessage = d.closed_message ? String(d.closed_message) : '';
    SET.photo = d.photo_url ? String(d.photo_url) : '';
    if (d.bank_name) PROG.bank.name = String(d.bank_name);
    if (d.bank_account_number) PROG.bank.number = String(d.bank_account_number);
    if (d.bank_account_name) PROG.bank.holder = String(d.bank_account_name);
  }

  const COURSE_META = {
    'computer-fundamentals': ['<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>', 'Get comfortable with computers and the digital tools people use every day.'],
    'microsoft-excel': ['<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>', 'Spreadsheet automation, data analysis, reporting, and productivity.'],
    'web-design-development': ['<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/><path d="M8 14l2 2-2 2M13 18h3"/>', 'Learn how websites are designed and built.'],
    'microsoft-access': ['<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>', 'Database management, data organization, and record-keeping systems.'],
    'artificial-intelligence': ['<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/><path d="M12 9.5l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9z"/>', 'Explore artificial intelligence and how it is used.'],
  };
  const GENERIC_ICON = '<path d="M12 3l9 5-9 5-9-5z"/><path d="M7 11v5c0 1.2 2.2 3 5 3s5-1.8 5-3v-5"/>';

  /* Rebuilds the training-area chips and cards on the home page from the database list. */
  function paintCourses() {
    if (!SET.loaded) return;
    const chips = $('#prog-chips'); if (chips) chips.innerHTML = SET.courses.map((c) => `<span>${esc(c.title)}</span>`).join('');
    const box = $('.prog-cards'); if (!box) return;
    box.innerHTML = SET.courses.map((c, i) => {
      const m = COURSE_META[c.slug] || [GENERIC_ICON, ''];
      const desc = c.description || m[1];
      return `<article class="prog-card c${(i % 5) + 1}" style="--i:${i + 1}"><span class="pc-ico"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${m[0]}</svg></span><h3>${esc(c.title)}</h3>${desc ? `<p>${esc(desc)}</p>` : ''}</article>`;
    }).join('');
    box.classList.toggle('few', SET.courses.length !== 5);
  }

  async function loadProgramme() {
    const sb = D.sb; if (!sb) { paintShowcase(); return; }
    try {
      const [s, c] = await Promise.all([
        sb.from('programme_settings').select('*').eq('id', 1).maybeSingle(),
        sb.from('training_courses').select('*').eq('active', true).order('sort_order'),
      ]);
      if (s.data) applySettings(s.data);
      if (c.data && c.data.length) SET.courses = c.data.map((x) => ({ slug: x.slug, title: x.title, description: x.description || '' }));
    } catch (e) { /* keep defaults */ }
    paintShowcase();
  }

  /* Shows the ICT lab photo the administrator uploaded, or the built-in one (ict-lab.jpg). */
  function paintPhoto() {
    const want = SET.photo || 'ict-lab.jpg';
    $$('img[data-ict]').forEach((im) => {
      if (im.getAttribute('src') !== want) im.setAttribute('src', want);
      const box = im.closest('figure,.prog-visual'); if (box) box.hidden = false;
    });
  }

  function paintShowcase() {
    $$('[data-pg-fee]').forEach((el) => { el.textContent = money(SET.fee); });
    $$('[data-pg-open]').forEach((el) => { el.textContent = SET.open ? 'Applications open' : 'Applications closed'; });
    $$('.live-dot').forEach((el) => el.classList.toggle('closed', !SET.open));
    $$('[data-pg-year]').forEach((el) => { el.textContent = SET.year; });
    $$('[data-pg-name]').forEach((el) => { el.textContent = SET.name; });
    $$('[data-pg-theme]').forEach((el) => { el.textContent = PROG.theme; });
    $$('[data-pg-closed]').forEach((el) => { el.hidden = SET.open || !SET.closedMessage; el.textContent = SET.closedMessage; });
    paintPhoto();
    paintCourses();
  }

  /* ---------- the application slip ---------- */

  function slipRec(a) {      // normalise a record from any source
    return { no: a.no, name: a.name, gender: a.gender, dob: a.dob, phone: a.phone, email: a.email, state: a.state, lga: a.lga, courses: a.courses || [], method: a.method, created: a.created };
  }

  function slipHtml(r) {
    const row = (k, v) => `<tr><th scope="row">${esc(k)}</th><td>${v}</td></tr>`;
    let qr = ''; try { qr = QR.svg(r.no); } catch (e) { /* ignore */ }
    return `<div class="slip">
      <div class="slip-head">${window.SG_IMAGES ? window.SG_IMAGES.html('logo', { alt: '', width: 70, fallbackWidth: 140, priority: true }) : '<img src="logo.png" alt="" width="70">'}<div>
        <h1>SOLEXGIFT TECH LIMITED</h1><h2>${esc(progTitle().toUpperCase())}</h2>
        <p class="theme">Theme: ${esc(PROG.theme)}</p></div><span></span></div>
      <p class="slip-title">APPLICATION SLIP</p>
      <table><tbody>
        ${row('Application Number', `<b>${esc(r.no)}</b>`)}
        ${row("Applicant's Full Name", esc(r.name))}
        ${row('Gender', esc(cap(r.gender)))}
        ${row('Date of Birth', esc(fmtDay(r.dob)))}
        ${row('Phone Number', esc(r.phone))}
        ${row('Email Address', esc(r.email))}
        ${row('State of Residence', esc(r.state))}
        ${row('Local Government Area', esc(r.lga))}
        ${row('Selected Training Areas', r.courses.map((c) => esc(c)).join('<br>'))}
        ${row('Payment Method', esc(methodLabel(r.method)))}
        ${row('Application Date', esc(fmtStamp(r.created)))}
        ${row('Application Status', '<b>SUCCESSFUL</b>')}
      </tbody></table>
      <div class="slip-foot"><p>This slip confirms that your application was submitted. It is not an admission letter. Keep your application number safe and use it, with your registered phone number, to check your status on the SolexGift Tech Limited website.</p>
      <div class="slip-qr">${qr}<span>${esc(r.no)}</span></div></div></div>`;
  }

  function printSlip(r) {
    let root = $('#slip-print-root');
    if (!root) { root = document.createElement('div'); root.id = 'slip-print-root'; document.body.appendChild(root); }
    root.innerHTML = slipHtml(r);
    document.body.classList.add('print-slip');
    const done = () => { document.body.classList.remove('print-slip'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(() => { try { window.print(); } catch (e) { done(); } }, 60);
  }

  function loadLogoJpeg() {
    return new Promise((resolve) => {
      const im = new Image();
      im.onload = () => {
        try {
          const k = Math.min(1, 220 / Math.max(im.naturalWidth, im.naturalHeight));
          const w = Math.max(1, Math.round(im.naturalWidth * k)), h = Math.max(1, Math.round(im.naturalHeight * k));
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(im, 0, 0, w, h);
          const bin = atob(c.toDataURL('image/jpeg', 0.9).split(',')[1]);
          const bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          resolve({ bytes, w, h });
        } catch (e) { resolve(null); }
      };
      im.onerror = () => resolve(null);
      im.src = 'logo.png';
    });
  }

  async function slipPdfBytes(r) {
    const p = PDF.Page(), L = 40, R = p.W - 40, GREEN = '#0A5E48';
    const logo = await loadLogoJpeg();
    let y = 40;
    if (logo) { const lh = 58, lw = (logo.w / logo.h) * lh; p.image(L, y, lw, lh); }
    p.text('SOLEXGIFT TECH LIMITED', p.W / 2, y + 20, { size: 18, bold: true, align: 'center', color: '#0A3A2F' });
    p.text(progTitle().toUpperCase(), p.W / 2, y + 40, { size: 12.5, bold: true, align: 'center' });
    p.text('Theme: ' + PROG.theme, p.W / 2, y + 56, { size: 9.5, italic: true, align: 'center', color: '#333333' });
    y += 74;
    p.line(L, y, R, y, { color: GREEN, lw: 1.6 }); p.line(L, y + 3, R, y + 3, { color: GREEN, lw: 0.6 });
    y += 20;
    p.rect(L, y, R - L, 24, { stroke: GREEN, lw: 0.9 });
    p.text('APPLICATION SLIP', p.W / 2, y + 16.5, { size: 12, bold: true, align: 'center', color: '#0A3A2F' });
    y += 36;
    const rows = [
      ['Application Number', [r.no], true], ["Applicant's Full Name", [r.name]], ['Gender', [cap(r.gender)]], ['Date of Birth', [fmtDay(r.dob)]],
      ['Phone Number', [r.phone]], ['Email Address', [r.email]], ['State of Residence', [r.state]], ['Local Government Area', [r.lga]],
      ['Selected Training Areas', r.courses], ['Payment Method', [methodLabel(r.method)]], ['Application Date', [fmtStamp(r.created)]],
      ['Application Status', ['SUCCESSFUL'], true],
    ];
    const c1 = 168, c2 = R - L - c1, size = 10.5, lh = 14;
    rows.forEach(([k, vals, bold]) => {
      const lines = []; vals.forEach((v) => p.wrap(v, c2 - 16, size, bold).forEach((l) => lines.push(l)));
      const h = Math.max(1, lines.length) * lh + 12;
      p.rect(L, y, c1, h, { fill: '#F1F6F4', stroke: '#9FB1BC', lw: 0.6 });
      p.rect(L + c1, y, c2, h, { stroke: '#9FB1BC', lw: 0.6 });
      p.text(k, L + 8, y + 6 + 10.2, { size, bold: true });
      lines.forEach((l, i) => p.text(l, L + c1 + 8, y + 6 + 10.2 + i * lh, { size, bold }));
      y += h;
    });
    y += 26;
    const note = 'This slip confirms that your application was submitted. It is not an admission letter. Keep your application number safe and use it, with your registered phone number, to check your status on the SolexGift Tech Limited website.';
    p.wrap(note, 300, 9, false).forEach((l, i) => p.text(l, L, y + 12 + i * 12, { size: 9, color: '#444444' }));
    p.qr(r.no, R - 128, y - 8, 128);
    p.text(r.no, R - 64, y + 132, { size: 8.5, align: 'center' });
    p.text('Generated ' + fmtStamp(new Date()), L, 800, { size: 8, color: '#666666' });
    return PDF.build(p, logo, 'Application slip ' + r.no);
  }

  async function downloadSlipPdf(r, btn) {
    const old = btn && btn.textContent; if (btn) { btn.disabled = true; btn.textContent = 'Preparing PDF…'; }
    try { download(await slipPdfBytes(r), 'DSEP-' + SET.year + '-slip-' + r.no.replace(/[^A-Za-z0-9]+/g, '-') + '.pdf', 'application/pdf'); }
    catch (e) { toast('Could not create the PDF. Please use the Print button instead.'); }
    finally { if (btn) { btn.disabled = false; btn.textContent = old; } }
  }

  function slipPanel(host, r, onBack) {
    host.innerHTML = `<div class="pg-card" style="padding:26px">
      <h2 tabindex="-1" id="slip-h">Your application slip</h2>
      <p class="pg-lead">Print the slip on A4 paper or download it as a PDF.</p>
      <div class="btn-row" style="margin-top:0"><button class="btn btn-green" type="button" id="slip-print">Print slip</button><button class="btn btn-ghost" type="button" id="slip-pdf">Download PDF</button><button class="btn btn-ghost" type="button" id="slip-back">Back</button></div>
      ${slipHtml(r)}</div>`;
    $('#slip-print', host).onclick = () => printSlip(r);
    $('#slip-pdf', host).onclick = (e) => downloadSlipPdf(r, e.currentTarget);
    $('#slip-back', host).onclick = onBack;
    $('#slip-h', host).focus({ preventScroll: true }); window.scrollTo(0, 0);
  }

  /* ======================================================================
     3. PUBLIC PAGES — apply (#/apply) and status (#/status)
     ====================================================================== */

  const host = () => $('#pv-main');
  const STATES = ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Federal Capital Territory (Abuja)', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'Outside Nigeria'];
  const STEPS = ['Personal', 'Training', 'Readiness', 'Availability', 'Payment', 'Review'];
  const YN = [['yes', 'Yes'], ['no', 'No']];

  let prefill = null;           // { no } handed from the confirmation page to the status page
  let current = '';             // which public view is on screen: 'apply' | 'status' | ''

  const blank = () => ({ step: 0, token: uuid(), busy: false, file: null, fileExt: '', fileMime: '', done: null, slip: false, d: { courses: [] } });
  let S = blank();

  function banner(eyebrow, title, sub, chip) {
    return `<header class="pg-banner"><p class="eyebrow">${esc(eyebrow)}</p><h1>${title}</h1><p>${esc(sub)}</p>${chip ? `<span class="fee-chip">${chip}</span>` : ''}</header>`;
  }
  const focusHeading = () => { const h = $('#pv-main [tabindex="-1"]'); if (h) h.focus({ preventScroll: true }); };
  const toTop = () => { const b = $('#pv-main'); if (b) window.scrollTo({ top: 0 }); };

  /* ---------- validation ---------- */
  const len = (v) => String(v == null ? '' : v).trim().length;
  const digits = (v) => String(v || '').replace(/\D/g, '');
  const phoneOk = (v) => { const n = digits(v); return n.length >= 10 && n.length <= 15; };
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const todayStr = () => { const t = new Date(); return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'); };

  function validate(step, d) {
    const e = {};
    if (step === 0) {
      if (len(d.full_name) < 2) e.full_name = 'Please enter your full name.'; else if (len(d.full_name) > 120) e.full_name = 'Please keep your name under 120 characters.';
      if (!d.gender) e.gender = 'Please select your gender.';
      if (!d.dob) e.dob = 'Please enter your date of birth.';
      else if (!/^\d{4}-\d\d-\d\d$/.test(d.dob) || d.dob < '1900-01-01' || d.dob > todayStr()) e.dob = 'Please enter a valid date of birth (it cannot be in the future).';
      if (!phoneOk(d.phone)) e.phone = 'Please enter a valid phone number, for example 08012345678.';
      if (len(d.whatsapp) && !phoneOk(d.whatsapp)) e.whatsapp = 'Please enter a valid WhatsApp number or leave it blank.';
      if (!len(d.email)) e.email = 'Please enter your email address.'; else if (len(d.email) > 254 || !EMAIL.test(String(d.email).trim())) e.email = 'Please enter a valid email address.';
      if (!d.state) e.state = 'Please select your state of residence.';
      if (len(d.lga) < 2) e.lga = 'Please enter your Local Government Area.'; else if (len(d.lga) > 80) e.lga = 'Please keep this under 80 characters.';
      if (len(d.address) > 300) e.address = 'Please keep your address under 300 characters.';
    } else if (step === 1) {
      if (!d.courses || !d.courses.length) e.courses = 'Please select at least one training area.';
      if (len(d.reason) < 10) e.reason = 'Please tell us in a few words (at least 10 characters) why you want to take part.'; else if (len(d.reason) > 1000) e.reason = 'Please keep this under 1000 characters.';
      if (!d.prev) e.prev = 'Please choose Yes or No.';
      else if (d.prev === 'yes' && (len(d.prev_details) < 3 || len(d.prev_details) > 600)) e.prev_details = 'Please briefly describe the training you have received (up to 600 characters).';
    } else if (step === 2) {
      ['laptop', 'smartphone', 'internet', 'level', 'used'].forEach((k) => { if (!d[k]) e[k] = 'Please choose an answer.'; });
    } else if (step === 3) {
      ['format', 'available', 'practical'].forEach((k) => { if (!d[k]) e[k] = 'Please choose an answer.'; });
    } else if (step === 4) {
      if (!d.method) e.method = 'Please choose how you will pay.';
      else if (d.method === 'transfer' && !S.file) e.receipt = 'Please upload your payment receipt (JPG, PNG or PDF, up to 5 MB).';
    }
    return e;
  }

  function showErrors(form, errs) {
    $$('.field.invalid, .upload.invalid', form).forEach((n) => n.classList.remove('invalid'));
    $$('.err', form).forEach((n) => { n.textContent = ''; });
    let first = null;
    Object.keys(errs).forEach((k) => {
      const p = $('#e-' + k, form); if (p) p.textContent = errs[k];
      const f = $('#f-' + k, form); if (f) { f.classList.add('invalid'); if (!first) first = f; }
    });
    if (first) { const t = first.querySelector('input,select,textarea'); if (t) t.focus({ preventScroll: true }); first.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }

  function collect(form) {
    const d = S.d;
    if ($('input[name=courses]', form)) d.courses = $$('input[name=courses]:checked', form).map((i) => i.value);
    $$('input,select,textarea', form).forEach((el) => {
      if (!el.name || el.name === 'courses' || el.name === 'hp' || el.type === 'file' || el.type === 'checkbox') return;
      if (el.type === 'radio') { if (el.checked) d[el.name] = el.value; } else d[el.name] = el.value;
    });
  }

  /* ---------- field builders ---------- */
  const fld = (id, label, input, opt) => `<div class="field" id="f-${id}"><label for="${id}">${label}${opt ? ' <span class="opt">(optional)</span>' : ''}</label>${input}<p class="err" id="e-${id}" role="alert"></p></div>`;
  const inp = (id, v, extra) => `<input id="${id}" name="${id}" value="${esc(v || '')}" ${extra || ''}>`;
  const radios = (name, label, val, opts) => `<fieldset class="field" id="f-${name}"><legend class="pg-q">${label}</legend><div class="choices">${opts.map(([v, l]) => `<label class="choice"><input type="radio" name="${name}" value="${esc(v)}"${val === v ? ' checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div><p class="err" id="e-${name}" role="alert"></p></fieldset>`;

  function stepHtml(n) {
    const d = S.d;
    if (n === 0) return `<h2 tabindex="-1">Section A: Personal information</h2><p class="pg-lead">Tell us about yourself. Fields without “optional” are required.</p>
      ${fld('full_name', 'Full name', inp('full_name', d.full_name, 'autocomplete="name" maxlength="120"'))}
      <div class="row2">${radios('gender', 'Gender', d.gender, [['male', 'Male'], ['female', 'Female']])}
      ${fld('dob', 'Date of birth', inp('dob', d.dob, `type="date" min="1900-01-01" max="${todayStr()}" autocomplete="bday"`))}</div>
      <div class="row2">${fld('phone', 'Phone number', inp('phone', d.phone, 'type="tel" inputmode="tel" autocomplete="tel" maxlength="25" placeholder="08012345678"'))}
      ${fld('whatsapp', 'WhatsApp number', inp('whatsapp', d.whatsapp, 'type="tel" inputmode="tel" maxlength="25"'), true)}</div>
      ${fld('email', 'Email address', inp('email', d.email, 'type="email" autocomplete="email" maxlength="254"'))}
      <div class="row2">${fld('state', 'State of residence', `<select id="state" name="state" autocomplete="address-level1"><option value="">Select your state</option>${STATES.map((s) => `<option${d.state === s ? ' selected' : ''}>${esc(s)}</option>`).join('')}</select>`)}
      ${fld('lga', 'Local Government Area', inp('lga', d.lga, 'maxlength="80"'))}</div>
      ${fld('address', 'Residential address', `<textarea id="address" name="address" rows="2" maxlength="300">${esc(d.address || '')}</textarea>`, true)}`;
    if (n === 1) return `<h2 tabindex="-1">Section B: Training information</h2><p class="pg-lead">Choose the training areas you would like to learn. You may select more than one.</p>
      <fieldset class="field" id="f-courses"><legend class="pg-q">Which digital skills are you interested in learning?</legend><div class="courses">${SET.courses.map((c) => `<label class="course"><input type="checkbox" name="courses" value="${esc(c.slug)}"${(d.courses || []).includes(c.slug) ? ' checked' : ''}><span class="tick" aria-hidden="true"></span><span class="ct">${esc(c.title)}</span></label>`).join('')}</div><p class="err" id="e-courses" role="alert"></p></fieldset>
      ${fld('reason', 'Why do you want to participate in this training?', `<textarea id="reason" name="reason" rows="4" maxlength="1000">${esc(d.reason || '')}</textarea>`)}
      ${radios('prev', 'Have you received previous digital skills training?', d.prev, YN)}
      <div id="prev-wrap"${d.prev === 'yes' ? '' : ' hidden'}>${fld('prev_details', 'Briefly describe the training you have received', `<textarea id="prev_details" name="prev_details" rows="3" maxlength="600">${esc(d.prev_details || '')}</textarea>`)}</div>`;
    if (n === 2) return `<h2 tabindex="-1">Section C: Digital readiness</h2><p class="pg-lead">Owning a laptop is not compulsory. These answers only help us plan.</p>
      ${radios('laptop', 'Do you own a laptop?', d.laptop, YN)}${radios('smartphone', 'Do you own a smartphone?', d.smartphone, YN)}
      ${radios('internet', 'Do you have access to the internet?', d.internet, [['yes', 'Yes'], ['no', 'No'], ['sometimes', 'Sometimes']])}
      ${radios('level', 'How would you rate your computer knowledge?', d.level, [['beginner', 'Beginner'], ['intermediate', 'Intermediate'], ['advanced', 'Advanced']])}
      ${radios('used', 'Have you used a computer before?', d.used, YN)}`;
    if (n === 3) return `<h2 tabindex="-1">Section D: Training availability</h2><p class="pg-lead">Tell us how you would like to take part.</p>
      ${radios('format', 'Preferred training format', d.format, [['physical', 'Physical'], ['online', 'Online'], ['hybrid', 'Hybrid']])}
      ${radios('available', 'Are you available to attend the training?', d.available, YN)}
      ${radios('practical', 'Are you willing to participate in practical exercises?', d.practical, YN)}`;
    if (n === 4) return paymentHtml();
    return reviewHtml();
  }

  function paymentHtml() {
    const d = S.d;
    return `<h2 tabindex="-1">Payment</h2><p class="pg-lead">The programme fee is <b>${money(SET.fee)}</b>. Choose how you will pay.</p>
      <fieldset class="field" id="f-method"><legend class="pg-q">Payment method</legend><div class="pay-opts">
        <label class="pay-opt"><input type="radio" name="method" value="cash"${d.method === 'cash' ? ' checked' : ''}><b>Cash</b><small>Pay the programme coordinator in person</small></label>
        <label class="pay-opt"><input type="radio" name="method" value="transfer"${d.method === 'transfer' ? ' checked' : ''}><b>Online transfer</b><small>Pay by bank transfer, then upload your receipt</small></label>
      </div><p class="err" id="e-method" role="alert"></p></fieldset>
      <div id="pay-panel" class="pay-panel" aria-live="polite">${payPanel(d.method)}</div>`;
  }

  function payPanel(method) {
    if (method === 'cash') return `<div class="cash-note"><strong>CASH PAYMENT INSTRUCTIONS</strong>
      <p>You have selected cash payment. Please visit the programme coordinator to complete your payment and obtain payment confirmation.</p>
      <p>Your payment will remain pending until the programme coordinator confirms receipt of your payment.</p></div>`;
    if (method === 'transfer') return `<div class="opay-card"><div class="opay-top"><p class="opay-bank">Bank: ${esc(PROG.bank.name)}</p><span class="opay-amt">${money(SET.fee)}</span></div>
      <p class="opay-lbl">Account number</p><p class="opay-no" id="acct-no">${esc(PROG.bank.number)}</p>
      <p class="opay-lbl">Account name</p><p class="opay-name">${esc(PROG.bank.holder)}</p>
      <button type="button" class="btn copy-btn" id="copy-acct">Copy account number</button></div>
      <p class="pay-warn">After completing your transfer, upload your payment receipt for verification. Your payment will only be confirmed after the administrator reviews your submission.</p>
      <div class="upload" id="f-receipt"><label for="receipt">Payment receipt (required)</label>
        <input type="file" id="receipt" accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf">
        <p class="pg-hint">JPG, JPEG, PNG or PDF, up to 5 MB.</p>
        <div id="receipt-chip">${S.file ? chipHtml() : ''}</div><p class="err" id="e-receipt" role="alert"></p></div>`;
    return '';
  }
  const chipHtml = () => `<span class="file-chip">&#10003; ${esc(S.file.name)} (${(S.file.size / 1024).toFixed(0)} KB)</span>`;

  async function checkFile(f) {
    if (!f) return { ok: false, msg: 'Please choose a file.' };
    if (f.size < 1) return { ok: false, msg: 'That file is empty.' };
    if (f.size > PROG.maxBytes) return { ok: false, msg: 'That file is larger than 5 MB.' };
    const head = new Uint8Array(await f.slice(0, 8).arrayBuffer());
    const is = (...b) => b.every((v, i) => head[i] === v);
    if (is(0xff, 0xd8, 0xff)) return { ok: true, ext: 'jpg', mime: 'image/jpeg' };
    if (is(0x89, 0x50, 0x4e, 0x47)) return { ok: true, ext: 'png', mime: 'image/png' };
    if (is(0x25, 0x50, 0x44, 0x46)) return { ok: true, ext: 'pdf', mime: 'application/pdf' };
    return { ok: false, msg: 'Only JPG, JPEG, PNG or PDF files are accepted.' };
  }

  const PRIVACY = `<h4>Who we are</h4><p>This programme is organised by SolexGift Tech Limited.</p>
    <h4>What we collect</h4><p>The details you type into this form (name, gender, date of birth, phone, WhatsApp, email, state, local government area, optional address, training choices and your answers about your readiness and availability), your chosen payment method and, for online transfers, the payment receipt you upload. We never ask for your BVN, NIN or bank account details.</p>
    <h4>How we use it</h4><p>To process your application, contact you about the programme, verify your payment, plan the training and decide admission. We do not sell your information.</p>
    <h4>How it is stored and protected</h4><p>Your application is stored in a secured database. Receipts are kept in private storage that is not publicly accessible. Only authorised programme administrators can view applications and receipts. You can see your own application status only by giving your application number together with your registered phone number.</p>
    <h4>Who sees it</h4><p>Authorised SolexGift Tech Limited programme staff. We share information with others only where the law requires it.</p>
    <h4>Your choices</h4><p>You may ask us to correct or remove your information by contacting SolexGift Tech Limited through the contact details on this website. Information is kept only as long as needed to run the programme and its records.</p>`;

  function reviewHtml() {
    const d = S.d;
    const sec = (title, step, rows) => `<section><h3>${title}<button type="button" class="link-btn" data-goto="${step}">Edit</button></h3><dl>${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v === '' || v == null ? '<span class="muted">Not provided</span>' : esc(v)}</dd>`).join('')}</dl></section>`;
    const yes = (v) => (v === 'yes' ? 'Yes' : v === 'no' ? 'No' : cap(v));
    return `<h2 tabindex="-1">Review your application</h2><p class="pg-lead">Check everything carefully. Use “Edit” to change a section. Nothing is submitted until you press the final button.</p>
      <div class="rv">
      ${sec('Personal information', 0, [['Full name', d.full_name], ['Gender', cap(d.gender)], ['Date of birth', fmtDay(d.dob)], ['Phone number', d.phone], ['WhatsApp number', d.whatsapp], ['Email address', d.email], ['State of residence', d.state], ['Local Government Area', d.lga], ['Residential address', d.address]])}
      ${sec('Training information', 1, [['Training areas', (d.courses || []).map(courseTitle).join('\n')], ['Reason for applying', d.reason], ['Previous digital skills training', yes(d.prev)], ...(d.prev === 'yes' ? [['Training received', d.prev_details]] : [])])}
      ${sec('Digital readiness', 2, [['Owns a laptop', yes(d.laptop)], ['Owns a smartphone', yes(d.smartphone)], ['Internet access', yes(d.internet)], ['Computer knowledge', cap(d.level)], ['Has used a computer', yes(d.used)]])}
      ${sec('Training availability', 3, [['Preferred format', cap(d.format)], ['Available to attend', yes(d.available)], ['Willing to do practical exercises', yes(d.practical)]])}
      ${sec('Payment', 4, [['Programme fee', money(SET.fee)], ['Payment method', methodLabel(d.method)], ...(d.method === 'transfer' ? [['Payment receipt', S.file ? S.file.name : '']] : [])])}
      </div>
      <h3 style="margin:26px 0 8px">Privacy notice</h3><div class="privacy" tabindex="0" role="region" aria-label="Privacy notice">${PRIVACY}</div>
      <div class="field" id="f-privacy" style="margin-top:16px"><label class="consent"><input type="checkbox" id="privacy"${S.consent ? ' checked' : ''}><span>I have read the privacy notice and I agree that SolexGift Tech Limited may collect and use my information as described. I confirm that the details above are correct.</span></label><p class="err" id="e-privacy" role="alert"></p></div>
      <div class="hp" aria-hidden="true"><label>Leave this empty<input name="hp" tabindex="-1" autocomplete="off"></label></div>`;
  }

  function renderApply() {
    const h = host(); if (!h) return;
    if (S.done) { renderDone(); return; }
    if (!D.sb) { h.innerHTML = banner('Programme', 'Apply now', progTitle()) + `<div class="pg-card"><h2 tabindex="-1">Applications are unavailable right now</h2><p>This website is not connected to its database yet, so applications cannot be taken. Please try again later.</p><p><a class="btn btn-primary" href="#programme">Back to the programme</a></p></div>`; return; }
    if (!SET.open) { h.innerHTML = banner('Programme', 'Apply now', progTitle()) + `<div class="pg-card"><h2 tabindex="-1">Applications are closed</h2><p>Applications for the ${esc(progTitle())} are not being accepted at the moment.${SET.closedMessage ? ' ' + esc(SET.closedMessage) : ''} You can still check an existing application.</p><p class="btn-row"><a class="btn btn-green" href="#/status">Check application status</a><a class="btn btn-ghost" href="#programme">Back to the programme</a></p></div>`; return; }
    const n = S.step, pct = Math.round((n / (STEPS.length - 1)) * 100);
    h.innerHTML = banner('SolexGift Tech Limited', esc(progTitle()), 'Application form', 'Programme fee ' + money(SET.fee)) +
      `<div class="pg-stepper"><p class="pg-stepnow" aria-live="polite">Step ${n + 1} of ${STEPS.length}: ${STEPS[n]}</p>
        <div class="pg-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Application progress"><i style="--p:${Math.max(pct, 6)}"></i></div>
        <ol class="pg-steps-list">${STEPS.map((s, i) => `<li class="${i < n ? 'done' : i === n ? 'now' : ''}"><b>${i < n ? '&#10003;' : i + 1}</b><span>${s}</span></li>`).join('')}</ol></div>
      <form class="pg-card" id="apply-form" novalidate><div class="pg-form">${stepHtml(n)}</div>
        <div class="pg-nav"><span>${n > 0 ? '<button class="btn btn-ghost" type="button" id="btn-back">Back</button>' : '<a class="btn btn-ghost" href="#programme">Cancel</a>'}</span>
        <span style="display:flex;gap:12px;align-items:center"><span class="status" id="apply-status" role="alert"></span>${n < STEPS.length - 1 ? '<button class="btn btn-primary" type="submit" id="btn-next">Continue</button>' : '<button class="btn btn-green" type="submit" id="btn-submit">Submit application</button>'}</span></div></form>`;
    wireApply();
    toTop(); focusHeading();
  }

  function wireApply() {
    const form = $('#apply-form'), n = S.step;
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (S.busy) return;
      collect(form);
      if (n === 5) { S.consent = $('#privacy', form).checked; }
      const errs = n === 5 ? (S.consent ? {} : { privacy: 'Please accept the privacy notice to submit your application.' }) : validate(n, S.d);
      showErrors(form, errs);
      if (Object.keys(errs).length) return;
      if (n < STEPS.length - 1) { S.step = n + 1; renderApply(); return; }
      // final: re-validate everything, jump to the first broken section
      for (let i = 0; i < 5; i++) { if (Object.keys(validate(i, S.d)).length) { S.step = i; renderApply(); $('#apply-status') && ($('#apply-status').textContent = 'Please complete this section before submitting.'); return; } }
      await submit(form, $('input[name=hp]', form).value);
    });
    const back = $('#btn-back'); if (back) back.onclick = () => { collect(form); S.step = n - 1; renderApply(); };
    $$('[data-goto]', form).forEach((b) => { b.onclick = () => { S.consent = $('#privacy', form).checked; S.step = Number(b.dataset.goto); renderApply(); }; });
    if (n === 1) $$('input[name=prev]', form).forEach((r) => r.addEventListener('change', () => { $('#prev-wrap').hidden = r.value !== 'yes' || !r.checked; }));
    if (n === 4) {
      const panel = $('#pay-panel');
      const bind = () => {
        const c = $('#copy-acct'); if (c) c.onclick = async () => {
          try { await navigator.clipboard.writeText(PROG.bank.number); } catch (e) {
            const t = document.createElement('textarea'); t.value = PROG.bank.number; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e2) { /* ignore */ } t.remove();
          }
          c.textContent = 'Copied ✓'; toast('Account number copied.'); setTimeout(() => { c.textContent = 'Copy account number'; }, 2200);
        };
        const f = $('#receipt'); if (f) f.onchange = async () => {
          const file = f.files[0], chip = $('#receipt-chip'), er = $('#e-receipt'), box = $('#f-receipt');
          er.textContent = ''; box.classList.remove('invalid');
          if (!file) { S.file = null; chip.innerHTML = ''; return; }
          const r = await checkFile(file);
          if (!r.ok) { S.file = null; f.value = ''; chip.innerHTML = ''; er.textContent = r.msg; box.classList.add('invalid'); return; }
          S.file = file; S.fileExt = r.ext; S.fileMime = r.mime; S.token = uuid();   // new file => fresh submission token
          chip.innerHTML = chipHtml();
        };
      };
      $$('input[name=method]', form).forEach((r) => r.addEventListener('change', () => { S.d.method = r.value; panel.innerHTML = payPanel(r.value); bind(); }));
      bind();
    }
  }

  async function submit(form, hp) {
    const d = S.d, btn = $('#btn-submit'), st = $('#apply-status');
    S.busy = true; btn.disabled = true; btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Submitting…'; st.textContent = ''; st.className = 'status';
    try {
      const sb = D.sb; if (!sb) throw new Error('offline');
      let path = null, fname = null;
      if (d.method === 'transfer') {
        path = `incoming/${S.token}/receipt.${S.fileExt}`; fname = S.file.name;
        const up = await sb.storage.from(PROG.bucket).upload(path, S.file, { contentType: S.fileMime, cacheControl: '3600', upsert: false });
        if (up.error && !/already exists|duplicate|409/i.test(String(up.error.message) + String(up.error.statusCode))) throw up.error;
      }
      const yn = (v) => v === 'yes';
      const { data, error } = await sb.rpc('submit_application', {
        p_token: S.token, p_full_name: d.full_name.trim(), p_gender: d.gender, p_dob: d.dob, p_phone: d.phone.trim(),
        p_whatsapp: len(d.whatsapp) ? d.whatsapp.trim() : null, p_email: d.email.trim(), p_state: d.state, p_lga: d.lga.trim(),
        p_address: len(d.address) ? d.address.trim() : null, p_courses: d.courses, p_reason: d.reason.trim(),
        p_prev: yn(d.prev), p_prev_details: d.prev === 'yes' ? d.prev_details.trim() : null, p_laptop: yn(d.laptop), p_smartphone: yn(d.smartphone),
        p_internet: d.internet, p_level: d.level, p_used: yn(d.used), p_format: d.format, p_available: yn(d.available), p_practical: yn(d.practical),
        p_privacy: true, p_method: d.method, p_receipt_path: path, p_receipt_name: fname, p_hp: hp || '',
      });
      if (error) throw error;
      const res = Array.isArray(data) ? data[0] : data;
      S.done = {
        res, name: res.full_name,
        rec: slipRec({ no: res.application_no, name: res.full_name, gender: d.gender, dob: d.dob, phone: d.phone.trim(), email: d.email.trim(), state: d.state, lga: d.lga.trim(), courses: d.courses.map(courseTitle), method: res.payment_method, created: res.created_at }),
      };
      S.d = { courses: [] }; S.file = null; S.consent = false; S.step = 0; S.token = uuid();
      renderDone();
    } catch (er) {
      S.busy = false; btn.disabled = false; btn.textContent = 'Submit application';
      st.textContent = pgError(er); st.classList.add('bad');
      return;
    }
    S.busy = false;
  }

  function renderDone() {
    const h = host(), { res, rec } = S.done;
    const cash = res.payment_method === 'cash';
    h.innerHTML = `<section class="success-hero" aria-live="polite"><div class="confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <svg class="check-ring" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36"/><path d="M24 41l11 11 22-24"/></svg>
        <h1 tabindex="-1">APPLICATION SUCCESSFUL!</h1>
        <p>Congratulations! Your application for the ${esc(progTitle())}, organised by SolexGift Tech Limited, has been successfully submitted.</p>
        <p>Please keep your application number safe. You can use it to check your application and admission status through our website.</p></section>
      <div class="pg-card" style="margin-top:22px;animation:none">
        <div class="kv"><div><small>Applicant</small><b>${esc(res.full_name)}</b></div><div><small>Application number</small><b class="appno" id="done-no">${esc(res.application_no)}</b></div>
          <div><small>Submission date</small><b>${esc(fmtStamp(res.created_at))}</b></div><div><small>Application status</small><b>${appBadge(res.application_status, true)}</b></div>
          <div><small>Payment status</small><b>${payBadge(res.payment_status, true)}</b></div><div><small>Payment method</small><b>${esc(methodLabel(res.payment_method))}</b></div></div>
        <p class="fine-note">${cash ? 'Your payment is pending. Please visit the programme coordinator to pay and obtain payment confirmation.' : 'Your payment receipt has been received. Your payment will only be confirmed after an administrator verifies it.'} “Successful” means your application was submitted; it does not mean you have been admitted.</p>
        <div class="btn-row"><button class="btn btn-green" type="button" id="done-print">PRINT APPLICATION SLIP</button><button class="btn btn-primary" type="button" id="done-status">CHECK APPLICATION STATUS</button><button class="btn btn-ghost" type="button" id="done-another">Apply for another person</button><a class="btn btn-ghost" href="#home">Back to website</a></div></div>`;
    $('#done-print').onclick = () => { slipPanel($('#pv-main'), rec, () => { renderDone(); }); };
    $('#done-another').onclick = () => { S.done = null; S.d = { courses: [] }; renderApply(); };
    $('#done-status').onclick = () => { prefill = { no: res.application_no }; location.hash = '#/status'; };
    toTop(); focusHeading();
  }

  /* ---------- status page ---------- */

  function renderStatus(result, msg) {
    const h = host(); if (!h) return;
    const pf = prefill || {}; prefill = null;
    h.innerHTML = banner('Applicant portal', 'Check application status', 'Enter your application number and the phone number you applied with. No account is needed.') +
      `<div class="pg-card"><h2 tabindex="-1">Find your application</h2>
        <form class="pg-form check-form" id="status-form" novalidate>
          ${fld('no', 'Application number', inp('no', pf.no || '', 'autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="SGT/DSEP/' + SET.year + '/0001" maxlength="40"'))}
          ${fld('ph', 'Registered phone number', inp('ph', '', 'type="tel" inputmode="tel" autocomplete="tel" maxlength="25" placeholder="08012345678"'))}
          <div class="form-foot"><button class="btn btn-green" type="submit" id="btn-check">CHECK STATUS</button><span class="status" id="chk-status" role="alert"></span></div>
        </form><div id="status-result" aria-live="polite"></div></div>`;
    const form = $('#status-form'), out = $('#status-result');
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const no = $('#no').value.trim().toUpperCase().replace(/-/g, '/'), ph = $('#ph').value;
      const errs = {};
      if (!/^SGT\/DSEP\/\d{4}\/\d{4,}$/.test(no)) errs.no = 'Please enter your application number, for example SGT/DSEP/' + SET.year + '/0001.';
      if (!phoneOk(ph)) errs.ph = 'Please enter the phone number you applied with.';
      showErrors(form, errs); out.innerHTML = '';
      if (Object.keys(errs).length) return;
      const btn = $('#btn-check'), st = $('#chk-status'); st.textContent = ''; st.className = 'status';
      if (!D.sb) { st.textContent = 'The status service is not available right now.'; st.classList.add('bad'); return; }
      btn.disabled = true; btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Checking…';
      try {
        const { data, error } = await D.sb.rpc('check_application_status', { p_no: no, p_phone: ph });
        if (error) throw error;
        if (!data) { st.textContent = 'No application matches that number and phone number. Please check both and try again.'; st.classList.add('bad'); }
        else showStatus(data, out);
      } catch (er) { st.textContent = pgError(er); st.classList.add('bad'); }
      finally { btn.disabled = false; btn.textContent = 'CHECK STATUS'; }
    });
    toTop(); focusHeading();
    if (pf.no) { const p = $('#ph'); if (p) p.focus(); }
  }

  function showStatus(r, out) {
    const rec = slipRec({ no: r.application_no, name: r.full_name, gender: r.gender, dob: r.date_of_birth, phone: r.phone, email: r.email, state: r.state, lga: r.lga, courses: r.courses || [], method: r.payment_method, created: r.created_at });
    out.innerHTML = `<hr style="border:0;border-top:1px solid var(--border);margin:26px 0">
      <div class="kv"><div><small>Applicant</small><b>${esc(r.full_name)}</b></div><div><small>Application number</small><b class="appno">${esc(r.application_no)}</b></div>
        <div><small>Application date</small><b>${esc(fmtStamp(r.created_at))}</b></div><div><small>Payment method</small><b>${esc(methodLabel(r.payment_method))}</b></div></div>
      <p class="pg-q" style="margin-bottom:6px">Selected training areas</p><div class="tags">${(r.courses || []).map((c) => `<span class="tag">${esc(c)}</span>`).join('')}</div>
      <div class="status-grid"><div class="status-box"><h3>Application status</h3>${appBadge(r.application_status, true)}<p>${esc(APP_NOTE[r.application_status] || '')}</p></div>
        <div class="status-box"><h3>Payment status</h3>${payBadge(r.payment_status, true)}<p>${esc(PAY_NOTE[r.payment_status] || '')}${r.payment_status === 'payment_rejected' && r.payment_note ? ' Reason: ' + esc(r.payment_note) : ''}</p></div></div>
      <p class="fine-note">Your application status and payment status are separate. A confirmed payment does not by itself mean you have been admitted.</p>
      <div class="btn-row"><button class="btn btn-ghost" type="button" id="st-print">Print application slip</button><button class="btn btn-ghost" type="button" id="st-pdf">Download slip (PDF)</button></div>`;
    $('#st-print').onclick = () => printSlip(rec);
    $('#st-pdf').onclick = (e) => downloadSlipPdf(rec, e.currentTarget);
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- register the two views with the site router ---------- */

  D.views.apply = {
    title: 'Apply',
    show() {
      if (current === 'apply') return;
      current = 'apply';
      if (SET.loaded || !D.sb) renderApply();
      else { host().innerHTML = '<p class="muted" style="padding:40px 0">Loading…</p>'; loadProgramme().then(() => { if (current === 'apply') renderApply(); }); }
    },
    hide() { if (current === 'apply') current = ''; },
  };
  D.views.status = {
    title: 'Check application status',
    show() { if (current !== 'status') { current = 'status'; renderStatus(); } },
    hide() { if (current === 'status') current = ''; },
  };

  /* ======================================================================
     4. OWNER DASHBOARD — "Programme" tab
     ====================================================================== */

  const AD = {
    sub: 'overview', apps: [], pays: new Map(), rcpts: new Map(), courses: [], stats: null, set: null,
    open: new Set(), shown: 100, panel: null, sb: null, wired: false,
    f: { q: '', app: '', pay: '', course: '', method: '', pstat: 'action' },
  };
  const SUBS = [['overview', 'Overview'], ['applicants', 'Applicants'], ['payments', 'Payments'], ['approved', 'Approved list'], ['settings', 'Settings']];
  const MAX_ROWS = 5000;

  async function fetchAll(table, order) {
    let all = [];
    for (let from = 0; from < MAX_ROWS; from += 1000) {
      let q = AD.sb.from(table).select('*');
      if (order) q = q.order(order, { ascending: false });
      const { data, error } = await q.range(from, from + 999);
      if (error) throw error;
      all = all.concat(data || []);
      if (!data || data.length < 1000) break;
    }
    return all;
  }

  async function refreshAll() {
    const sb = AD.sb;
    const [stats, apps, pays, rc, courses, set] = await Promise.all([
      sb.rpc('admin_programme_stats'), fetchAll('applicants', 'created_at'), fetchAll('application_payments'), fetchAll('payment_receipts'),
      sb.from('training_courses').select('*').order('sort_order'), sb.from('programme_settings').select('*').eq('id', 1).maybeSingle(),
    ]);
    if (stats.error) throw stats.error;
    AD.stats = stats.data; AD.apps = apps;
    AD.pays = new Map(pays.map((p) => [p.applicant_id, p])); AD.rcpts = new Map(rc.map((r) => [r.applicant_id, r]));
    AD.courseRows = courses.data || [];
    AD.courses = AD.courseRows.map((c) => ({ slug: c.slug, title: c.title }));
    AD.set = set.data || null;
  }

  const cTitle = (slug) => (AD.courses.find((c) => c.slug === slug) || { title: slug }).title;

  function draw() {
    const p = AD.panel; if (!p) return;
    p.innerHTML = `<div class="od-sub" role="group" aria-label="Programme sections">${SUBS.map(([k, l]) => `<button type="button" data-sub="${k}" aria-pressed="${AD.sub === k}">${l}</button>`).join('')}</div><div id="pg-content"></div>`;
    drawContent();
  }

  function drawContent() {
    const c = $('#pg-content', AD.panel); if (!c) return;
    $$('[data-sub]', AD.panel).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sub === AD.sub)));
    if (AD.sub === 'overview') c.innerHTML = overviewHtml();
    else if (AD.sub === 'settings') c.innerHTML = settingsHtml();
    else c.innerHTML = listViewHtml(AD.sub);
    if (AD.sub === 'settings') wireSettings();
  }

  function overviewHtml() {
    const s = AD.stats || {};
    const t = (n, label, cls) => `<div class="stat ${cls || ''}"><b>${Number(s[n] || 0)}</b><span>${label}</span></div>`;
    return `<h2 style="font-size:1.3rem;margin-bottom:6px">${esc(progTitle())}</h2>
      <p class="muted small" style="margin:0 0 18px">Programme fee ${esc(money(AD.set ? AD.set.fee : SET.fee))} &middot; Applications ${AD.set && !AD.set.applications_open ? 'closed' : 'open'}</p>
      <div class="stats wide">${t('total', 'Total applications')}${t('successful', 'Successful applications', 'good')}${t('under_review', 'Under review', 'warn')}${t('approved', 'Approved applicants', 'good')}${t('not_approved', 'Not approved', 'bad')}
      ${t('pending_payment', 'Pending payments', 'warn')}${t('payment_submitted', 'Payment submissions to verify', 'warn')}${t('payment_confirmed', 'Confirmed payments', 'good')}${t('payment_rejected', 'Rejected payments', 'bad')}${t('cash', 'Cash payments')}${t('transfer', 'Online transfer payments')}</div>
      <div class="pg-actions"><button class="btn btn-primary btn-sm" type="button" data-sub-go="payments">Verify payments</button><button class="btn btn-ghost btn-sm" type="button" data-sub-go="applicants">View applicants</button><button class="btn btn-ghost btn-sm" type="button" id="pg-export-all">Export all to Excel</button></div>`;
  }

  function settingsHtml() {
    const s = AD.set || { fee: SET.fee, applications_open: SET.open };
    const upgraded = !!(AD.set && 'cohort_year' in AD.set);
    const dis = upgraded ? '' : ' disabled';
    const v = (k, d) => esc(s[k] != null && s[k] !== '' ? s[k] : d);
    const fieldRow = (id, label, input, hint) => `<div class="field" id="f-${id}"><label for="set-${id}">${label}</label>${input}${hint ? `<p class="pg-hint">${hint}</p>` : ''}<p class="err" id="e-${id}" role="alert"></p></div>`;
    const rows = (AD.courseRows || []).map((c) => `
      <div class="course-row" data-course="${esc(c.slug)}">
        <div class="field"><label for="ct-${esc(c.slug)}">Training area</label><input id="ct-${esc(c.slug)}" data-ct-title maxlength="120" value="${esc(c.title)}"></div>
        ${'description' in c ? `<div class="field"><label for="cd-${esc(c.slug)}">Short description <span class="opt">(optional)</span></label><input id="cd-${esc(c.slug)}" data-ct-desc maxlength="200" value="${esc(c.description || '')}"></div>` : ''}
        <div class="field cr-order"><label for="co-${esc(c.slug)}">Order</label><input id="co-${esc(c.slug)}" data-ct-order type="number" step="1" value="${esc(c.sort_order == null ? 0 : c.sort_order)}"></div>
        <label class="pg-toggle cr-active"><input type="checkbox" data-ct-active${c.active ? ' checked' : ''}><span>Offered</span></label>
        <button class="btn btn-ghost btn-sm" type="button" data-ct-save>Save</button>
      </div>`).join('');
    return `<form class="form pg-set" id="pg-set-form" novalidate><h2 style="font-size:1.3rem">Programme settings</h2>
      ${upgraded ? '' : `<p class="notice" style="margin:0">Fee and open/closed work now. To also change the <b>cohort year, programme name, theme, bank details</b> and manage <b>training areas</b>, run <code>programme-settings-upgrade.sql</code> once in the Supabase SQL Editor, then reload this page.</p>`}
      <label class="pg-toggle"><input type="checkbox" id="set-open"${s.applications_open ? ' checked' : ''}><span><b>Accepting applications</b><br><span class="muted small">Untick to stop applications: the form is closed immediately and the website shows &ldquo;Applications closed&rdquo;.</span></span></label>
      ${fieldRow('closed', 'Message when closed <span class="opt">(optional)</span>', `<textarea id="set-closed" rows="2" maxlength="500"${dis}>${v('closed_message', '')}</textarea>`, 'Shown on the application page while applications are closed, e.g. &ldquo;The 2026 cohort is full. The next cohort opens in January.&rdquo;')}
      <h3 style="font-size:1.05rem;margin-top:6px">Cohort</h3>
      ${fieldRow('name', 'Programme name', `<input id="set-name" maxlength="120" value="${v('programme_name', SET.name)}"${dis}>`, 'Shown with the year everywhere: the website, the application form, slips and Excel file names.')}
      ${fieldRow('year', 'Cohort year', `<input id="set-year" type="number" min="2000" max="2100" step="1" inputmode="numeric" value="${v('cohort_year', SET.year)}"${dis}>`, 'Change this when you open a new cohort (for example 2027).')}
      ${fieldRow('theme', 'Programme theme', `<input id="set-theme" maxlength="200" value="${v('theme', PROG.theme)}"${dis}>`, '')}
      <h3 style="font-size:1.05rem;margin-top:6px">Programme photo</h3>
      <div class="field pg-photo"><img id="photo-prev" src="${esc((AD.set && AD.set.photo_url) || 'ict-lab.jpg')}" alt="Current programme photo" onerror="this.onerror=null;this.src='ict-lab.jpg'">
        <p class="pg-hint">Shown at the top of the home page and on the programme card. Use a wide JPG, PNG or WebP photo under 5 MB.</p>
        ${upgraded ? `<div class="pg-photo-btns"><input type="file" id="photo-file" accept="image/jpeg,image/png,image/webp" hidden><button class="btn btn-ghost btn-sm" type="button" id="photo-pick">Upload new photo</button><button class="btn btn-ghost btn-sm" type="button" id="photo-reset">Use original photo</button></div><p class="status" id="photo-status" role="status" aria-live="polite"></p>` : ''}</div>
      <h3 style="font-size:1.05rem;margin-top:6px">Fee and payment</h3>
      ${fieldRow('fee', 'Programme fee (&#8358;)', `<input id="set-fee" type="number" min="0" step="0.01" inputmode="decimal" value="${esc(s.fee)}">`, 'Shown on the website and recorded on each new application. Applications already submitted keep the amount they were recorded with.')}
      ${fieldRow('bank', 'Bank name', `<input id="set-bank" maxlength="60" value="${v('bank_name', PROG.bank.name)}"${dis}>`, '')}
      ${fieldRow('acct', 'Account number', `<input id="set-acct" inputmode="numeric" maxlength="20" value="${v('bank_account_number', PROG.bank.number)}"${dis}>`, 'Shown to applicants who choose online transfer.')}
      ${fieldRow('holder', 'Account name', `<input id="set-holder" maxlength="100" value="${v('bank_account_name', PROG.bank.holder)}"${dis}>`, '')}
      <div class="form-foot"><button class="btn btn-primary" type="submit">Save settings</button><p class="status" id="set-status" role="status" aria-live="polite"></p></div></form>
      ${upgraded ? `<section class="pg-courses" aria-labelledby="pgc-h"><h2 id="pgc-h" style="font-size:1.3rem">Training areas</h2>
        <p class="muted small">Rename, reorder, or untick &ldquo;Offered&rdquo; to hide an area from new applicants. Areas are never deleted, so earlier applications keep their data.</p>
        <div id="course-rows">${rows}</div>
        <div class="course-row course-add"><div class="field"><label for="new-ct">Add a training area</label><input id="new-ct" maxlength="120" placeholder="e.g. Data Analysis with Power BI"></div><button class="btn btn-primary btn-sm" type="button" id="add-ct">Add</button></div>
        <p class="status" id="course-status" role="status" aria-live="polite"></p></section>` : ''}`;
  }

  function wireSettings() {
    const form = $('#pg-set-form');
    const upgraded = !!(AD.set && 'cohort_year' in AD.set);
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const st = $('#set-status'); st.textContent = ''; st.className = 'status';
      const bad = (id, msg) => { $('#f-' + id).classList.add('invalid'); $('#e-' + id).textContent = msg; return true; };
      ['closed', 'name', 'year', 'theme', 'fee', 'bank', 'acct', 'holder'].forEach((id) => { const f = $('#f-' + id); if (f) { f.classList.remove('invalid'); $('#e-' + id).textContent = ''; } });
      const fee = Number($('#set-fee').value);
      let err = false;
      if ($('#set-fee').value.trim() === '' || !isFinite(fee) || fee < 0 || fee > 100000000) err = bad('fee', 'Please enter a valid amount of 0 or more.') || err;
      const payload = { fee, applications_open: $('#set-open').checked };
      if (upgraded) {
        const name = $('#set-name').value.trim(), year = Number($('#set-year').value), theme = $('#set-theme').value.trim();
        const bank = $('#set-bank').value.trim(), acct = $('#set-acct').value.replace(/\s+/g, ''), holder = $('#set-holder').value.trim(), closed = $('#set-closed').value.trim();
        if (name.length < 3 || name.length > 120) err = bad('name', 'Enter a programme name (3 to 120 characters).') || err;
        if (!Number.isInteger(year) || year < 2000 || year > 2100) err = bad('year', 'Enter a four-digit year, for example 2027.') || err;
        if (theme.length > 200) err = bad('theme', 'Keep the theme under 200 characters.') || err;
        if (bank.length < 2) err = bad('bank', 'Enter the bank name.') || err;
        if (!/^\d{6,20}$/.test(acct)) err = bad('acct', 'Enter the account number (6 to 20 digits).') || err;
        if (holder.length < 2) err = bad('holder', 'Enter the account name.') || err;
        if (closed.length > 500) err = bad('closed', 'Keep the message under 500 characters.') || err;
        Object.assign(payload, { programme_name: name, cohort_year: year, theme, bank_name: bank, bank_account_number: acct, bank_account_name: holder, closed_message: closed || null });
      }
      if (err) return;
      const { data, error } = await AD.sb.from('programme_settings').update(payload).eq('id', 1).select().maybeSingle();
      if (error || !data) { st.textContent = error ? pgError(error) : 'Not saved: you may not have permission.'; st.classList.add('bad'); return; }
      AD.set = data; applySettings(data); paintShowcase();
      st.textContent = 'Saved. The website now shows these settings.'; st.classList.add('ok');
    });

    const photoBtn = $('#photo-pick');
    if (photoBtn) {
      const ps = $('#photo-status'), fileIn = $('#photo-file');
      const setPhoto = async (url) => {
        const { data, error } = await AD.sb.from('programme_settings').update({ photo_url: url }).eq('id', 1).select().maybeSingle();
        if (error || !data) throw error || new Error('Not saved: you may not have permission.');
        AD.set = data; applySettings(data); paintShowcase(); $('#photo-prev').src = data.photo_url || 'ict-lab.jpg';
      };
      photoBtn.addEventListener('click', () => fileIn.click());
      fileIn.addEventListener('change', async () => {
        const f = fileIn.files && fileIn.files[0]; fileIn.value = '';
        ps.className = 'status'; ps.textContent = '';
        if (!f) return;
        if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { ps.textContent = 'Please choose a JPG, PNG or WebP image.'; ps.classList.add('bad'); return; }
        if (f.size > 5 * 1024 * 1024) { ps.textContent = 'That photo is over 5 MB. Please choose a smaller one.'; ps.classList.add('bad'); return; }
        photoBtn.disabled = true; ps.textContent = 'Uploading...';
        try {
          const ext = f.type === 'image/png' ? 'png' : f.type === 'image/webp' ? 'webp' : 'jpg';
          const path = 'programme/photo-' + Date.now() + '.' + ext;
          const up = await AD.sb.storage.from('site-images').upload(path, f, { contentType: f.type, cacheControl: '31536000', upsert: false });
          if (up.error) throw up.error;
          const pub = AD.sb.storage.from('site-images').getPublicUrl(path);
          await setPhoto(pub.data.publicUrl);
          ps.textContent = 'Photo updated. The website now shows it.'; ps.classList.add('ok');
        } catch (e) { ps.textContent = /bucket not found/i.test((e && e.message) || '') ? 'Photo storage is not set up yet. Run programme-settings-upgrade.sql in Supabase, then try again.' : ((e && e.message) || 'Upload failed.'); ps.classList.add('bad'); }
        photoBtn.disabled = false;
      });
      $('#photo-reset').addEventListener('click', async () => {
        ps.className = 'status'; ps.textContent = 'Saving...';
        try { await setPhoto(null); ps.textContent = 'Original photo restored.'; ps.classList.add('ok'); } catch (e) { ps.textContent = (e && e.message) || 'Could not save.'; ps.classList.add('bad'); }
      });
    }

    const cs = () => $('#course-status');
    const slugify = (t) => t.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
    const syncCourses = async () => {
      const { data } = await AD.sb.from('training_courses').select('*').order('sort_order');
      AD.courseRows = data || []; AD.courses = AD.courseRows.map((c) => ({ slug: c.slug, title: c.title }));
      SET.courses = AD.courseRows.filter((c) => c.active).map((c) => ({ slug: c.slug, title: c.title, description: c.description || '' }));
      paintShowcase();
    };
    const panel = $('.pg-courses'); if (!panel) return;
    panel.addEventListener('click', async (ev) => {
      const st = cs();
      const save = ev.target.closest('[data-ct-save]');
      if (save) {
        const row = save.closest('[data-course]'), slug = row.dataset.course;
        const title = $('[data-ct-title]', row).value.trim();
        if (title.length < 2) { st.textContent = 'Give the training area a name.'; st.className = 'status bad'; return; }
        const upd = { title, active: $('[data-ct-active]', row).checked, sort_order: Number($('[data-ct-order]', row).value) || 0 };
        const d = $('[data-ct-desc]', row); if (d) upd.description = d.value.trim() || null;
        const { error } = await AD.sb.from('training_courses').update(upd).eq('slug', slug);
        if (error) { st.textContent = pgError(error); st.className = 'status bad'; return; }
        await syncCourses(); st.textContent = 'Saved “' + title + '”.'; st.className = 'status ok'; return;
      }
      if (ev.target.closest('#add-ct')) {
        const title = $('#new-ct').value.trim();
        if (title.length < 2) { st.textContent = 'Type the name of the new training area.'; st.className = 'status bad'; return; }
        let slug = slugify(title) || 'area'; const taken = new Set((AD.courseRows || []).map((c) => c.slug)); let n = 2, base = slug; while (taken.has(slug)) slug = base + '-' + n++;
        const order = Math.max(0, ...(AD.courseRows || []).map((c) => Number(c.sort_order) || 0)) + 10;
        const { error } = await AD.sb.from('training_courses').insert({ slug, title, active: true, sort_order: order });
        if (error) { st.textContent = pgError(error); st.className = 'status bad'; return; }
        await syncCourses(); $('#new-ct').value = ''; drawContent(); const s2 = cs(); if (s2) { s2.textContent = 'Added “' + title + '”.'; s2.className = 'status ok'; }
      }
    });
  }

  /* ---------- lists ---------- */

  function matches(a, view) {
    const f = AD.f, p = AD.pays.get(a.id) || {};
    if (f.q) {
      const q = f.q.toLowerCase().trim(), qd = q.replace(/\D/g, '');
      const hay = [a.full_name, a.application_no, a.email, a.phone].join(' ').toLowerCase();
      if (!(hay.includes(q) || (qd.length >= 4 && String(a.phone_norm || '').includes(qd) ))) return false;
    }
    if (f.course && !(a.courses || []).includes(f.course)) return false;
    if (view === 'approved') return a.application_status === 'approved';
    if (view === 'applicants') {
      if (f.app && a.application_status !== f.app) return false;
      if (f.pay && p.status !== f.pay) return false;
    } else if (view === 'payments') {
      if (f.method && p.method !== f.method) return false;
      if (f.pstat === 'action') { if (p.status !== 'pending_payment' && p.status !== 'payment_submitted') return false; }
      else if (f.pstat && f.pstat !== 'all' && p.status !== f.pstat) return false;
    }
    return true;
  }

  const sel = (id, val, opts) => `<select id="${id}" class="pg-sel">${opts.map(([v, l]) => `<option value="${esc(v)}"${val === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;

  function listViewHtml(view) {
    const f = AD.f, rows = AD.apps.filter((a) => matches(a, view));
    const courseOpts = [['', 'All training areas']].concat(AD.courses.map((c) => [c.slug, c.title]));
    let tools = `<input id="pg-q" type="search" placeholder="Search name, application number or phone" value="${esc(f.q)}" aria-label="Search applicants">`;
    if (view === 'applicants') tools += sel('pg-f-app', f.app, [['', 'All application statuses'], ...Object.entries(APP_LABEL)]) + sel('pg-f-pay', f.pay, [['', 'All payment statuses'], ...Object.entries(PAY_LABEL)]);
    if (view === 'payments') tools += sel('pg-f-method', f.method, [['', 'Cash and transfer'], ['cash', 'Cash only'], ['transfer', 'Online transfer only']]) + sel('pg-f-pstat', f.pstat, [['action', 'Needs action (pending + submitted)'], ['all', 'All payment statuses'], ...Object.entries(PAY_LABEL)]);
    tools += sel('pg-f-course', f.course, courseOpts);
    const head = view === 'approved' ? 'Approved applicants' : view === 'payments' ? 'Payment verification' : 'All applicants';
    const shown = rows.slice(0, AD.shown);
    return `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px"><h2 style="font-size:1.3rem;margin:0">${head} <span class="muted small" id="pg-count">(${rows.length})</span></h2>
      <button class="btn btn-ghost btn-sm" type="button" id="pg-export">Export ${rows.length} to Excel</button></div>
      <div class="toolbar">${tools}</div>
      <div class="items" id="pg-items">${shown.length ? shown.map(itemHtml).join('') : '<p class="empty">No applicants match.</p>'}</div>
      ${rows.length > shown.length ? `<p style="text-align:center;margin-top:16px"><button class="btn btn-ghost btn-sm" type="button" id="pg-more">Show more (${rows.length - shown.length} left)</button></p>` : ''}`;
  }

  function itemHtml(a) {
    const p = AD.pays.get(a.id) || {}, open = AD.open.has(a.id);
    return `<details class="item" data-id="${esc(a.id)}"${open ? ' open' : ''}>
      <summary><span class="i-title">${esc(a.full_name)}</span><span class="i-sub">${esc(a.application_no)} &middot; ${esc(a.phone)} &middot; ${esc(D.fmtDate(a.created_at))}</span>
        <span class="i-side">${appBadge(a.application_status)}${payBadge(p.status || 'pending_payment')}</span></summary>
      <div class="item-body">${open ? bodyHtml(a) : ''}</div></details>`;
  }

  const yn = (v) => (v === true ? 'Yes' : v === false ? 'No' : '');
  function bodyHtml(a) {
    const p = AD.pays.get(a.id) || {}, r = AD.rcpts.get(a.id);
    const row = (k, v) => `<dt>${esc(k)}</dt><dd>${v === '' || v == null ? '&mdash;' : esc(v)}</dd>`;
    const canConfirm = p.status !== 'payment_confirmed', canReject = p.status !== 'payment_rejected', canReverse = p.status === 'payment_confirmed' || p.status === 'payment_rejected';
    return `<dl>${row('Application number', a.application_no)}${row('Full name', a.full_name)}${row('Gender', cap(a.gender))}${row('Date of birth', fmtDay(a.date_of_birth))}
      ${row('Phone', a.phone)}${row('WhatsApp', a.whatsapp)}${row('Email', a.email)}${row('State', a.state)}${row('LGA', a.lga)}${row('Address', a.address)}
      ${row('Training areas', (a.courses || []).map(cTitle).join('\n'))}${row('Reason', a.reason)}${row('Previous training', yn(a.prev_training) + (a.prev_training_details ? ': ' + a.prev_training_details : ''))}
      ${row('Laptop', yn(a.has_laptop))}${row('Smartphone', yn(a.has_smartphone))}${row('Internet', cap(a.internet_access))}${row('Computer level', cap(a.computer_level))}${row('Has used a computer', yn(a.used_computer))}
      ${row('Format', cap(a.training_format))}${row('Available', yn(a.available))}${row('Practical exercises', yn(a.practical_ok))}${row('Applied', D.fmtDate(a.created_at))}
      ${row('Admin remarks', a.admin_remarks)}${a.status_changed_at ? row('Status last changed', D.fmtDate(a.status_changed_at) + ' by ' + (a.status_changed_by_email || '')) : ''}</dl>
      <h3 style="font-size:1.05rem;margin:18px 0 6px">Payment</h3>
      <dl>${row('Method', methodLabel(p.method))}${row('Amount', money(p.amount))}<dt>Status</dt><dd>${payBadge(p.status || 'pending_payment')}</dd>
        ${p.verified_at ? row('Verified', D.fmtDate(p.verified_at) + ' by ' + (p.verified_by_email || '')) : ''}${p.reason ? row('Note / reason', p.reason) : ''}
        ${r ? row('Receipt file', `${r.file_name || 'receipt'} (${(r.size_bytes / 1024).toFixed(0)} KB, uploaded ${D.fmtDate(r.uploaded_at)})`) : ''}</dl>
      ${r ? `<div class="pg-actions" style="margin-top:0"><button class="btn btn-ghost btn-sm" type="button" data-pact="receipt">View receipt</button></div><div class="receipt-view-host"></div>` : ''}
      <div class="pg-actions"><button class="btn btn-primary btn-sm" type="button" data-pact="pay-confirm"${canConfirm ? '' : ' disabled'}>${p.method === 'cash' ? 'Confirm cash received' : 'Confirm payment'}</button>
        <button class="btn btn-danger btn-sm" type="button" data-pact="pay-reject"${canReject ? '' : ' disabled'}>Reject payment</button>
        <button class="btn btn-ghost btn-sm" type="button" data-pact="pay-reverse"${canReverse ? '' : ' disabled'}>Reverse decision</button></div>
      <div class="field" style="margin-top:10px"><label for="reason-${esc(a.id)}">Reason (required to reject or reverse)</label><textarea id="reason-${esc(a.id)}" rows="2" maxlength="500" data-reason></textarea></div>
      <h3 style="font-size:1.05rem;margin:18px 0 6px">Application decision</h3>
      <div class="pg-actions" style="margin-top:0"><select data-app-status aria-label="Application status">${Object.entries(APP_LABEL).map(([v, l]) => `<option value="${v}"${a.application_status === v ? ' selected' : ''}>${l}</option>`).join('')}</select>
        <button class="btn btn-primary btn-sm" type="button" data-pact="app-save">Save status</button></div>
      <div class="field" style="margin-top:10px"><label for="rem-${esc(a.id)}">Administrative remarks</label><textarea id="rem-${esc(a.id)}" rows="2" maxlength="1000" data-remarks>${esc(a.admin_remarks || '')}</textarea></div>
      <p class="status" data-msg role="status" aria-live="polite"></p>
      <div class="pg-actions"><button class="btn btn-ghost btn-sm" type="button" data-pact="slip-print">Print slip</button><button class="btn btn-ghost btn-sm" type="button" data-pact="slip-pdf">Download slip (PDF)</button></div>
      <h3 style="font-size:1.05rem;margin:18px 0 6px">History</h3><ul class="hist" data-hist><li class="muted">Loading…</li></ul>`;
  }

  async function loadHistory(a, body) {
    const ul = $('[data-hist]', body); if (!ul) return;
    const { data, error } = await AD.sb.from('application_status_history').select('*').eq('applicant_id', a.id).order('changed_at', { ascending: false });
    if (error) { ul.innerHTML = `<li class="muted">${esc(pgError(error))}</li>`; return; }
    ul.innerHTML = (data || []).map((h) => `<li><b>${h.kind === 'payment' ? 'Payment' : 'Application'}:</b> ${esc((h.kind === 'payment' ? PAY_LABEL : APP_LABEL)[h.new_status] || h.new_status)}${h.old_status ? ` <span class="muted">(was ${esc((h.kind === 'payment' ? PAY_LABEL : APP_LABEL)[h.old_status] || h.old_status)})</span>` : ''}
      <br><span class="muted small">${esc(D.fmtDate(h.changed_at))}${h.changed_by_email ? ' &middot; ' + esc(h.changed_by_email) : ''}${h.note ? ' &middot; ' + esc(h.note) : ''}</span></li>`).join('') || '<li class="muted">No history.</li>';
  }

  function slipFromApplicant(a) {
    const p = AD.pays.get(a.id) || {};
    return slipRec({ no: a.application_no, name: a.full_name, gender: a.gender, dob: a.date_of_birth, phone: a.phone, email: a.email, state: a.state, lga: a.lga, courses: (a.courses || []).map(cTitle), method: p.method, created: a.created_at });
  }

  async function reloadOne(id) {
    const [a, p, r] = await Promise.all([
      AD.sb.from('applicants').select('*').eq('id', id).maybeSingle(), AD.sb.from('application_payments').select('*').eq('applicant_id', id).maybeSingle(),
      AD.sb.from('payment_receipts').select('*').eq('applicant_id', id).maybeSingle(),
    ]);
    if (a.data) { const i = AD.apps.findIndex((x) => x.id === id); if (i >= 0) AD.apps[i] = a.data; }
    if (p.data) AD.pays.set(id, p.data);
    if (r.data) AD.rcpts.set(id, r.data);
    const s = await AD.sb.rpc('admin_programme_stats'); if (!s.error) AD.stats = s.data;
  }

  async function onAction(btn) {
    const item = btn.closest('details.item'), id = item.dataset.id, a = AD.apps.find((x) => x.id === id), body = $('.item-body', item);
    const msg = $('[data-msg]', body), act = btn.dataset.pact;
    const say = (t, bad) => { msg.textContent = t; msg.className = 'status ' + (bad ? 'bad' : 'ok'); };
    try {
      if (act === 'slip-print') { printSlip(slipFromApplicant(a)); return; }
      if (act === 'slip-pdf') { await downloadSlipPdf(slipFromApplicant(a), btn); return; }
      if (act === 'receipt') {
        const r = AD.rcpts.get(id), hostEl = $('.receipt-view-host', body);
        const { data, error } = await AD.sb.storage.from(PROG.bucket).createSignedUrl(r.storage_path, 120);
        if (error || !data) throw error || new Error('no url');
        const url = data.signedUrl;
        hostEl.innerHTML = `<div class="receipt-view">${r.mime_type === 'application/pdf' ? `<iframe title="Payment receipt" src="${esc(url)}"></iframe>` : `<img alt="Payment receipt" src="${esc(url)}">`}<p style="margin:8px 0 0"><a href="${esc(url)}" target="_blank" rel="noopener">Open in a new tab</a> <span class="muted small">(link expires in 2 minutes)</span></p></div>`;
        return;
      }
      btn.disabled = true;
      const reason = $('[data-reason]', body).value;
      if (act === 'pay-confirm') {
        const p = AD.pays.get(id);
        if (!window.confirm(`Confirm that ${money(p.amount)} was received from ${a.full_name}?${p.method === 'transfer' ? '\n\nOnly confirm after you have checked the receipt against your account.' : ''}`)) { btn.disabled = false; return; }
        const { error } = await AD.sb.rpc('admin_set_payment', { p_applicant: id, p_action: 'confirm', p_reason: null }); if (error) throw error;
      } else if (act === 'pay-reject' || act === 'pay-reverse') {
        if (reason.trim().length < 3) { say('Please give a reason first.', true); btn.disabled = false; $('[data-reason]', body).focus(); return; }
        const { error } = await AD.sb.rpc('admin_set_payment', { p_applicant: id, p_action: act === 'pay-reject' ? 'reject' : 'reverse', p_reason: reason }); if (error) throw error;
      } else if (act === 'app-save') {
        const { error } = await AD.sb.rpc('admin_set_application_status', { p_applicant: id, p_status: $('[data-app-status]', body).value, p_remarks: $('[data-remarks]', body).value }); if (error) throw error;
      }
      await reloadOne(id);
      drawContent(); toast('Saved.');
      const again = $(`details.item[data-id="${CSS.escape(id)}"]`, AD.panel); if (again) { const m = $('[data-msg]', again); if (m) { m.textContent = 'Saved.'; m.className = 'status ok'; } }
    } catch (er) { btn.disabled = false; say(pgError(er), true); }
  }

  /* ---------- export ---------- */
  const HEAD = ['Application No', 'Full Name', 'Gender', 'Date of Birth', 'Phone', 'WhatsApp', 'Email', 'State', 'LGA', 'Address', 'Training Areas', 'Reason', 'Previous Training', 'Previous Training Details', 'Laptop', 'Smartphone', 'Internet', 'Computer Level', 'Used Computer', 'Training Format', 'Available', 'Practical Exercises', 'Payment Method', 'Amount (NGN)', 'Payment Status', 'Payment Verified By', 'Payment Verified At', 'Payment Note', 'Receipt File', 'Application Status', 'Admin Remarks', 'Date Applied'];
  const WID = [22, 26, 9, 13, 15, 15, 28, 20, 20, 30, 40, 40, 11, 30, 8, 10, 10, 13, 12, 12, 10, 12, 16, 13, 18, 26, 20, 28, 24, 16, 30, 20];
  function exportRows(rows, label) {
    if (!rows.length) { toast('Nothing to export.'); return; }
    const data = rows.map((a) => {
      const p = AD.pays.get(a.id) || {}, r = AD.rcpts.get(a.id);
      return [a.application_no, a.full_name, cap(a.gender), a.date_of_birth, a.phone, a.whatsapp || '', a.email, a.state, a.lga, a.address || '', (a.courses || []).map(cTitle).join('; '), a.reason, yn(a.prev_training), a.prev_training_details || '', yn(a.has_laptop), yn(a.has_smartphone), cap(a.internet_access), cap(a.computer_level), yn(a.used_computer), cap(a.training_format), yn(a.available), yn(a.practical_ok), methodLabel(p.method), p.amount == null ? null : Number(p.amount), PAY_LABEL[p.status] || '', p.verified_by_email || '', p.verified_at ? D.fmtDate(p.verified_at) : '', p.reason || '', r ? r.file_name || 'receipt' : '', APP_LABEL[a.application_status] || a.application_status, a.admin_remarks || '', D.fmtDate(a.created_at)];
    });
    const day = new Date().toISOString().slice(0, 10);
    download(XLSX.build('Applicants', HEAD, data, WID), `DSEP-${SET.year}-${label}-${day}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  }

  /* ---------- events (one set of delegated listeners per panel) ---------- */
  function wirePanel() {
    const p = AD.panel;
    if (p.__pgWired) return; p.__pgWired = true;
    p.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t || !t.closest('.od-sub, #pg-content')) return;
      if (t.dataset.sub) { AD.sub = t.dataset.sub; AD.shown = 100; drawContent(); return; }
      if (t.dataset.subGo) { AD.sub = t.dataset.subGo; AD.shown = 100; drawContent(); return; }
      if (t.id === 'pg-more') { AD.shown += 100; drawContent(); return; }
      if (t.id === 'pg-export') { exportRows(AD.apps.filter((a) => matches(a, AD.sub)), AD.sub === 'approved' ? 'approved' : AD.sub === 'payments' ? 'payments' : 'applicants'); return; }
      if (t.id === 'pg-export-all') { exportRows(AD.apps, 'all-applicants'); return; }
      if (t.dataset.pact) onAction(t);
    });
    let timer;
    p.addEventListener('input', (e) => {
      if (e.target.id !== 'pg-q' || !e.target.closest('#pg-content')) return;
      clearTimeout(timer); const v = e.target.value, pos = e.target.selectionStart;
      timer = setTimeout(() => { AD.f.q = v; AD.shown = 100; drawContent(); const q = $('#pg-q', p); if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch (er) { /* ignore */ } } }, 220);
    });
    p.addEventListener('change', (e) => {
      const m = { 'pg-f-app': 'app', 'pg-f-pay': 'pay', 'pg-f-course': 'course', 'pg-f-method': 'method', 'pg-f-pstat': 'pstat' }[e.target.id];
      if (m && e.target.closest('#pg-content')) { AD.f[m] = e.target.value; AD.shown = 100; drawContent(); }
    });
    p.addEventListener('toggle', (e) => {
      const d = e.target; if (!d.matches || !d.matches('#pg-content details.item')) return;
      const a = AD.apps.find((x) => x.id === d.dataset.id); if (!a) return;
      const body = $('.item-body', d);
      if (d.open) { AD.open.add(a.id); if (!body.firstChild) { body.innerHTML = bodyHtml(a); loadHistory(a, body); } else loadHistory(a, body); }
      else AD.open.delete(a.id);
    }, true);
  }

  D.ownerTabs.push({
    key: 'programme', label: 'Programme',
    async render(panel, ctx) {
      AD.panel = panel; AD.sb = ctx.sb; AD.shown = 100;
      wirePanel();
      await refreshAll();
      draw();
      $$('details.item[open]', panel).forEach((d) => { const a = AD.apps.find((x) => x.id === d.dataset.id); if (a) loadHistory(a, $('.item-body', d)); });
    },
    stop() { /* nothing is polled */ },
  });

  /* ======================================================================
     5. START
     ====================================================================== */
  loadProgramme();
  // app.js may already have routed before this file registered the views (both are deferred): route again.
  if (/^#\/(apply|status)/.test(location.hash)) window.dispatchEvent(new Event('hashchange'));
})();

/* Project analysis dashboard.
   Every number is counted from the project records (window.DSY.projects — the
   managed list from Supabase, or the built-in list when the database is not
   reachable) or is a figure stored on a record (`metrics`). Nothing is estimated.
   Re-runs whenever the project list changes. */
(function () {
  'use strict';
  const D = window.DSY; if (!D || !D.projects) return;
  const { $, esc } = D;
  const host = $('#insights'); if (!host) return;
  const COLORS = { completed: '#005C55', 'in-development': '#9B4500', proposed: '#6E7977', concept: '#6E7977', prototype: '#7F4025', deployed: '#005C55' };
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let observer = null;

  const fmt = (n) => Math.round(n).toLocaleString('en-NG');
  const kpi = (n, label, cls) => `<div class="in-kpi ${cls || ''}"><b data-count="${n}">0</b><span>${esc(label)}</span></div>`;
  const stageOf = (s) => (s === 'completed-used' ? 'completed' : s);                 // "completed and used" is a completed project
  const techKey = (t) => (/^sql \(postgresql\)$/i.test(t) ? 'PostgreSQL' : t);        // one bar for PostgreSQL

  function countUp(el) {
    const end = Number(el.dataset.count), suf = el.dataset.suffix || '';
    if (reduce || end < 1) { el.textContent = fmt(end) + suf; return; }
    const t0 = performance.now(), dur = 1400 + Math.min(900, end / 8);
    (function step(t) { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(end * e) + (k === 1 ? suf : ''); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  function play() {
    host.classList.add('in');
    host.querySelectorAll('[data-count]').forEach(countUp);
    host.querySelectorAll('.seg').forEach((c) => { c.style.strokeDasharray = `${Math.max(0, c.dataset.pct - 0.6)} ${100 - Math.max(0, c.dataset.pct - 0.6)}`; });
    host.querySelectorAll('.in-bars i').forEach((b) => { b.style.width = b.dataset.w + '%'; });
  }

  function render() {
    if (observer) { observer.disconnect(); observer = null; }
    host.classList.remove('in');
    const P = D.projects, L = D.statusLabels || {}, total = P.length;
    if (!total) { host.innerHTML = '<p class="in-foot">The analysis appears once projects are published.</p>'; return; }

    const byStage = {}; P.forEach((p) => { const k = stageOf(p.status); byStage[k] = (byStage[k] || 0) + 1; });
    const stages = Object.keys(byStage).map((k) => ({ key: k, label: L[k] || k, n: byStage[k], color: COLORS[k] || '#0F766E' }));
    const inUse = P.filter((p) => p.status === 'completed-used').length;
    const tech = {}; P.forEach((p) => (p.stack || []).forEach((t) => { const k = techKey(t); tech[k] = (tech[k] || 0) + 1; }));
    // a project counts once per technology even if it lists it twice
    const techList = Object.keys(tech).map((t) => ({ t, n: tech[t] })).sort((a, b) => b.n - a.n || a.t.localeCompare(b.t));
    const maxTech = Math.max(1, ...techList.map((x) => x.n));
    const noStack = P.filter((p) => !(p.stack || []).length).length;

    let acc = 0;
    const segs = stages.map((s) => { const pct = (s.n / total) * 100, o = acc; acc += pct; return `<circle class="seg" cx="21" cy="21" r="15.9155" fill="none" stroke="${s.color}" stroke-width="6" stroke-dasharray="0 100" data-pct="${pct.toFixed(3)}" stroke-dashoffset="${(-o).toFixed(3)}"></circle>`; }).join('');

    host.innerHTML = `
      <div class="in-kpis">
        ${kpi(total, 'Projects')}
        ${stages.map((s) => kpi(s.n, s.label, 'k-' + s.key)).join('')}
        ${inUse ? kpi(inUse, 'Completed and in use', 'k-completed-used') : ''}
        ${kpi(techList.length, 'Technologies used')}
      </div>
      <div class="in-grid">
        <article class="in-card"><h3>Projects by stage</h3>
          <div class="in-donut">
            <svg viewBox="0 0 42 42" role="img" aria-label="Projects by stage">
              <circle cx="21" cy="21" r="15.9155" fill="none" stroke="rgba(24,28,28,.08)" stroke-width="6"></circle>
              <g transform="rotate(-90 21 21)">${segs}</g>
              <text x="21" y="22.6" text-anchor="middle" class="d-num">${total}</text>
              <text x="21" y="27.4" text-anchor="middle" class="d-lbl">projects</text>
            </svg>
            <ul class="in-legend">${stages.map((s) => `<li><i style="background:${s.color}"></i>${esc(s.label)}<b>${s.n}</b></li>`).join('')}</ul>
          </div></article>
        <article class="in-card"><h3>Technology usage <span>(projects using each)</span></h3>
          <ul class="in-bars">${techList.map((x, i) => `<li style="--i:${i}"><span class="bl">${esc(x.t)}</span><span class="bt"><i data-w="${(x.n / maxTech) * 100}"></i></span><b>${x.n}</b></li>`).join('')}</ul>
          ${noStack ? `<p class="in-note">${noStack} project${noStack > 1 ? 's have' : ' has'} no confirmed technology stack yet, so ${noStack > 1 ? 'they are' : 'it is'} not counted here.</p>` : ''}
        </article>
      </div>
      <div class="in-projects">${P.map((p, i) => `
        <article class="in-proj" style="--i:${i};--c:${COLORS[stageOf(p.status)] || '#0F766E'}">
          <header><h4>${esc(p.name)}</h4><span class="badge s-${esc(p.status)}">${esc(L[p.status] || p.status)}</span></header>
          ${(p.metrics || []).length
            ? `<div class="in-metrics">${p.metrics.map((m) => `<div><b data-count="${Number(m.value) || 0}" data-suffix="${esc(m.suffix || '')}">0</b><span>${esc(m.label)}</span></div>`).join('')}</div>`
            : `<p class="in-nometrics">${esc(L[p.status] || p.status)}</p>`}
          <div class="in-pulse" aria-hidden="true"><i></i></div>
        </article>`).join('')}</div>
      <p class="in-foot">Counted from the project records on this site. The line count is approximate (&ldquo;6,700+&rdquo;) and comes from the project&rsquo;s own source file.</p>`;

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { observer.disconnect(); observer = null; play(); } }, { threshold: 0.2 });
      observer.observe(host);
    } else play();
  }

  D.renderInsights = render;
  render();
})();

