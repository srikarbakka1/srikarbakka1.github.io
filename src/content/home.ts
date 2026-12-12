const linkedin = {
  label: 'LinkedIn',
  href: 'https://www.linkedin.com/in/srikar-bakka-9295a0142/',
};

export const profile = {
  name: 'Srikar Bakka',
  headline: 'Product Leader building AI-powered enterprise experiences.',
  intro: 'I turn emerging AI capabilities into practical products that solve complex enterprise problems.',
  skills: ['Enterprise AI', 'Agentic Workflows', 'Product Strategy'],
  links: [linkedin],
};

export const portfolioLinks = [
  { ...linkedin, icon: 'linkedin' },
  {
    label: 'Vercel app',
    href: 'https://bull-bear-agent.vercel.app/',
    icon: 'vercel',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/srikarbakka1',
    icon: 'github',
  },
  {
    label: 'Goodreads',
    href: 'https://www.goodreads.com/book/show/10483171-the-beginning-of-infinity?ac=1&from_search=true&qid=jSFHmkIoAs&rank=1',
    icon: 'goodreads',
  },
] as const;
