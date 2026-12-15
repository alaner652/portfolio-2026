export const WORK_EN: Record<
  string,
  { title?: string; status: string; result?: string; description: string; highlights?: string[]; lessons?: string[] }
> = {
  labslot: {
    status: 'Live on campus',
    result:
      'A computer-lab booking system for a school, running on its own server, without changing a line of the school’s existing systems.',
    description:
      'Staff sign in with their school account, see each computer lab’s week (scheduled classes and periods already booked), request periods, and an administrator approves. Timetables and roles are read from the school database, read-only; requests and the audit log live in LabSlot’s own SQLite. Frontend and backend ship as one jar, deployed with Docker on the school’s Ubuntu server.',
  },
  'testa-lms': {
    title: 'Testa LMS',
    status: 'Awaiting rollout',
    result:
      'An online learning platform for a school: courses, assignments, grades and exams in one place. Held 10,000 people at once with a laptop as the server, restore rehearsed, not yet in use.',
    description:
      'Teachers post materials, set assignments, open discussions and run exams inside a course; students sign in with their school account to submit work, sit exams and see grades. Rosters and courses sync from the school database every day, so courses keep working when the school’s systems are down. It all runs on one host, with no Redis and no message queue, and responses still take 0.2 s with 6,000 people at once.',
  },
  testa: {
    status: 'Open source',
    result:
      'An open-source online exam system: verified on production images with 300 candidates at once and a full exam with no Internet. The exams in Testa LMS come from here.',
    description:
      'Teachers write questions, an exam officer schedules the exam and prints login slips, and candidates sit it in a computer lab with a candidate number and login code. Choice and fill-in questions grade themselves and essays are graded anonymously by one or more teachers; timing, submission and grading happen only on the server, and papers sent to candidates never contain answers. It works with or without the Internet.',
  },
  'build-the-cat-gunner': {
    status: 'Live',
    result: 'My first self-published Roblox game, after years of client work.',
    description:
      "Lead a squad of cats and fight your way through: roll dice to fuse guns from D up to XX, a boss every 10 stages, rebirth when you reach the end. The first game published under Alaner's Studio, launched October 2026.",
  },
  'tpcu-mcp': {
    status: 'Open source',
    result:
      'Ask "what classes do I have this week" or "how many periods did I miss last month" inside an AI chat, instead of clicking through the school system page by page.',
    description:
      'Wraps the school system (timetable, attendance, grades, leave requests, work-study clock-ins) into MCP tools, so AI apps like Claude Code and Claude Desktop can query and act straight from the chat. Credentials stay in memory and never touch disk, and tools that change data ask the user first. It is the third version of one idea: the first two were Easy TPCU, which posted charts to Discord, and Agora-AI, with a backend of its own, until it turned out no backend was needed.',
  },
  'taipei-codefest': {
    title: 'Town Pass Assistant',
    status: 'Hackathon award',
    result:
      'Town Pass has so many services that most people struggle to find their way, let alone people with disabilities or older residents; so we built more than an agent and made the service usable. Honorable Mention, Taipei CodeFest 2026.',
    description:
      'An accessible assistant inside Town Pass: say a sentence or tap a suggestion to find accessible toilets or parking, or head to the right service; nothing opens until the user confirms, and nothing is submitted for them. The model runs on the phone, so conversations never reach the cloud. My first hackathon, team of five; I handled the pitch, the agent design and tool integration.',
  },
  'girls-band-shot': {
    status: 'Live',
    result: 'A gallery of girls-band anime dialogue: browse five series episode by episode, or type a line to find that moment and save it as a screenshot or GIF.',
    description:
      'Every line of dialogue is a picture. Browse by series and episode, or type a line to find the frame and save it as an image or a GIF; the line need not be exact, and a character that only sounds the same or one or two that are off will still find it. The lines are read off the subtitles in the video. It runs on one VM at home. Built solo, with AI assistance.',
  },
  homelab: {
    status: 'Live',
    result: 'The network at home and one Proxmox host: Girls Band Shot runs on it, with no port open to the outside.',
    description:
      'The website\'s VM connects out to Cloudflare Tunnel, and the cameras and I come in over a VPN, so no port is open to the outside. Monitoring, alerts, the daily backup and the daily check all run by themselves.',
  },
  order: {
    status: 'Paused',
    result: 'Customers scan a code and order through LINE; the owner gets the order on LINE at once.',
    description:
      'Customers scan the QR code on the table, log in with LINE and order: items, options, eat in or take away. The owner gets the order on LINE at once and moves it through accepted, preparing and ready in the admin page, and the customer\'s screen follows. Orders are modeled as a state machine with SSE for progress, and each order keeps a snapshot of names and prices, so later menu edits never alter past orders. Still waiting for a shop willing to try it.',
  },
  'foodie-ai': {
    status: 'Offline',
    result:
      'The architecture couldn\'t hold and the backend died, but I learned that "it runs" and "it holds up" are two different things.',
    description:
      'Say what you feel like eating in one sentence; it finds restaurants near you and a model picks a few and says why. I still think the idea works, but the architecture couldn\'t hold, the backend died long ago, and the model and APIs it relied on have expired. The first time I understood that "it runs" and "it holds up" are two different things.',
  },
  soullike: {
    status: 'Playable prototype',
    result:
      'A soulslike boss fight you can play start to finish: combos, blocks, executions, and an enemy that reads your moves.',
    description:
      'A soulslike action game on Roblox that tries to recreate how Souls combat feels. Combos, heavy attacks, blocks, roll i-frames, backstabs and executions; the enemy has a posture bar and delays its swings to break your rhythm. Hit timing comes from keyframe markers on the animations, and damage and i-frame windows are computed on the server. A faithful recreation is still a long way off. Solo, AI-assisted.',
  },
  'cooking-game': {
    status: 'Client work',
    result: 'A cooking game built for a client in my freelance years; what remains is the demo video from then.',
    description:
      'A cooking-themed Roblox game built during my freelance years, with game systems and interaction logic in Luau. The video is the demo from back then.',
  },
}

export const JOURNEY_EN: { track: string; title: string; detail: string }[] = [
  {
    track: 'Games',
    title: 'Opened Roblox for the first time',
    detail:
      "Playing at first. Then I found out games could be made, and that's where looking up English tutorials and YouTube began. In 2020 I spent the first semester in a sports class and transferred the second. I was deep into Roblox and spent most of my time there.",
  },
  {
    track: 'Games',
    title: 'Started making games and writing code',
    detail:
      'Roblox Studio and Lua: from editing maps to understanding functions, events and objects, until I finished a game of my own.',
  },
  {
    track: 'Freelance',
    title: 'From Robux to paid commissions',
    detail:
      'Started taking commissions in 2022, paid in Robux at first, plus some unpaid collaborations. Later I worked regularly with developers around the world, all in English, on skill systems, combat feel and FPS frameworks; paid work started in 2024. In 2023 I also began learning front end and the web, the first things outside games.',
  },
  {
    track: 'Games',
    title: 'Joined CubexStudios',
    detail:
      "Started writing game scripts with CubexStudios, and later became lead scripter. Since 2026 we've been building the studio's own games.",
  },
  {
    track: 'Community',
    title: 'Went out to see how others work',
    detail:
      'Started going to meetups in different fields. That summer I went to a Flutter Meetup as a developer; I was the youngest person in the room.',
  },
  {
    track: 'Security',
    title: 'Slowed down; security took root',
    detail:
      'Fewer events, more time alone digging in; security grew out of this year. Started applying for internships too.',
  },
  {
    track: 'Systems',
    title: 'Building systems for the school',
    detail:
      'Between April and June I found vulnerabilities in the school system and reported them through HITCON ZeroDay; the computing center brought me in. Then I built LabSlot and Testa LMS for the school. It was the first time something I built was what an organization uses every day, and the questions became accounts, permissions, backups and handover.',
  },
  {
    track: 'Now',
    title: "A year that hasn't started yet",
    detail:
      "The computing center work continues. On the games side I no longer only write scripts: I'm building the studio's own games with CubexStudios, and I published Build The Cat Gunner myself, doing the design, UI, balancing, ads and post-launch analytics. Part-time work, starting things up and self-study all continue in parallel.",
  },
]

export const OFFERS_EN: { verb: string; label: string; description: string }[] = [
  {
    verb: 'Build',
    label: 'End-to-end delivery',
    description:
      'From requirements and architecture to front end, back end, deployment and operations, all by one person. LabSlot is live on campus; Testa LMS is deployed on the school’s VM.',
  },
  {
    verb: 'Defend',
    label: 'Security and reliability',
    description:
      'Look at my own work the way an attacker would. Found an IDOR in a school system, disclosed it responsibly, and was invited into the computing center to fix it. Systems I deliver are backed up, and the restore has been rehearsed.',
  },
  {
    verb: 'Integrate',
    label: 'Systems integration',
    description:
      'Work out an undocumented existing system and connect to it without touching it. Both systems built for the school only read its database and never write to it.',
  },
]

export const ABOUT_WHO_EN =
  "small R, alaner652 online. Taught myself Roblox Studio in middle school and started taking Roblox commissions in 2022; later I built my own products, front end, back end and deployment all by myself. In 2026 I reported a vulnerability in the school's administrative system, the computing center brought me in for authorized security work and internal automation, and I went on to design and deliver two systems for the school: LabSlot, a computer-lab booking system, and Testa LMS, an online learning platform. What I want to build now is systems an organization actually runs on, and I'm learning how to turn technology into products that last."

export const ABOUT_WORDS_EN = {
  lead: 'What I like keeps changing: games first, then the web, now security. No one at home works in tech and there was no cram school; every step was looked up and figured out alone. The lines below were actually learned along the way, not made up.',
  lines: [
    {
      text: 'If the answer can be found, it can be built.',
      from: 'Opening Roblox Studio for the first time',
    },
    { text: "Building it doesn't mean anyone wants it.", from: 'Roblox freelance work' },
    {
      text: '"It runs" and "it holds up" are two different things.',
      from: 'After the Foodie AI backend died',
    },
    {
      text: "Seeing the problem doesn't mean you have permission to touch it.",
      from: 'The university computing center',
    },
  ],
}

export const HIRE_EN = {
  lead: 'Roblox scripter focused on combat systems: combos, skills, hit feel and FPS frameworks, and whole games too. Commissions since 2022, paid work since 2024, and now lead scripter at CubexStudios.',
  studio:
    'Started scripting for CubexStudios in 2024, including a commissioned sword combat system (Sword System). Later became lead scripter; since 2026 we build the studio’s own games.',
  services: [
    {
      label: 'Combat systems',
      description:
        'Combos, skills, blocking and dodging, executions, hit feel (camera shake, hit stun, effect timing), plus FPS frameworks. Damage and hit detection run on the server; the client only says "I swung", so exploits can\'t change the outcome. It\'s the part clients mention most in their reviews.',
      deliverable: 'A combat module that drops into your project',
    },
    {
      label: 'Game systems',
      description:
        'Progression, inventory, gacha and merging, bosses, leaderboards, daily quests, saving. Saves use session-locked ProfileStore, and every remote checks rate limit, types, ownership and balance before it writes anything.',
      deliverable: 'A system module ready to plug in',
    },
    {
      label: 'A whole game',
      description:
        'From design, systems and UI to tuning with live data after launch. Build The Cat Gunner went from first commit to published by one person (AI-assisted). Or I take just the piece you’re missing.',
      deliverable: 'A game ready to publish',
    },
  ],
  servicesNote:
    'Strict Luau in a real editor, automated tests with Lune, synced into Studio with Rojo; tunable numbers live in config.',
  steps: [
    {
      label: 'Talk',
      description:
        "Message me on Discord with the system you need, what kind of game it's for and roughly when. Reference videos help; no spec needed.",
    },
    {
      label: 'Quote',
      description:
        'Quoted per project, paid via PayPal. Scope and deliverables agreed up front; extras are quoted separately, and the price never changes midway.',
    },
    {
      label: 'Build',
      description:
        "A working version first, recorded so you can see it, then we add to it. You get updates as it moves; I won't vanish for two weeks and hand over a bundle.",
    },
    {
      label: 'Handover',
      description:
        'The code is yours: as a Rojo project or dropped straight into your place. Numbers live in config and I’ll show you how to tune them. Issues after handover are covered for an agreed period.',
    },
  ],
  notes: [
    {
      q: 'Can we work in English?',
      a: 'Yes. Most developers I’ve worked with are overseas, and it has always been in English.',
    },
    {
      q: 'How long does it take?',
      a: "Depends on scope. The timeline comes with the quote, and I won't promise what I can't deliver.",
    },
    {
      q: 'Who owns the result?',
      a: 'You do. I only keep the right to show it in my portfolio, and I’ll ask first; confidential work stays out.',
    },
    {
      q: 'Do you take work outside Roblox?',
      a: 'Yes. Web products, LINE bots, automation, system integration and authorized security testing; the cases are in my portfolio.',
    },
  ],
}

export const SKILLS_EN_LABELS = [
  'Languages',
  'Game development',
  'Backend and services',
  'Frontend',
  'Infrastructure',
  'Tools and AI',
]
export const SKILL_ITEMS_EN: Record<string, string> = {}

export const RECORDS_EN: { kind: string; title: string; detail: string }[] = [
  {
    kind: 'Award',
    title: 'Honorable Mention, Taipei CodeFest 2026',
    detail:
      'Town Pass Assistant, a team of five; I led the pitch, the agent design and tool integration.',
  },
  {
    kind: 'Disclosure',
    title: "ZD-2026-00351 IDOR in the school's administration system",
    detail:
      "It let anyone read other students' personal data; disclosed responsibly through HITCON ZeroDay.",
  },
  {
    kind: 'Disclosure',
    title: 'ZD-2026-00341 Reflected XSS on the login page',
    detail: 'The sign-in error message echoed the account field back without HTML escaping.',
  },
]

export const EDUCATION_EN = [
  {
    period: '2023 — 2028 (expected)',
    school: 'Taipei City University of Science and Technology',
    program: 'Computer Science and Information Engineering, five-year program',
    note: 'Currently in year four. Also preparing for the 116 special-talent admission.',
  },
]
