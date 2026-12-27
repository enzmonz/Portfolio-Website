/**
 * Project content — the single source of truth for the project showcase,
 * the project detail pages, the skills cross-references and the sitemap.
 *
 * Everything here was checked against each project's actual codebase.
 * Keep it that way: list a technology or feature as `implemented` only when
 * the code really has it, otherwise mark it `partial` or `planned`.
 *
 * Images: drop files into `src/assets/projects/<slug>/` and reference them by
 * file name (e.g. `cinnabytehq/overview-dark.png`). They are optimized at build time.
 */

/** Edit freely; these are the statuses the UI knows how to color. */
export type ProjectStatus = 'In Development' | 'Concept' | 'Academic Project' | 'Deployed' | 'Design Project';

export type Availability = 'implemented' | 'partial' | 'planned';

export interface TechItem {
  name: string;
  /** Defaults to `implemented`. */
  status?: Availability;
  /** Short clarification shown on the detail page, e.g. "via Supabase". */
  note?: string;
}

export interface ArchitectureNode {
  label: string;
  detail?: string;
  status?: Availability;
}

export interface ProjectImage {
  /** Path inside `src/assets/projects/`. */
  src: string;
  alt: string;
  caption?: string;
  kind: 'desktop' | 'mobile';
  /** For screenshots that exist in both themes: shown only in the matching site theme. */
  theme?: 'dark' | 'light';
}

export interface SchemaEntity {
  name: string;
  /** Key columns only; the full data dictionary is added separately. */
  keys: { name: string; kind: 'PK' | 'FK' }[];
}

export interface SchemaRelation {
  from: string;
  to: string;
  /** e.g. "1 — N" */
  cardinality: string;
  label: string;
}

export interface Highlight {
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  /** Shorter title for tight spaces (cards, nav). */
  shortTitle: string;
  category: string;
  headline: string;
  summary: string;
  status: ProjectStatus;
  statusNote?: string;
  year: string;
  /** Which visual treatment the showcase uses. */
  presentation: 'flagship' | 'schema' | 'mobile' | 'game' | 'architecture';
  problem?: string;
  solution?: string;
  stack: TechItem[];
  concepts: string[];
  highlights: Highlight[];
  scope?: { implemented: string[]; planned: string[] };
  architecture: { title: string; caption: string; nodes: ArchitectureNode[] };
  /** Simplified entity overview for database projects. */
  schema?: { note: string; entities: SchemaEntity[]; relations: SchemaRelation[] };
  /** Ordered step flow shown as a pipeline. */
  flow?: ArchitectureNode[];
  images: ProjectImage[];
  /** Placeholder slots shown where screenshots are still missing. */
  imagePlaceholders?: string[];
  links: { github: string | null; demo: string | null };
  /** Built under Cinnabyte. */
  cinnabyte: boolean;
}

export const projects: Project[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'cinnabytehq',
    index: '01',
    title: 'CinnabyteHQ',
    shortTitle: 'CinnabyteHQ',
    category: 'Internal Operations Platform',
    headline: 'One workspace for requests, approvals, and team tasks.',
    summary:
      'CinnabyteHQ is an internal operations platform that centralizes requests, approvals, and ongoing work into one structured workspace. It is a full-stack web app with its own REST API and a PostgreSQL database.',
    status: 'In Development',
    statusNote:
      'Runs locally against a Supabase-hosted PostgreSQL database with seeded demo data. Authentication is the next milestone.',
    year: '2026',
    presentation: 'flagship',
    problem:
      'Small teams often track internal requests, sign-offs, project work and tasks across scattered tools, which makes it hard to see what is waiting on whom and what changed.',
    solution:
      'One workspace where every request follows an explicit workflow. Categories that need sign-off are routed to an approver automatically, and every change is written to an activity log. The server-rendered UI and the REST API share the same workflow rules, so the interface never offers a step the API would refuse.',
    stack: [
      { name: 'Astro', note: 'Server-rendered pages and API routes' },
      { name: 'TypeScript', note: 'Strict mode across UI, API and services' },
      { name: 'PostgreSQL', note: 'Hosted on Supabase' },
      { name: 'REST API', note: 'Astro API routes with a JSON envelope' },
      { name: 'Node.js', note: 'Server runtime via the Node adapter' },
      { name: 'Zod', note: 'Strict request validation' },
      { name: 'Tailwind CSS' },
    ],
    concepts: [
      'Workflow state machine',
      'Category-based approval routing',
      'Layered service architecture',
      'Schema-level integrity',
      'Input validation',
      'Server islands',
      'Activity / audit logging',
    ],
    highlights: [
      {
        title: 'One workflow, enforced twice',
        body: 'A single workflow module defines the allowed status changes. The API rejects invalid transitions with 409 Conflict, and the UI uses the same rules to disable them.',
      },
      {
        title: 'Approvals that can’t race',
        body: 'Decisions only apply while an approval is still pending, and a partial unique index guarantees one pending approval per request.',
      },
      {
        title: 'Integrity in the schema',
        body: 'Enums, length and range checks, deliberate foreign-key delete rules and updated_at triggers are defined in the PostgreSQL migration.',
      },
      {
        title: 'A strict API contract',
        body: 'Every endpoint validates input with strict schemas and returns a consistent data/error envelope with mapped HTTP status codes.',
      },
    ],
    scope: {
      implemented: [
        'Requests: create, filter, search, comment and move through review',
        'Approvals routed by category, with approve / reject decisions',
        'Projects and tasks with progress and optimistic task updates',
        'Activity log and an overview dashboard computed from the database',
        'Command palette search and keyboard shortcuts',
        'Light and dark themes with a responsive layout',
      ],
      planned: [
        'Authentication and row-level security policies',
        'Real-time updates',
        'Automated tests and CI',
        'Public deployment',
      ],
    },
    architecture: {
      title: 'Request lifecycle',
      caption: 'Pages and server islands call the same REST API the browser uses; only the service layer talks to the database.',
      nodes: [
        { label: 'Astro UI', detail: 'Pages · server islands · TS scripts' },
        { label: 'REST API', detail: 'API routes · Zod validation' },
        { label: 'Service layer', detail: 'Workflow · approvals · activity log' },
        { label: 'PostgreSQL', detail: 'Supabase · migration + seed' },
      ],
    },
    images: [
      {
        src: 'cinnabytehq/overview-dark.png',
        alt: 'CinnabyteHQ overview dashboard in dark mode with request counts, a request pipeline, items needing attention and recent activity.',
        caption: 'Overview dashboard',
        kind: 'desktop',
        theme: 'dark',
      },
      {
        src: 'cinnabytehq/overview-light.png',
        alt: 'CinnabyteHQ overview dashboard in light mode with request counts, a request pipeline, items needing attention and recent activity.',
        caption: 'Overview dashboard',
        kind: 'desktop',
        theme: 'light',
      },
      {
        src: 'cinnabytehq/request-detail.png',
        alt: 'A CinnabyteHQ request detail page showing the workflow stepper, the next-step approval card and the activity timeline.',
        caption: 'Request detail with workflow stepper',
        kind: 'desktop',
      },
      {
        src: 'cinnabytehq/approvals.png',
        alt: 'The CinnabyteHQ approvals page listing pending approvals with approve and reject actions.',
        caption: 'Approvals queue',
        kind: 'desktop',
      },
      {
        src: 'cinnabytehq/mobile-requests.png',
        alt: 'The CinnabyteHQ requests list at phone width, with view tabs, filters and request cards.',
        caption: 'Requests on mobile',
        kind: 'mobile',
      },
    ],
    links: {
      github: 'https://github.com/cinnabytehq/Internal-Operations-Tool-cinnabytehq-',
      demo: null,
    },
    cinnabyte: true,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'hospital-outpatient-database',
    index: '02',
    title: 'Hospital Outpatient Management System',
    shortTitle: 'Hospital Outpatient System',
    category: 'Full-Stack Academic System',
    headline: 'One workflow for outpatient visits, from booking to billing.',
    summary:
      'A full-stack academic demo built with React, FastAPI, and MySQL. Staff manage patients, appointments, consultations, laboratory work, prescriptions, and billing; a separate patient portal shows each patient their own records and bookings.',
    status: 'Academic Project',
    statusNote: 'Uses synthetic demo data. It has not been reviewed or deployed for real clinical use.',
    year: '2026',
    presentation: 'schema',
    problem:
      'Hospital outpatient information can become fragmented when registration, appointments, consultations, laboratory records, prescriptions, and billing are managed separately.',
    solution:
      'Build a role-based application on a centralized MySQL schema. A FastAPI service enforces permissions and business rules for staff and patient workflows, while the React frontend presents each role’s tools.',
    stack: [
      { name: 'React', note: 'Staff and patient interfaces' },
      { name: 'JavaScript', note: 'Frontend application' },
      { name: 'FastAPI', note: 'Python REST API' },
      { name: 'Python', note: 'Backend services and validation' },
      { name: 'MySQL', note: 'Relational database' },
      { name: 'SQLAlchemy', note: 'Database models and sessions' },
    ],
    concepts: [
      'Role-based access control',
      'Record-level permissions',
      'Appointment conflict checks',
      'Transactional audit trail',
      'Patient portal',
      'Relational schema',
      'Database normalization',
    ],
    highlights: [
      {
        title: 'Role-aware workflows',
        body: 'Staff roles have different permissions, and doctors are limited to patients under their care. The patient portal exposes only the signed-in patient’s records.',
      },
      {
        title: 'Connected visit record',
        body: 'Appointments lead into consultations, lab requests, prescriptions, and a bill. Medical records combine the visit history in one patient timeline.',
      },
      {
        title: 'Billing with confirmation',
        body: 'Bills draw from an editable price list, while patient-submitted payments remain pending until billing staff confirm or reject them.',
      },
      {
        title: 'Changes are traceable',
        body: 'An audit service writes record changes and history snapshots in the same database transaction as the underlying update.',
      },
    ],
    scope: {
      implemented: ['Staff dashboards and role-based access', 'Patient registration and appointment scheduling', 'Consultations, laboratory requests, and prescriptions', 'Billing, payment confirmation, and price list', 'Patient portal and audit trail'],
      planned: [],
    },
    architecture: {
      title: 'Application architecture',
      caption: 'The React client uses the FastAPI service for all reads and writes; the API owns access rules and MySQL transactions.',
      nodes: [
        { label: 'React', detail: 'Staff UI · patient portal' },
        { label: 'FastAPI', detail: 'Routes · permissions' },
        { label: 'Services', detail: 'Rules · transactions · audit' },
        { label: 'MySQL', detail: 'Outpatient records' },
      ],
    },
    schema: {
      note: 'Simplified view of the core visit tables. The implemented schema also includes accounts, schedules, pricing, payments, attachments, and audit history.',
      entities: [
        { name: 'Patient', keys: [{ name: 'id', kind: 'PK' }] },
        { name: 'Doctor', keys: [{ name: 'id', kind: 'PK' }] },
        {
          name: 'Appointment',
          keys: [
            { name: 'id', kind: 'PK' },
            { name: 'patient_id', kind: 'FK' },
            { name: 'doctor_id', kind: 'FK' },
          ],
        },
        {
          name: 'Consultation',
          keys: [
            { name: 'id', kind: 'PK' },
            { name: 'appointment_id', kind: 'FK' },
          ],
        },
        {
          name: 'Lab Request',
          keys: [
            { name: 'id', kind: 'PK' },
            { name: 'consultation_id', kind: 'FK' },
          ],
        },
        {
          name: 'Prescription',
          keys: [
            { name: 'id', kind: 'PK' },
            { name: 'consultation_id', kind: 'FK' },
          ],
        },
        {
          name: 'Billing',
          keys: [
            { name: 'id', kind: 'PK' },
            { name: 'consultation_id', kind: 'FK' },
          ],
        },
      ],
      relations: [
        { from: 'Patient', to: 'Appointment', cardinality: '1 — N', label: 'books' },
        { from: 'Doctor', to: 'Appointment', cardinality: '1 — N', label: 'attends' },
        { from: 'Appointment', to: 'Consultation', cardinality: '1 — 0..1', label: 'may lead to' },
        { from: 'Consultation', to: 'Lab Request', cardinality: '1 — N', label: 'orders' },
        { from: 'Consultation', to: 'Prescription', cardinality: '1 — N', label: 'issues' },
        { from: 'Consultation', to: 'Billing', cardinality: '1 — 0..1', label: 'may be billed by' },
      ],
    },
    images: [{ src: 'hospital/sign-in.png', caption: 'Staff and patient portal sign-in', alt: 'Hospital Outpatient Management sign-in form in dark mode.', kind: 'desktop' }],
    links: { github: 'https://github.com/Hospital-System-Outpatient-Infoman/Hospital-System-Outpatient-INFOMAN', demo: null },
    cinnabyte: false,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'mobile-booking',
    index: '03',
    title: 'Mobile Booking Application',
    shortTitle: 'Mobile Booking',
    category: 'Mobile Application',
    headline: 'Check availability, book a service, and manage appointments.',
    summary:
      'A mobile booking application designed around availability checking, booking confirmation, and booking history. The full client-side flow is built with React Native and Expo; the backend is planned.',
    status: 'In Development',
    statusNote:
      'Front-end prototype running on local mock data. The REST API and PostgreSQL backend are planned, not built.',
    year: '2026',
    presentation: 'mobile',
    problem:
      'People booking appointment-based services need a simple way to see open dates and times on their phone, book a slot, and keep track of upcoming and past appointments.',
    solution:
      'A React Native app that covers the booking journey: browse services, check availability on a calendar and a time-slot grid, review and confirm, then view or cancel bookings in an Upcoming / Past history. Screens get their data through a single API module shaped like the planned REST endpoints, so the backend can be connected without rewriting screens.',
    stack: [
      { name: 'React Native' },
      { name: 'TypeScript', note: 'Strict mode' },
      { name: 'Expo', note: 'Expo Router navigation' },
      { name: 'REST API', status: 'planned', note: 'Endpoints mapped, not yet built' },
      { name: 'PostgreSQL', status: 'planned', note: 'Planned persistence layer' },
    ],
    concepts: [
      'File-based navigation',
      'Typed route params',
      'React Context state',
      'Availability modelling',
      'Data-access layer',
      'Design tokens',
    ],
    highlights: [
      {
        title: 'One seam for data',
        body: 'Screens read data through one API module whose functions mirror the planned REST endpoints, which keeps the move to a real backend contained.',
      },
      {
        title: 'Deterministic availability',
        body: 'Open slots are generated deterministically per date, so the same day always shows the same availability while the backend is being built.',
      },
      {
        title: 'A guarded booking flow',
        body: 'Continue stays disabled until a choice is made, unavailable slots can’t be picked, and confirming replaces the route so Back can’t resubmit.',
      },
      {
        title: 'Token-driven interface',
        body: 'Colors, spacing, type and radii come from shared design tokens, so every screen is styled from one system.',
      },
    ],
    scope: {
      implemented: [
        'Browse and search services by category',
        'Availability check on a date calendar and a time-slot grid (simulated data)',
        'Review and confirm a booking behind a three-step indicator',
        'Booking confirmation screen',
        'Booking history with Upcoming / Past tabs, details and cancellation',
      ],
      planned: [
        'REST API backend',
        'PostgreSQL persistence (bookings currently reset on reload)',
        'User accounts',
        'Real availability and conflict checking',
      ],
    },
    architecture: {
      title: 'Planned architecture',
      caption: 'The app and its data layer exist today. The API and database below it are planned.',
      nodes: [
        { label: 'React Native', detail: 'Expo Router screens' },
        { label: 'Data layer', detail: 'Typed API module · mock data' },
        { label: 'REST API', detail: 'Endpoints mapped', status: 'planned' },
        { label: 'PostgreSQL', detail: 'Persistence', status: 'planned' },
      ],
    },
    flow: [
      { label: 'Check Availability', detail: 'Calendar + time slots' },
      { label: 'Create Booking', detail: 'Review the details' },
      { label: 'Confirmation', detail: 'Booking confirmed' },
      { label: 'Booking History', detail: 'Upcoming & past' },
    ],
    images: [],
    imagePlaceholders: ['Availability screen', 'Booking confirmation', 'Booking history'],
    links: {
      github: 'https://github.com/enzmonz/Mobile-Booking-Cinnabyte-per-Booking-',
      demo: null,
    },
    cinnabyte: true,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'resto-rant',
    index: '04',
    title: 'Resto Rant',
    shortTitle: 'Resto Rant',
    category: 'Restaurant Reservation System',
    headline: 'Table booking built around real availability and clear payment review.',
    summary:
      'A full-stack restaurant reservation system built with Java, Spring Boot, and a browser-based frontend. Customers choose tables and see package prices before booking; staff manage reservations, tables, and manual GCash payment reviews.',
    status: 'Academic Project',
    statusNote: 'Demo mode uses a local H2 database. GCash transfers and refunds are recorded and reviewed manually; the app does not process payments itself.',
    year: '2026',
    presentation: 'architecture',
    problem:
      'Restaurant reservations need to account for party size, table combinations, overlapping time slots, and payment status while giving staff a reliable way to review bookings.',
    solution:
      'A Spring Boot API keeps booking rules in domain and service layers, rechecks table availability inside a transaction, and records price snapshots and payment review states. A web interface gives customers a booking flow and staff an administration dashboard.',
    stack: [
      { name: 'Java', note: 'Domain and backend logic' },
      { name: 'Spring Boot', note: 'REST API and security' },
      { name: 'JavaScript', note: 'Customer and admin interface' },
      { name: 'MySQL', note: 'Production-style relational database option' },
      { name: 'H2', note: 'Local demo database' },
      { name: 'Spring Data JPA', note: 'Persistence layer' },
      { name: 'Flyway', note: 'Schema migrations' },
    ],
    concepts: [
      'Encapsulation',
      'Inheritance and polymorphism',
      'Service abstraction',
      'Transactional reservations',
      'Database locking',
      'Role-based access control',
      'Manual payment verification',
    ],
    highlights: [
      {
        title: 'Tables that really fit',
        body: 'Customers can select or combine 2-, 4-, and 6-seat tables, or let the system choose a sufficient group for their party.',
      },
      {
        title: 'Overlap protection',
        body: 'The booking service rechecks availability after acquiring a database lock, so concurrent requests cannot reserve the same table for overlapping times.',
      },
      {
        title: 'Price snapshots',
        body: 'The package price of each selected table is shown before booking and stored with the reservation, preserving the agreed amount if prices later change.',
      },
      {
        title: 'Staff-reviewed payments',
        body: 'Customers submit a GCash transfer reference and optional receipt. Staff verify or reject it, and manual refunds keep an audit history.',
      },
    ],
    scope: {
      implemented: [
        'Customer registration and table booking',
        'Date-first availability and table assignment',
        'Customer reservation history and cancellation',
        'Admin dashboard for bookings, tables, and customers',
        'Package pricing and manual payment review',
        'Role-based access and automated tests',
      ],
      planned: [],
    },
    architecture: {
      title: 'System architecture',
      caption: 'The browser calls Spring Boot controllers; services enforce reservation rules and persist through repositories.',
      nodes: [
        { label: 'Browser UI', detail: 'HTML · CSS · JavaScript' },
        { label: 'Spring Boot', detail: 'Controllers · security' },
        { label: 'Domain Services', detail: 'Booking · pricing · payments' },
        { label: 'Spring Data JPA', detail: 'Repositories · migrations' },
        { label: 'MySQL / H2', detail: 'Application · demo data' },
      ],
    },
    images: [{ src: 'resto-rant/reservation-demo.jpg', caption: 'Reservation confirmation from the earlier checkout demo', alt: 'Resto Rant confirmation for a twelve-person booking across two tables in the earlier deposit demo.', kind: 'desktop' }],
    links: { github: 'https://github.com/enzmonz/Resto-Rant-OOP-System', demo: null },
    cinnabyte: false,
  },
  {
    slug: 'intramuros-battle-for-manila',
    index: '05',
    title: 'Intramuros – Battle for Manila',
    shortTitle: 'Intramuros: Battle for Manila',
    category: 'Command & Conquer Map Design',
    headline: 'An eight-player, Manila-inspired battlefield for Generals: Zero Hour.',
    summary:
      'A custom Command & Conquer: Generals – Zero Hour map set around a fictionalized Intramuros. It brings together eight player starts, connected roads and bridges, urban districts, and a PLM-inspired campus.',
    status: 'In Development',
    statusNote: 'The current map package passes static route and placement checks; its latest revisions still need live in-game testing.',
    year: '2026',
    presentation: 'game',
    stack: [
      { name: 'Command & Conquer: Generals – Zero Hour', note: 'Target game and native map assets' },
      { name: 'Python', note: 'Map generation and validation scripts' },
    ],
    concepts: ['Level layout', 'Route connectivity', 'Procedural map generation', 'Game AI configuration'],
    highlights: [
      {
        title: 'Manila-inspired setting',
        body: 'The map places recognizable areas such as Intramuros, Fort Santiago, Rizal Park, and a PLM-inspired campus into a fictional skirmish layout.',
      },
      {
        title: 'Eight connected starts',
        body: 'Map checks verify routes from all eight player starts to the center and preserve bridge and base-building clearances.',
      },
      {
        title: 'Map-local AI profile',
        body: 'A custom AI configuration adjusts construction and team-production pacing for the map. Its latest behavior has not yet been measured in a live match.',
      },
    ],
    scope: {
      implemented: ['Eight-player map package', 'Manila-inspired terrain and districts', 'Static route and placement validation'],
      planned: ['Live multiplayer and balance testing of the latest revision'],
    },
    architecture: { title: 'Map workflow', caption: '', nodes: [] },
    images: [
      {
        src: 'intramuros/terrain-review.png',
        alt: 'Labeled schematic terrain review of the Intramuros map, showing the river, bridges, city districts, PLM, and eight-player road network.',
        caption: 'Terrain review (schematic, not a game screenshot)',
        kind: 'desktop',
      },
    ],
    links: { github: null, demo: null },
    cinnabyte: false,
  },
  {
    slug: 'pixel-legends-ng-maynila',
    index: '06',
    title: 'Pixel Legends ng Maynila',
    shortTitle: 'Pixel Legends',
    category: 'Game Development',
    headline: 'A pixel-art RPG where solving math questions powers each attack.',
    summary:
      'A turn-based roguelike RPG for Windows built with Python and Pygame. Players choose a hero, solve a math question to attack, and progress through World or Infinite mode.',
    status: 'In Development',
    statusNote: 'World and Infinite modes are playable. The project remains in active development.',
    year: '2026',
    presentation: 'game',
    stack: [
      { name: 'Python', note: 'Game logic' },
      { name: 'Pygame', note: 'Rendering and input' },
      { name: 'SQLite', note: 'Local saves' },
      { name: 'Supabase', note: 'Optional accounts and online progress' },
    ],
    concepts: ['Turn-based combat', 'Procedural questions', 'Roguelike progression', 'Local saves', 'Online multiplayer'],
    highlights: [
      {
        title: 'Math-driven combat',
        body: 'A correct answer lets the chosen hero attack; a mistake or timeout gives the enemy a counterattack.',
      },
      {
        title: 'Two ways to play',
        body: 'World mode has four maps of ten stages each. Infinite mode mixes topics and continues as long as the squad survives.',
      },
      {
        title: 'Solo and online play',
        body: 'The game runs offline with local saves, while optional account features support online progress and multiplayer.',
      },
    ],
    scope: {
      implemented: ['World and Infinite modes', 'Math-based turn combat', 'Local saves', 'Bestiary and hero summoning', 'Optional online multiplayer'],
      planned: [],
    },
    architecture: { title: 'Game architecture', caption: '', nodes: [] },
    images: [
      {
        src: 'pixel-legends/battle.jpg',
        alt: 'Pixel Legends battle screen with four heroes facing a duwende in a pixel-art courtyard.',
        caption: 'Turn-based battle',
        kind: 'desktop',
      },
      {
        src: 'pixel-legends/world-map.jpg',
        alt: 'Pixel Legends World mode showing four maps and the first stage selection.',
        caption: 'World mode',
        kind: 'desktop',
      },
    ],
    links: { github: 'https://github.com/Pixel-Legends-Ng-Maynila/Pixel-Legends-Ng-Maynila-Game', demo: null },
    cinnabyte: false,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const statusTone: Record<ProjectStatus, 'accent' | 'warn' | 'info' | 'neutral'> = {
  Deployed: 'accent',
  'In Development': 'accent',
  'Academic Project': 'info',
  'Design Project': 'info',
  Concept: 'neutral',
};
