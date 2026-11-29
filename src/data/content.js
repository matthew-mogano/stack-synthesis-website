// Edit this file to change the company copy used across the site.
export const COMPANY = {
  name: 'Stack Synthesis',
  motto: 'The Assembly of Solutions',
  line: 'We find your software’s limits, then design and build the fix.',
  about: 'Stack Synthesis is the solutions architect for your company: we examine the software you run, explain what holds it back, and deliver what fixes it.',
  // Used by the old About page, which is not routed at the moment.
  mission:
    'To help companies understand the limits of their software and deliver the solutions that remove them.',
};

// The three layers of the hero stack, and the three pop-ups in the Blueprint section.
export const PILLARS = [
  { id: 'redesign', name: 'Redesign', art: '/art/cut-wheel.webp', hook: 'Is your software making you work around it?', short: 'Draw the system you should have.', detail: 'Your architect follows the work as it really happens, finds where the software gets in the way, and draws the system you should have had.' },
  { id: 'rebuild', name: 'Rebuild', art: '/art/cut-turbine.webp', hook: 'Five tabs open, and none of them agree?', short: 'Build it, and connect what you keep.', detail: 'We build from that drawing. New software where you need it, and proper connections to the tools worth keeping.' },
  { id: 'reclaim', name: 'Reclaim', art: '/art/cut-gear.webp', hook: 'When did your tools start running you?', short: 'Take back your time and your data.', detail: 'You take back the hours lost to copying, the data spread across platforms, and the freedom to change how you work.' },
];

// Draft story copy.
export const STORY = {
  title: 'Every machine that works began as a drawing.',
  body: [
    'Stack Synthesis is a solutions architect for companies. We study the software you run, show you where it limits you, and draw what should take its place.',
    'Then we build it, part by part, until the whole thing turns.',
  ],
};

export const BOTTLENECK = {
  sub: 'When software becomes the bottleneck',
  title: 'Somewhere along the way, your tools started running you.',
  body: [
    'It usually starts well. A new system promises to save time, so you adopt it. Then another for a different team. Then a spreadsheet to connect the two. Then someone becomes “the person who knows how it works.”',
    'A few years later, your team copies data between platforms by hand. Reports take days. Customers wait while staff switch between five tabs. Every new hire needs weeks just to learn the workarounds. And when you want to grow, launch something new or change how you work, the software says no.',
    'It isn’t that your team isn’t capable. Your systems were never designed to work together, or to grow with you.',
  ],
  stackTitle: 'Software that lasts',
};

export const BLUEPRINT = {
  title: 'Start your Blueprint',
  file: 'Architect.txt',
  role: 'The Architect',
  body: [
    'Your architect is the person responsible for how your software fits together. They listen first, then work out what your systems are stopping you from doing.',
    'From there they plan the solution, lead the build, and stay accountable until it works.',
    'Their work comes in three parts.',
  ],
  doneTitle: 'That is the whole blueprint.',
};

// Fill these in to replace the placeholders. Put the photo in public/ and give its path, such as '/founder.jpg'.
export const FOUNDER = { name: '', photo: '', bio: [] };

// id is used in /book?topic=<id> to preselect the form's topic.
export const LIMITS = [
  { id: 'disconnected', label: 'Systems that don’t talk', find: 'The same record typed into several systems, and nobody sure which one is right.', fix: 'One shared source of data, with each system connected to it.' },
  { id: 'manual', label: 'Work still done by hand', find: 'Approvals, reports and handovers that live in email and spreadsheets.', fix: 'A workflow that moves the job along and records each decision.' },
  { id: 'outgrown', label: 'Software you’ve outgrown', find: 'A tool chosen for a smaller company, now held together by workarounds.', fix: 'A replacement shaped around how you work, moved across in stages.' },
  { id: 'reporting', label: 'Reports you can’t trust', find: 'Figures that change depending on who pulled them, and when.', fix: 'Agreed definitions and a live view that everyone reads from.' },
];

export const BOOKING = {
  consultation: {
    tab: 'Consultation',
    title: 'Meet your architect.',
    lead: 'Tell us what your software can’t do, then choose a time to talk.',
    last: ['Meet your architect', 'We talk through the limits you see and what could remove them.'],
  },
  demo: {
    tab: 'Solution demo',
    title: 'See a solution assembled.',
    lead: 'Tell us how you work, then choose a time for a walkthrough.',
    last: ['Watch it come together', 'We show how a solution is designed, connected and delivered.'],
  },
};

export const ORG_SIZES = ['1–10', '11–50', '51–200', '201–1,000', '1,000+'];

// Sample hours for the test build. Replace with a real calendar.
export const TIMES = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

// Placeholder content from the previous site, kept but not shown.
export const HISTORY = [
  ['2008', 'Founded', 'Started as a two-person IT support shop in Gaborone.'],
  ['2012', 'First enterprise client', 'Won our first multi-site network and systems contract.'],
  ['2017', 'Software division', 'Launched custom development for local businesses.'],
  ['2021', 'Cloud & security', 'Expanded into managed cloud and cybersecurity services.'],
  ['2025', 'Regional growth', 'Opened delivery partnerships across Southern Africa.'],
];

const p = (id, name, role, bio) => ({ id, name, role, bio, image_url: '' });
const lorem =
  'Replace this placeholder with a short biography covering background, experience and what this person does for the company.';

export const BOARD = [
  p(1, 'Board Member One', 'Chairperson', lorem),
  p(2, 'Board Member Two', 'Non-Executive Director', lorem),
  p(3, 'Board Member Three', 'Managing Director', lorem),
  p(4, 'Board Member Four', 'Finance Director', lorem),
];

export const TEAM = [
  p(11, 'Team Member One', 'Head of Engineering', lorem),
  p(12, 'Team Member Two', 'Lead Developer', lorem),
  p(13, 'Team Member Three', 'Security Analyst', lorem),
  p(14, 'Team Member Four', 'Network Engineer', lorem),
  p(15, 'Team Member Five', 'Project Manager', lorem),
  p(16, 'Team Member Six', 'Client Success Lead', lorem),
];
