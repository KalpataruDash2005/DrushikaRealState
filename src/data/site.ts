export interface ProjectItem {
  number: string;
  tag: string;
  name: string;
  location: string;
  rera?: string;
  href: string;
  ctaLabel: string;
  videoSrc: string;
  posterSrc: string;
  videoLabel: string;
  rowClass: string;
  fallbackNote?: string;
}

export interface ArticleItem {
  category: string;
  date: string;
  title: string;
  excerpt: string;
  author?: string;
  href: string;
  clipSrc: string;
  posterSrc: string;
  clipLabel: string;
}

export const VIDEOS = {
  premium:
    '/assets/videos/Drushika%20Premium%20Walkthrough%20_%20Smartly%20Planned%20Residential%20Project%20by%20Drushika%20Real%20Estate.mp4',
  imperial:
    '/assets/videos/Drushika%20Imperial%20Walkthrough_%20Discover%20Luxurious%20Living%20in%20the%20Heart%20of%20Indore1.mp4',
  heera:
    '/assets/videos/The%20Heera%20Residency%20Walkthrough%20Premium%20Plotted%20Living%20at%20Super%20Corridor%20Indore%20Drushika%20Group.mp4',
  vrindavan:
    '/assets/videos/Drushika%20Vrindavan%20Walkthrough%20_%20Where%20Devotion%20Meets%20Lifestyle%20_%20Premium%20Plots%20in%20Indore.mp4',
  ayodhyapuram: '/assets/videos/Ayodhyapuram%20Walkthrough.mp4',
} as const;

export const POSTERS = {
  heroPremium: '/assets/posters/hero-premium.webp',
  playground: '/assets/posters/playground.webp',
  imperial: '/assets/posters/imperial.webp',
  heera: '/assets/posters/heera.webp',
  vrindavan: '/assets/posters/vrindavan.webp',
  ayodhyapuram: '/assets/posters/ayodhyapuram.webp',
  articleSuperCorridor: '/assets/posters/article-super-corridor.webp',
  articleFirstPlot: '/assets/posters/article-first-plot.webp',
  articleMistakes: '/assets/posters/article-mistakes.webp',
} as const;

export const NAV_PROJECTS = [
  { name: 'Drushika Imperial', href: 'https://www.drushikarealestate.com/drushika-imperial/' },
  {
    name: 'Drushika Paradise Grande',
    href: 'https://www.drushikarealestate.com/drushika-paradise-grande/',
  },
  { name: 'The Heera Residency', href: 'https://www.drushikarealestate.com/the-heera-residency/' },
  { name: 'Drushika Premium', href: 'https://www.drushikarealestate.com/drushika-premium/' },
  { name: 'Drushika Vrindavan', href: 'https://www.drushikarealestate.com/drushika-vrindavan/' },
  {
    name: 'Drushika Ayodhyapuram',
    href: 'https://www.drushikarealestate.com/drushika-ayodhyapuram/',
  },
] as const;

export const COMING_SOON_PROJECTS = [
  { name: 'Drushika Swarnabhoomi', href: 'https://www.drushikarealestate.com/coming-soon-2/' },
  { name: 'Drushika Utsavbhoomi', href: 'https://www.drushikarealestate.com/coming-soon-2/' },
  { name: 'Prem Vihar By Drushika', href: 'https://www.drushikarealestate.com/coming-soon-2/' },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    tag: 'FLAGSHIP PROJECT',
    name: 'Drushika Imperial',
    location: 'Super Corridor, Puwarda Junarda, Madhya Pradesh',
    rera: 'P-OTH-24-4784',
    href: 'https://www.drushikarealestate.com/drushika-imperial/',
    ctaLabel: 'View Drushika Imperial ↗',
    videoSrc: VIDEOS.imperial,
    posterSrc: POSTERS.imperial,
    videoLabel: 'Drushika Imperial 4K walkthrough',
    rowClass: 'pj-i pj1',
  },
  {
    number: '02',
    tag: 'PLOTTED PROJECT',
    name: 'Drushika Paradise Grande',
    location: 'Super Corridor, Puwarda Junarda, Indore, Madhya Pradesh 453112',
    rera: 'P-OTH-25-5339',
    href: 'https://www.drushikarealestate.com/drushika-paradise-grande/',
    ctaLabel: 'View Paradise Grande ↗',
    videoSrc: `${VIDEOS.premium}#t=25`,
    posterSrc: POSTERS.articleSuperCorridor,
    videoLabel: 'Super Corridor township overview while Paradise Grande walkthrough is prepared',
    rowClass: 'pj-i pj2',
    fallbackNote: 'Super Corridor township preview · Dedicated Paradise Grande video coming soon',
  },
  {
    number: '03',
    tag: 'PLOTTED PROJECT',
    name: 'The Heera Residency',
    location: 'Super Corridor, Puwarda Junarda, Madhya Pradesh 453112',
    rera: 'P-IND-25-5526',
    href: 'https://www.drushikarealestate.com/the-heera-residency/',
    ctaLabel: 'View The Heera Residency ↗',
    videoSrc: VIDEOS.heera,
    posterSrc: POSTERS.heera,
    videoLabel: 'The Heera Residency Full HD walkthrough',
    rowClass: 'pj-i pj3',
  },
  {
    number: '04',
    tag: 'PLOTTED PROJECT',
    name: 'Drushika Premium',
    location: 'Super Corridor, Puwarda Junarda, Madhya Pradesh 453112',
    rera: 'P-IND-25-6060',
    href: 'https://www.drushikarealestate.com/drushika-premium/',
    ctaLabel: 'View Drushika Premium ↗',
    videoSrc: VIDEOS.premium,
    posterSrc: POSTERS.heroPremium,
    videoLabel: 'Drushika Premium 4K walkthrough',
    rowClass: 'pj-i pj4',
  },
  {
    number: '05',
    tag: 'PLOTTED PROJECT',
    name: 'Drushika Vrindavan',
    location: 'Super Corridor, near TCS Square, Indore, Madhya Pradesh 453112',
    rera: 'P-IND-25-6026',
    href: 'https://www.drushikarealestate.com/drushika-vrindavan/',
    ctaLabel: 'View Drushika Vrindavan ↗',
    videoSrc: VIDEOS.vrindavan,
    posterSrc: POSTERS.vrindavan,
    videoLabel: 'Drushika Vrindavan 4K walkthrough',
    rowClass: 'pj-i pj5',
  },
  {
    number: '06',
    tag: 'PLOTTED PROJECT',
    name: 'Drushika Ayodhyapuram',
    location: 'Sanwer Road, Mundla Husain, Madhya Pradesh 453771',
    href: 'https://www.drushikarealestate.com/drushika-ayodhyapuram/',
    ctaLabel: 'View Drushika Ayodhyapuram ↗',
    videoSrc: VIDEOS.ayodhyapuram,
    posterSrc: POSTERS.ayodhyapuram,
    videoLabel: 'Drushika Ayodhyapuram 4K walkthrough',
    rowClass: 'pj-i pj6',
  },
];

export const RERA_RECORDS = [
  { project: 'Drushika Imperial', number: 'P-OTH-24-4784' },
  { project: 'Drushika Paradise Grande', number: 'P-OTH-25-5339' },
  { project: 'The Heera Residency', number: 'P-IND-25-5526' },
  { project: 'Drushika Premium', number: 'P-IND-25-6060' },
  { project: 'Drushika Vrindavan', number: 'P-IND-25-6026' },
] as const;

export const USPS = [
  {
    roman: 'i.',
    title: 'Concept-Driven Developments',
    description:
      'Each project is thoughtfully designed around a unique theme, blending modern aesthetics with functional planning to create communities that inspire elevated living.',
  },
  {
    roman: 'ii.',
    title: 'Strategic Location Selection',
    description:
      'Our projects are developed in carefully chosen locations that offer strong connectivity, growth potential, and long-term appreciation.',
  },
  {
    roman: 'iii.',
    title: 'Superior Construction Quality',
    description:
      'Built using high-grade materials and stringent quality standards, our developments are crafted for durability, safety, and long-term value.',
  },
  {
    roman: 'iv.',
    title: 'Customer-First Commitment',
    description:
      'Every decision is guided by transparency, trust, and client satisfaction, ensuring a smooth and confident property ownership experience.',
  },
  {
    roman: 'v.',
    title: 'On-Time Project Delivery',
    description:
      'With structured planning and disciplined execution, we ensure timely completion and handover without compromising on quality or attention to detail.',
  },
  {
    roman: 'vi.',
    title: 'End-to-End Professional Support',
    description:
      'From consultation to possession and beyond, our dedicated team provides seamless assistance at every stage of your real estate journey.',
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      '“Drushika Real Estate ke saath mera home buying experience bahut smooth raha. Transparency, timely possession aur premium construction quality ne mujhe complete satisfaction diya.”',
    name: 'Rohit Mehta',
    role: 'Happy Customer',
  },
  {
    quote:
      '“As a channel partner, Drushika Real Estate ke projects sell karna easy hota hai. Clear documentation, professional team support aur strong brand value clients ko trust build karne mein help karti hai.”',
    name: 'Arjun Verma',
    role: 'Channel Partner / Broker',
  },
  {
    quote:
      '“Drushika Real Estate long-term investment ke liye ek trusted naam hai. Location selection aur development planning future appreciation ko dhyan mein rakh kar ki jati hai.”',
    name: 'Amit Jain',
    role: 'Real Estate Investor',
  },
] as const;

export const BLOG_CATEGORIES = [
  'Plot Buying Guide',
  'Super Corridor Guide',
  'Investment and NRI',
  'Vastu and Design',
  'Real Estate',
  'Events',
] as const;

export const FEATURED_ARTICLE: ArticleItem = {
  category: 'SUPER CORRIDOR GUIDE',
  date: 'DECEMBER 19, 2026',
  title: 'Super Corridor Indore: 25 Questions Buyers Ask, Answered (2026)',
  excerpt:
    'The most common buyer questions about Super Corridor, Indore, answered briefly with dated sources and links to detailed guides.',
  author: 'By Aditya Jha',
  href: 'https://www.drushikarealestate.com/super-corridor-guide/super-corridor-indore-questions-answered/',
  clipSrc: '/assets/clips/article-super-corridor.mp4',
  posterSrc: POSTERS.articleSuperCorridor,
  clipLabel: 'Super Corridor Indore residential plotted community overview clip',
};

export const ARTICLES: ArticleItem[] = [
  {
    category: 'PLOT BUYING GUIDE',
    date: 'DECEMBER 16, 2026',
    title: 'How to Buy Your First Plot in Indore: A 7-Step Guide for 2026',
    excerpt:
      'A seven-step guide to buying your first plot in Indore, from budget and RERA checks to site visits, agreement and registry.',
    href: 'https://www.drushikarealestate.com/plot-buying-guide/how-to-buy-your-first-plot-in-indore/',
    clipSrc: '/assets/clips/article-first-plot.mp4',
    posterSrc: POSTERS.articleFirstPlot,
    clipLabel: 'Planned plotted layout preview at The Heera Residency',
  },
  {
    category: 'PLOT BUYING GUIDE',
    date: 'DECEMBER 13, 2026',
    title: '5 Mistakes to Avoid When Buying a Plot in Indore (First-Time Buyer Guide, 2026)',
    excerpt:
      'The five costly mistakes first-time plot buyers make in Indore, and the simple check that avoids each one.',
    href: 'https://www.drushikarealestate.com/plot-buying-guide/mistakes-to-avoid-when-buying-a-plot-in-indore/',
    clipSrc: '/assets/clips/article-mistakes.mp4',
    posterSrc: POSTERS.articleMistakes,
    clipLabel: 'Township road infrastructure preview at Drushika Ayodhyapuram',
  },
];
