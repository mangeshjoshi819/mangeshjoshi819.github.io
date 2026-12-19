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
  intro: `<p>Hi, I'm Mangesh Joshi. I am a Senior Product Manager at <a href="https://www.juspay.in/">Juspay</a>. 
  My have spent last 7 years in work in payments space, spending 2 years at <a href="https://www.mastercard.com/">Mastercard</a> doing payments consulting 
  and spent last 5 years at <a href="https://www.juspay.in/">Juspay</a> building payment products. I have deep experience in Card Payments, UPI, Wallets,Payment Gateways and Payment Security. 
  I have built Merchant Acquiring Products like 3DS Server , Card Processor, Payouts and Tokenization. </p>
  \n
  <p>Here I write about what I'm learning in Georgia Tech's
    <a href="/learning">OMSCS</a> program, the <a href="/books">books</a> I read, and
    what I've learned building <a href="/tags/payments">payment systems</a>.</p>`,
  locale: 'en-UK',
};

// Top navigation. Order matters.
export const NAV = [
  { label: 'Writing', href: '/writing' },
  { label: 'Learning', href: '/learning' },
  { label: 'Books', href: '/books' },
  //{ label: 'Tags', href: '/tags' },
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
  learning: {
    title: 'Learning',
    blurb: 'Course reviews and notes from Georgia Tech\'s Online Master of Science in Computer Science.',
  },
  books: {
    title: 'Books',
    blurb: 'Books I\'ve read, with notes, takeaways, and ratings.',
  },
} as const;

export type SectionKey = keyof typeof SECTIONS;
