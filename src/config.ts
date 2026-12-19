// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS: edit this file first.
//  Name, tagline, nav links and social links all live here.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  title: 'Mangesh Joshi',
  author: 'Mangesh Joshi',
  description:
    'Notes on OMSCS courses, books I read, and building payment systems.',
  // Shown on the home page under your name. Plain text or simple HTML.
  intro: `Hi, I'm Mangesh. I write about what I'm learning in Georgia Tech's
    <a href="/omscs">OMSCS</a> program, the <a href="/books">books</a> I read, and
    what I've learned building <a href="/tags/payments">payment systems</a>.`,
  locale: 'en-US',
};

// Top navigation. Order matters.
export const NAV = [
  { label: 'Writing', href: '/writing' },
  { label: 'OMSCS', href: '/omscs' },
  { label: 'Books', href: '/books' },
  { label: 'Tags', href: '/tags' },
  { label: 'About', href: '/about' },
];

// Footer links. Delete any you don't want and add your own.
export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/mangeshjoshi819' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
  { label: 'RSS', href: '/rss.xml' },
];

// Section names and blurbs, used for list pages and post labels.
export const SECTIONS = {
  writing: {
    title: 'Writing',
    blurb: 'Essays and notes on payments, engineering, and whatever else I\'m thinking about.',
  },
  omscs: {
    title: 'OMSCS',
    blurb: 'Course reviews and notes from Georgia Tech\'s Online Master of Science in Computer Science.',
  },
  books: {
    title: 'Books',
    blurb: 'Books I\'ve read, with notes, takeaways, and ratings.',
  },
} as const;

export type SectionKey = keyof typeof SECTIONS;
