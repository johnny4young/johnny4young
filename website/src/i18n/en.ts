export const en = {
  meta: {
    home: {
      title: 'Johnny IV Young · Useful tools for people',
      description:
        'Software developer building fast, light tools that solve a real need: Gancho, Portavoz, Lingua, Puntovivo and more.',
    },
    projects: {
      title: 'Projects · Johnny IV Young',
      description:
        'Every tool I have built, for your Mac, your business, your code and your AI agents, with where to get each one.',
    },
    about: {
      title: 'About · Johnny IV Young',
      description:
        'Who I am, what I care about when I build software, and what clients hire me for.',
    },
    notFound: {
      title: 'Page not found · Johnny IV Young',
      description: 'This page does not exist.',
    },
  },
  common: {
    skip: 'Skip to content',
    homeAria: 'Johnny IV Young, home',
    primaryNav: 'Main',
    languageSelect: 'Language',
    visit: 'Visit {site}',
    docs: 'Read the docs',
    source: 'See the source',
    sourceGh: 'See it on GitHub',
    tryIt: 'Try it in the browser',
    shotAlt: '{name} screenshot',
    glossAbbr: 'en.',
  },
  nav: {
    projects: 'Projects',
    about: 'About',
  },
  hero: {
    role: 'developer',
    h1: { before: 'I build ', mark: 'useful tools', after: ' for people.' },
    lead: "Software that is fast, light and solves a real need, made with today's AI where it helps.",
    cta1: "See what I've built",
    cta2: 'Read about me',
    fact: '{published} tools published, {dev} in development.',
    dockAria: 'Pick a tool to preview',
    pause: 'Pause the preview',
  },
  care: {
    h2: 'Three things I care about',
    lead: 'They decide what I build and when I call it done.',
    items: [
      {
        title: 'Useful to someone',
        text: 'A tool is done when a person uses it because it solves something in their day.',
        proof: 'Keeps what you copy on Mac, iPhone and iPad',
      },
      {
        title: 'AI that does real work',
        text: 'Transcription, search and answers built into the tool, running on your device when it can.',
        proof: 'Transcribes and summarizes meetings on your Mac',
      },
      {
        title: 'Fast and light',
        text: 'Optimized software. It opens right away, works without a connection and stays out of your way.',
        proof: 'Keeps selling when the internet drops',
      },
    ],
  },
  feat: {
    h2: 'Tools you can use today',
    lead: "A few to start with. Every card takes you to the tool's site or its code.",
  },
  projects: {
    h1: { before: "Everything I've ", mark: 'built.', after: '' },
    lead: '{published} tools published and {dev} in development, for your Mac, your business, your code and your AI agents.',
    filterAria: 'Filter projects',
    filters: {
      all: 'All',
      mac: 'Mac and iPhone',
      biz: 'Business',
      dev: 'Developers',
      ai: 'AI agents',
      lab: 'Lab',
    },
    groups: {
      mac: 'For your Mac and iPhone',
      biz: 'For your business',
      dev: 'For developers',
      ai: 'For AI agents',
      lab: 'In the lab',
    },
    badges: {
      dev: 'in development',
      private: 'private',
      public: 'public',
    },
  },
  brew: {
    h2: 'Install with Homebrew',
    lead: 'The Mac apps and the command-line tools install from one tap, always on the latest version.',
    cta: 'See the Homebrew tap',
    termAria: 'Homebrew commands',
  },
  about: {
    h1: { before: 'I like building tools that end up in ', mark: "someone's day.", after: '' },
    bio: [
      "I'm <b>Johnny IV Young</b>, a software developer. I build useful tools and I use AI where it makes them better.",
      'I care about optimized software: quick to open, light on your machine and working without a connection.',
      'What makes me happy is seeing people use it. It means it solved something they needed.',
    ],
    card: {
      name: 'Name',
      role: 'Work',
      roleValue: 'Software developer',
      langs: 'Builds with',
      published: 'Published',
      publishedValue: '{published} tools, {dev} in development',
      since: 'Since 2009',
    },
    client: {
      h2: 'What clients hire me for',
      items: [
        '<b>APIs and background workers</b> in Node.js and NestJS that hold up under real traffic.',
        '<b>Go services</b> where concurrency, latency, and footprint matter.',
        '<b>AI systems</b> with tool use, structured outputs, and retrieval, built to be observed and evaluated.',
      ],
    },
    how: {
      h2: 'How I work',
      items: [
        '<b>Local first.</b> Your data stays on your device unless you choose otherwise.',
        '<b>Boring tech, sharp execution.</b> Proven tools, with novelty spent where it matters.',
        '<b>AI is a system, not a prompt.</b> Retrieval, evals, guardrails, and a deterministic fallback.',
      ],
    },
    names: {
      h2: 'Spanish names that say what they do',
      lead: 'One Spanish word each, for the job the tool does.',
    },
  },
  close: {
    h2: { before: "I'm happiest when someone ", mark: 'uses what I built.', after: '' },
    x: 'Write to me on X',
    linkedin: 'Connect on LinkedIn',
    github: 'Follow on GitHub',
  },
  notFound: {
    h1: { before: 'This page is ', mark: 'not here.', after: '' },
    lead: 'The link may be old. Everything I have built is one click away.',
    cta: "See what I've built",
  },
};

export type Dictionary = typeof en;
