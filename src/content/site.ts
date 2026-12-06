// Verified copy lives here, independently of presentation and design tokens.
export const person = {
  name: 'Anurag Tyagi',
  role: 'Solution Architect & FDE',
  email: 'si.anuragtyagi@gmail.com',
  github: 'https://github.com/anuragtyagi-si',
  availability: 'Available for freelance projects',
  headline: ['Thoughtful systems.', 'Exceptional', 'web experiences.'],
  intro: 'I turn ambitious ideas into considered, working software. From the first architectural decision to the last interface detail.',
  about: 'I’m Anurag, a developer bringing structure to complex ideas and care to the interfaces people use. I build with React, Next.js, Node.js and PostgreSQL — and reach for Astro or Three.js when the experience calls for it.',
  education: 'B.Tech · Maharaja Agrasen Institute of Technology, Delhi',
  stack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Astro', 'Three.js'],
};
export const socials = [
  { label: 'GitHub', url: person.github, icon: 'Github' },
  { label: 'Fiverr', url: 'https://www.fiverr.com/anuragtyagi_si', icon: 'ExternalLink' },
  { label: 'Freelancer', url: 'https://www.freelancer.com/u/buildbold', icon: 'ExternalLink' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/anuragtyagi', icon: 'ExternalLink' },
] as const;
export const projects = [
  {
    slug: 'infloop', number: '01', name: 'infloop', category: 'Full-stack · Creator platform', status: 'Live demo',
    summary: 'One system. One loop. A home for creators and their marketing campaigns.',
    detail: 'An interactive marketing site for an influencer campaign platform, with a 3D loop, a pricing planner and a connected demo API.',
    stack: ['React', 'Three.js', 'Node.js', 'PostgreSQL'],
    url: 'https://anuragtyagi-si.github.io/infloop/', repo: 'https://github.com/anuragtyagi-si/infloop',
    api: 'https://infloop-api.onrender.com/health', image: '',
    facts: ['Interactive marketing site and pricing planner.', 'Creator sign-up, login and campaign endpoints in the demo API.', 'Frontend on GitHub Pages; demo API and PostgreSQL on Render.'],
  },
  {
    slug: 'udasina', number: '02', name: 'Udasina Foundation', category: 'Web design & development · Foundation', status: 'In progress · Launching soon',
    summary: 'A considered digital home for the Udasina Foundation.',
    detail: 'A responsive foundation website built with Astro and Tailwind. The preview is available; the public launch is still pending.',
    stack: ['Astro', 'Tailwind CSS', 'TypeScript'],
    url: 'https://anuragtyagi-si.github.io/udasina-foundation-website/', repo: 'https://github.com/anuragtyagi-si/udasina-foundation-website',
    api: '', image: '',
    facts: ['Responsive foundation website with accessible, content-led pages.', 'Built with Astro, Tailwind CSS and TypeScript.', 'Preview live. In progress; not yet launched.'],
  },
  {
    slug: 'portfolio', number: '03', name: 'Apex / Portfolio v3', category: 'Design system · Personal website', status: 'You’re here',
    summary: 'An emerald identity. A sharper digital presence.',
    detail: 'This portfolio: a static Astro site with a token-driven design system, light and dark themes, and the Apex AT identity.',
    stack: ['Astro', 'Tailwind CSS', 'Lucide'],
    url: 'https://anuragtyagi-si.github.io/portfolio/', repo: 'https://github.com/anuragtyagi-si/portfolio',
    api: '', image: '',
    facts: ['Apex AT brand in emerald, gold and Cloud.', 'Centralized design tokens and content data.', 'Static pages with light/dark themes and reduced-motion support.'],
  },
];
export const services = [
  { name: 'Landing page', scope: '1 page, responsive, contact form, basic SEO', inr: '₹8,000–15,000', usd: '$100–180', delivery: '3–5 days' },
  { name: 'Portfolio / personal site', scope: 'A personal home for your work', inr: '₹10,000–20,000', usd: '$120–250', delivery: '4–7 days' },
  { name: 'Business website', scope: '5–8 pages', inr: '₹20,000–40,000', usd: '$250–500', delivery: '2–3 weeks' },
  { name: 'Blog / CMS site', scope: 'Content-led publishing', inr: '₹18,000–35,000', usd: '$220–420', delivery: '2–3 weeks' },
  { name: 'E-commerce starter', scope: 'Shopify/WooCommerce, up to 20 products, payments wired up', inr: '₹35,000–70,000', usd: '$420–850', delivery: '3–4 weeks' },
  { name: 'Custom web app MVP', scope: 'React/Next.js + backend', inr: 'from ₹60,000', usd: 'from $700', delivery: 'Scoped per project' },
  { name: 'Bug fix / small task', scope: 'Minimum charge applies', inr: '₹1,500–5,000', usd: '$20–60', delivery: '1–3 days' },
  { name: 'Monthly care plan', scope: 'Updates, backups, small tweaks', inr: '₹5,000–10,000/mo', usd: '$60–120/mo', delivery: 'Ongoing' },
];
export const research = {
  title: 'Machine learning meets vocal data.',
  publisher: 'Springer · 2024',
  summary: 'Published research on Parkinson’s vocal data, including an XGBoost model with 90% accuracy in the paper’s experimental setting — not a clinical diagnostic claim.',
  doi: 'https://doi.org/10.1007/978-981-97-6349-8_8',
};
