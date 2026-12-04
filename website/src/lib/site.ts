import { CONTACT_EMAIL, SITE_URL } from '../../site.config.mjs';

/** Site-wide constants: the address, the name and where to reach the author. */
export const SITE = {
  url: SITE_URL,
  email: CONTACT_EMAIL,
  name: 'Johnny IV Young',
  jobTitle: 'Software developer',
  githubSince: 2009,
  stack: ['TypeScript', 'Go', 'Swift'],
  social: {
    github: 'https://github.com/johnny4young',
    x: 'https://x.com/johnny4young',
    linkedin: 'https://www.linkedin.com/in/johnny-iv-young-ospino/',
  },
  homebrewTap: 'https://github.com/johnny4young/homebrew-tap',
} as const;

export const NAV = [
  { href: '/projects', key: 'projects' },
  { href: '/about', key: 'about' },
] as const;

/** What the Homebrew block prints, in the order someone would type it. */
export const BREW_COMMANDS = [
  'brew tap johnny4young/tap',
  'brew install --cask gancho portavoz vitrine lingua',
  'brew install gos lingua-cli',
] as const;
