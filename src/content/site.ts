// Verified copy lives here, independently of presentation and design tokens.
export const person = {
  name: 'Anurag Tyagi',
  role: 'Solution Architect & FDE',
  email: 'si.anuragtyagi@gmail.com',
  github: 'https://github.com/anuragtyagi-si',
  availability: 'Available for freelance projects',
  headline: ['I build', 'websites', 'that ship.'],
  headlineAlternates: ['Websites built to ship, not sit.', 'I turn ideas into live websites.', 'Fast builds. Clean code. Live sites.', 'Your next website, shipped properly.'],
  intro: 'I design and build websites and web products end to end, from the first brief to a live URL — with a clear scope, a modern stack, and care for the details.',
  aboutLead: 'I’m Anurag — an independent developer in Delhi, India, working as a Solution Architect & FDE.',
  aboutStory: [
    { label: 'WHAT I DO', text: 'My work sits where product thinking, interface design, and implementation meet. I care about clear architecture, fast pages, and shipping something real — a working URL rather than a slide.' },
    { label: 'RIGHT NOW', text: 'infloop, a live product demo for influencer campaigns, is online with its demo API. The 24-page Udasina Foundation website is live at udasinafoundation.org, with official email and a tested enquiry form.' },
    { label: 'BACKGROUND', text: 'I hold a B.Tech from Maharaja Agrasen Institute of Technology, Delhi, and co-authored a Springer 2024 paper on machine learning for Parkinson’s disease diagnosis using vocal data.' },
  ],
  glance: [
    { label: 'Role', value: 'Solution Architect & FDE' },
    { label: 'Based in', value: 'Delhi, India' },
    { label: 'Status', value: 'Available for freelance projects' },
    { label: 'Toolkit', value: 'React, Next.js, Node.js, PostgreSQL, Astro, Three.js' },
    { label: 'Education', value: 'B.Tech · Maharaja Agrasen Institute of Technology, Delhi' },
    { label: 'Research', value: 'Springer, 2024 (co-author)' },
  ],
  education: 'B.Tech · Maharaja Agrasen Institute of Technology, Delhi',
  stack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Astro', 'Three.js'],
};
export const socials = [
  { label: 'GitHub', url: person.github, icon: 'Github' },
  { label: 'Fiverr', url: 'https://www.fiverr.com/anuragtyagi_si', icon: 'ExternalLink' },
  { label: 'Freelancer', url: 'https://www.freelancer.com/u/buildbold', icon: 'ExternalLink' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/anurag-tyagi-7009302aa', icon: 'ExternalLink' },
] as const;
export const projects = [
  {
    slug: 'infloop', number: '01', name: 'infloop', category: 'Full-stack · Creator platform', status: 'Live demo',
    summary: 'One system, one loop for influencers and their marketing campaigns.',
    metaSuffix: 'A live React 19 and Three.js product demo with a working demo API, built by Anurag Tyagi.',
    detail: 'A live product demo that brings an influencer campaign’s workflow into one system, one loop.',
    stack: ['React 19', 'Vite', 'Three.js', 'Node.js', 'PostgreSQL'],
    url: 'https://anuragtyagi-si.github.io/infloop/', repo: 'https://github.com/anuragtyagi-si/infloop',
    api: 'https://infloop-api.onrender.com/health', cover: 'screen',
    screenAlt: 'infloop home page: the headline “Influence. In full loop.” beside an interactive 3D campaign circuit.',
    screenCaption: 'Captured from the live demo.',
    story: [
      { title: 'Brief', text: 'Influencer campaigns are often scattered across messages, spreadsheets, and disconnected tools. The brief: bring discovery, briefing, launch, and measurement into one product concept — one system, one loop.' },
      { title: 'Approach', text: 'A React 19 and Vite frontend with an interactive Three.js F1-track-style hero, served from GitHub Pages and connected to a Node.js demo API with PostgreSQL on Render.' },
      { title: 'Result', text: 'A live product demo. Sign-up, email verification, login, and the campaign dashboard are verified end to end against the Render demo API. It is a demo, not a claim of commercial adoption.' },
    ],
    facts: ['Interactive Three.js F1-track-style hero loop.', 'Demo API with sign-up, email verification, login and campaign dashboard.', 'Frontend on GitHub Pages; demo API and PostgreSQL on Render. Product campaign tiers are not freelance development rates.'],
  },
  {
    slug: 'udasina', number: '02', name: 'Udasina Foundation', category: 'Web design & development · Foundation', status: 'Live',
    summary: 'A 24-page research-foundation website, designed and shipped end to end: 13 research pillars, ANANTA programme page, webinars, publications and products enquiry pages, Get Involved and contact.',
    metaSuffix: 'Udasina Foundation website, live at udasinafoundation.org. Built by Anurag Tyagi.',
    detail: 'Delivered with custom domain, SSL, Cloudflare security hardening, official email (info@udasinafoundation.org) and a tested contact form that delivers enquiries straight to the foundation inbox.',
    stack: ['Astro', 'Tailwind CSS', 'TypeScript'],
    url: 'https://udasinafoundation.org/', repo: 'https://github.com/anuragtyagi-si/udasina-foundation-website',
    api: '', cover: 'screen',
    screenAlt: 'Udasina Foundation live home page: the headline “Awaken Within. Transform the World.” over a research laboratory photograph.',
    screenCaption: 'Live at udasinafoundation.org.', screenHeight: 940,
    story: [
      { title: 'Brief', text: 'Udasina Foundation needed a credible institutional website for its research pillars, forthcoming ANANTA content, publications, and products and services.' },
      { title: 'Approach', text: 'A multi-page static site built with Astro and Tailwind CSS, organised around dedicated pillar pages and a warm navy, gold, and teal design system.' },
      { title: 'Result', text: 'Live at udasinafoundation.org with custom domain, SSL, Cloudflare security hardening, official email and a tested contact form delivering enquiries to the foundation inbox.' },
    ],
    facts: ['24-page institutional website: 13 research pillars, ANANTA, webinars, publications and products enquiry pages.', 'Custom domain, SSL and Cloudflare security hardening.', 'Official email (info@udasinafoundation.org) and a tested contact form.'],
  },
  {
    slug: 'portfolio', number: '03', name: 'Apex / Portfolio v3', category: 'Design system · Personal website', status: 'You’re here',
    summary: 'A performance-focused portfolio built around a premium emerald-and-gold identity.',
    metaSuffix: 'Anurag Tyagi’s Astro and Tailwind site, statically delivered on GitHub Pages.',
    detail: 'This site: the Apex AT identity built into a fast, static developer portfolio.',
    stack: ['Astro', 'Tailwind CSS', 'Lucide'],
    url: new URL(import.meta.env.BASE_URL, import.meta.env.SITE).href, repo: 'https://github.com/anuragtyagi-si/portfolio',
    api: '', cover: 'mark',
    screenAlt: 'This portfolio’s home page: the headline “I build websites that ship.” beside the Apex AT monogram.',
    screenCaption: 'Captured from this site.',
    story: [
      { title: 'Brief', text: 'A developer portfolio should demonstrate the builder’s standards before a single project is opened.' },
      { title: 'Approach', text: 'Astro static pages on a token-driven brand system: the Apex AT identity, Cormorant Garamond and Manrope type, and an emerald, gold, and Cloud palette, with all copy kept in one data file.' },
      { title: 'Result', text: 'Every page scores 95+ for Lighthouse performance and 100 for accessibility, best practices, and SEO. Light and dark themes and reduced-motion support are built in.' },
    ],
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
  title: 'Machine Learning Algorithms to Diagnose Parkinson’s Disease Using Vocal Data',
  publisher: 'Springer · 2024',
  summary: 'Co-authored research published by Springer in 2024, exploring machine learning for Parkinson’s disease diagnosis using vocal data. XGBoost achieved 90% accuracy in the paper’s experimental setting. This is a reported research result, not a clinically deployed diagnostic product.',
  doi: 'https://doi.org/10.1007/978-981-97-6349-8_8',
};
export const process = [
  { title: 'Brief & quote.', text: 'We define the goal, pages, features, and deliverables in writing. You receive a clear scope and price before work begins.' },
  { title: 'Build in the open.', text: 'I build in focused stages and share progress as the site takes shape, so you can see the direction before the finish.' },
  { title: 'Launch & handover.', text: 'We review, refine, and launch. Final payment is due before source-code and site handover; maintenance is quoted separately.' },
];
export const microcopy = {
  primary: 'Start a project', secondary: 'View my work', resume: 'Download resume',
  services: 'Clear scope. Modern stack. No agency theatre.',
  contactHeadline: ['Your idea deserves', 'a working URL.'],
  contact: 'Tell me what you’re building, what it needs to do, and when you want it live. I’ll review the scope and reply with the next practical step.',
  footer: 'Built to ship. Designed with care.',
  resumePath: '/anurag-tyagi-resume-2026.pdf',
};
// Inner-page titles, meta descriptions (150–160 characters) and supporting copy.
export const pages = {
  work: {
    title: 'Selected work — Anurag Tyagi',
    description: 'Selected work by Anurag Tyagi: infloop, a live product demo; the Udasina Foundation website, live at udasinafoundation.org; and this portfolio. Case studies.',
    lede: 'Each one has its own case study: a live product demo, a live institutional website, and the site you’re reading.',
  },
  services: {
    title: 'Services & rates — Anurag Tyagi',
    description: 'Web development services from Anurag Tyagi with transparent fixed-project rates in INR and USD: landing pages, business websites, e-commerce and web app MVPs.',
    lede: 'A modern stack and no agency theatre. From a focused landing page to your first working product, with every rate published below.',
    process: 'Every project follows the same three stages, so you always know what happens next and what it costs.',
  },
  about: {
    title: 'About — Anurag Tyagi, Solution Architect & FDE',
    description: 'About Anurag Tyagi, a Solution Architect & FDE in Delhi, India: how he works, his toolkit, his B.Tech from MAIT Delhi and co-authored Springer 2024 research.',
    process: 'The goal, pages, features, and price are agreed in writing before any build starts. Then the work is shared as it takes shape.',
  },
  contact: {
    title: 'Contact — Start a project with Anurag Tyagi',
    description: 'Start a project with Anurag Tyagi. Email si.anuragtyagi@gmail.com or reach him on GitHub, Fiverr, Freelancer and LinkedIn, and download his resume as a PDF.',
    brief: ['What you’re building.', 'What it needs to do.', 'When you want it live.'],
    note: 'I’ll review the scope and reply with the next practical step.',
  },
};
