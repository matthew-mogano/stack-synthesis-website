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

// The three layers of the hero stack, and the pop-ups in the Blueprint section.
export const PILLARS = [
  { id: 'redesign', name: 'Redesign', short: 'Draw the system you should have.', detail: 'Your architect follows the work as it really happens, finds where the software gets in the way, and draws the system you should have had.' },
  { id: 'rebuild', name: 'Rebuild', short: 'Build it, and connect what you keep.', detail: 'We build from that drawing. New software where you need it, and proper connections to the tools worth keeping.' },
  { id: 'reclaim', name: 'Reclaim', short: 'Take back your time and your data.', detail: 'You take back the hours lost to copying, the data spread across platforms, and the freedom to change how you work.' },
];

// Words the hero types by mistake before correcting to the motto. Keep them no longer than "Solutions".
export const TYPED_WORDS = ['Software', 'Systems', 'Problems', 'Answers', 'Machines', 'Parts', 'Ideas', 'Tools'];

// The services, one poster each. id picks the poster's colours and layout in home.css.
export const SERVICES_TITLE = 'What we do';
export const ZINES = [
  { id: 'draw', numeral: 'I', word: 'Plan', name: 'Solution Architecture', title: 'The master plan.', body: 'This is where everything begins: understanding the problem and designing the full solution around it. We work out what needs to be built, how the pieces fit together, and how the system will grow with you, all before development starts.', when: 'You have a problem or an idea and need a clear, reliable plan to bring it to life.', pieces: ['/art/blueprint.webp', '/art/cut-wheel.webp', '/art/cut-turbine.webp', '/art/cut-gear.webp'] },
  { id: 'open', numeral: 'II', word: 'Parts', name: 'System Design', title: 'How every part works together.', body: 'We design the internal structure of your systems: how data moves, how components connect, and how everything stays fast, secure and stable as you scale. Good system design is the difference between software that lasts and software that breaks.', when: 'You’re building something new or your current system is struggling under growth.', pieces: ['/art/zine/keyboard.webp', '/art/zine/monitor.webp', '/art/cut-gear.webp', '/art/cut-wheel.webp'] },
  { id: 'watch', numeral: 'III', word: 'Data', name: 'Data Analysis', title: 'Turning information into insight.', body: 'Your business already has the answers. They’re buried in spreadsheets, databases and disconnected tools. We gather, clean and analyse your data so you can see what’s really happening and make decisions with confidence.', when: 'You have plenty of data but no clear picture, or reports you can’t fully trust.', pieces: ['/art/zine/tv-left.webp', '/art/zine/tv-right.webp', '/art/zine/tv-mid.webp', '/art/zine/tv-top.webp'] },
  { id: 'build', numeral: 'IV', word: 'Tools', name: 'Technology Advisory', title: 'The right tools, for the right reasons.', body: 'With countless platforms competing for your budget, choosing well matters. We give honest, independent advice on what to adopt, what to keep and what to drop, based on your goals rather than a sales target.', when: 'You’re facing a big technology decision, or paying for tools that aren’t earning their keep.', pieces: ['/art/zine/clock.webp', '/art/zine/monitor.webp', '/art/zine/tv-mid.webp', '/art/zine/tv-top.webp', '/art/cut-wheel.webp', '/art/cut-turbine.webp'] },
  { id: 'time', numeral: 'V', word: 'Auto', name: 'Process Automation', title: 'Let the machines do the repetitive work.', body: 'We find the manual, repetitive tasks slowing your team down, such as data entry, approvals, reports and follow-ups, and automate them. Your people get their time back for work that actually needs a human.', when: 'Your team spends hours on tasks that feel like they should run themselves.', pieces: ['/art/zine/clock.webp', '/art/zine/bill-a.webp', '/art/zine/bill-b.webp', '/art/zine/bill-c.webp'] },
];

export const BOTTLENECK = {
  crash: 'SYSTEM_HAS_CRASHED',
  sub: 'Troubleshooting problem',
  title: 'Somewhere along the way, your tools started running you.',
  closing: 'It isn’t that your team isn’t capable. Your systems were never designed to work together, or to grow with you.',
  chapters: [
    { event: 'One', name: 'The Fit', quote: 'This is perfect for us.', text: 'You’re small and moving fast. You choose an off-the-shelf tool that handles exactly what you need. It’s affordable and easy, and it works.', label: 'The hidden crack', fault: 'It was built for the business you are today, not the one you’re becoming.' },
    { event: 'Two', name: 'The Growth', quote: 'Let’s just add another tool for that.', text: 'More customers, more staff, more departments. Each team picks software that solves its own problem: one for sales, one for accounts, one for operations.', label: 'The bottleneck', fault: 'Silos. Your systems don’t talk to each other, so information lives in different places and no one has the full picture.' },
    { event: 'Three', name: 'The Patchwork', quote: 'Ask Thabo, he knows how it works.', text: 'To connect everything, your team builds workarounds: exported spreadsheets, copy-and-paste routines, manual double entry. A few people become the only ones who understand the system.', label: 'The bottleneck', fault: 'Manual work and key-person dependency. Hours disappear into admin, mistakes creep in, and if one person leaves, the knowledge goes with them.' },
    { event: 'Four', name: 'The Strain', quote: 'Why does this report take three days?', text: 'The volume grows. More data, more users, more transactions. The software slows down, licence costs climb per user, and reports can’t be trusted without being checked by hand.', label: 'The bottleneck', fault: 'Scale. The system technically works, but it’s slow, expensive and fragile under pressure.' },
    { event: 'Five', name: 'The Shift', quote: 'Our customers expect more than we can offer.', text: 'The market moves. Customers want online booking, mobile access, instant updates and integrations with the platforms they already use. Competitors launch faster.', label: 'The bottleneck', fault: 'Rigidity. Your software can’t adapt. Changes take months, the vendor won’t customise, and you’re locked into a system that sets your limits.' },
    { event: 'Six', name: 'The Breaking Point', quote: 'We can’t grow until we fix this.', text: 'New opportunities get turned down. Security and compliance risks pile up. The software you once relied on is now the biggest thing standing between you and your next stage.', label: 'The bottleneck', fault: 'Growth itself. The business is ready to move. The system isn’t.' },
  ],
  stackTitle: 'The possibilities are endless',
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

// The About page.
export const PROCESS = {
  title: ['How We Work:', 'From Idea to System'],
  lead: 'Great software doesn’t start with code. It starts with understanding. Our five-step process takes your idea from a thought in someone’s head to a system that runs your business.',
  steps: [
    { id: 'idea', numeral: 'I', name: 'The Idea', line: 'It starts in someone’s head.', body: 'Every system that has ever been built started as a frustration, a question or a “what if?” Maybe it’s a process that could be faster, a service your customers keep asking for, or a problem your team has quietly worked around for years. We start by listening, so we understand the idea in your words before we put it in ours.', get: 'A clear problem statement, so everyone knows exactly what we’re solving and why.' },
    { id: 'inquiry', numeral: 'II', name: 'The Inquiry', line: 'Knowing what to build.', body: 'Here we gather requirements. We talk to the people who’ll use the system, map your current processes, review the tools you already have, and find the real needs behind the requests. This is where most projects succeed or fail, so we don’t rush it.', get: 'A requirements document covering what the system must do, who it serves, and what success looks like.' },
    { id: 'blueprint', numeral: 'III', name: 'The Blueprint', line: 'Sketched before it’s built.', body: 'Your Architect designs the solution: how the pieces fit together, which tools to keep, connect, replace or build, and how it will grow with you. You see the full picture (structure, costs and timeline) before any money goes into development.', get: 'A solution blueprint, with architecture diagrams, a technology recommendation and a delivery roadmap.' },
    { id: 'build', numeral: 'IV', name: 'The Build', line: 'Measured twice. Built once.', body: 'The blueprint becomes reality. We build, integrate and test in stages, checking in with you along the way so there are no surprises at the end. Everything is designed around keeping your business running while the new system takes shape.', get: 'A working system, built to plan, tested and ready for your team.' },
    { id: 'unveiling', numeral: 'V', name: 'The Unveiling', line: 'Launched, refined, and ready to grow.', body: 'We launch the system, train your team, and stay close while it settles in. As your business grows, we help it evolve, so you never end up back at Chapter VI of the bottleneck timeline.', get: 'A smooth launch, a trained team and an Architect on hand for whatever comes next.' },
  ],
  closing: ['Every masterpiece started as a sketch.', 'What’s yours?'],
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
