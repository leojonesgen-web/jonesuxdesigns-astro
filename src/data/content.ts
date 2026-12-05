/**
 * Homepage copy. Everything here comes from the approved brief and Leonard's answers.
 * Do not add facts, metrics, timelines or policies that haven't been approved.
 */
import type { IconName } from '../components/Icon.astro';
import type { ProcessIllustrationName } from '../components/ProcessIllustration.astro';

export const processSteps: {
  id: ProcessIllustrationName;
  label: string;
  title: string;
  text: string;
  focus: string[];
}[] = [
  {
    id: 'understand',
    label: 'Understand',
    title: 'Understand the problem',
    text: 'I explore the problem, identify user needs, and define clear goals before moving into design.',
    focus: [
      'The product, its users and the problem to solve',
      'Where users get stuck today',
      'What a good outcome looks like at this stage',
    ],
  },
  {
    id: 'structure',
    label: 'Structure',
    title: 'Structure the experience',
    text: 'I organize information, map user flows, and create intuitive structures that simplify complex experiences.',
    focus: [
      'Information architecture and priorities',
      'User flows, including where people make key decisions',
      'What users need to see, decide or control at each step',
    ],
  },
  {
    id: 'design',
    label: 'Design',
    title: 'Design the interface',
    text: 'I turn ideas into clear, functional interfaces with thoughtful layouts, interactions, and visual consistency.',
    focus: [
      'Clean UI with a clear visual hierarchy',
      'Interaction states such as loading, progress, errors and corrections',
      'Responsive layouts for desktop and mobile',
    ],
  },
  {
    id: 'refine',
    label: 'Refine',
    title: 'Refine with feedback',
    text: 'I review usability, gather feedback, and improve the experience through focused iterations.',
    focus: [
      'Usability review of the designed flows',
      'Feedback from your team and, where possible, real users',
      'Focused iterations on what matters most',
    ],
  },
];

/** About / Why work with me: strengths (no new claims). */
export const strengths: { title: string; line: string; icon: IconName }[] = [
  {
    title: 'Clear structure',
    line: 'Information and flows organized so people can follow along.',
    icon: 'sitemap',
  },
  {
    title: 'Visual hierarchy & clean UI',
    line: 'The most important information and actions are always obvious.',
    icon: 'eye',
  },
  {
    title: 'Responsive design',
    line: 'Interfaces that hold up on desktop and mobile.',
    icon: 'devices',
  },
];

/**
 * Ways to Start: two fixed-scope starter packages, designed in Figma only (no development).
 * Anything beyond the listed scope is custom work, scoped and quoted separately.
 */
export const starterPackage = { price: '€250', delivery: 'about 5 days', revisions: '2 rounds of revisions' };

export const waysToStart = [
  {
    id: 'landing-page-design',
    step: '01',
    tag: 'Fixed starter package',
    name: 'Landing page design',
    text: 'One landing page designed in Figma, for desktop and mobile.',
    includes: ['One page', 'Figma file', 'Desktop + mobile', '2 rounds of revisions', 'About 5 days'],
    from: 'From €250',
  },
  {
    id: 'app-screens',
    step: '02',
    tag: 'Fixed starter package',
    name: 'App screens',
    text: 'Up to 5 key app screens designed in Figma, such as onboarding, login, sign-up and one key flow.',
    includes: ['Up to 5 screens', 'Figma file', '2 rounds of revisions', 'About 5 days'],
    from: 'From €250',
  },
];

export const consultation = {
  id: 'consultation',
  name: 'Free 15-minute fit call',
  text: 'A short call to see whether a starter package fits your product. Prefer not to talk? Send your questions by message and I’ll answer async.',
};

/** FAQ copy: the €250 fixed, Figma-only starter packages; custom work is separate. */
export const faqs = [
  {
    q: 'What kind of products do you work on?',
    a: 'Early-stage consumer (B2C) products. The starter packages cover a landing page, or key app screens such as onboarding, login, sign-up and one key flow.',
  },
  {
    q: 'What do the starter packages include?',
    a: 'Landing page design: one page, designed for desktop and mobile. App screens: up to 5 screens. Both are designed in Figma, include 2 rounds of revisions and take about 5 days. You receive the Figma file.',
  },
  {
    q: 'Are the prices fixed?',
    a: 'Yes. Each starter package is €250 for the scope described. If you need more than that, for example more screens or pages, it’s custom work, scoped and quoted separately.',
  },
  {
    q: 'Do you build or code the designs?',
    a: 'No. The starter packages are design only, delivered as a Figma file that you or your developer can build from.',
  },
  {
    q: 'How do we get started?',
    a: 'With a free 15-minute fit call. If you prefer, send your questions by message instead and I’ll answer async.',
  },
  {
    q: 'Does clicking Contact on one of the packages commit me to anything?',
    a: 'No. It only starts a conversation. It doesn’t book, purchase or commit either of us to anything.',
  },
  {
    q: 'How can I contact you?',
    a: 'By WhatsApp, email or LinkedIn, whichever is most comfortable for you.',
  },
];

/** Prepared answers for the prototype assistant. Not generative; matched by topic. */
export const assistantTopics = [
  {
    id: 'what',
    question: 'What does Leonard do?',
    keywords: ['who is', 'who are you', 'what does leonard do', 'what do you do', 'services', 'service', 'offer', 'designer', 'leonard', 'consumer', 'b2c'],
    answer:
      'Leonard is a Product Designer for early-stage B2C products. He designs landing pages and app screens in Figma, offered as fixed-price starter packages.',
    link: { label: 'See the packages', href: '#packages' },
  },
  {
    id: 'packages',
    question: 'What’s included in a package?',
    keywords: ['included', 'include', 'includes', 'landing page', 'landing', 'app', 'screens', 'screen', 'onboarding', 'login', 'sign up', 'signup', 'figma', 'revisions', 'revision', 'deliver', 'delivery', 'days', 'mobile', 'desktop'],
    answer:
      'Landing page design: one page in Figma, for desktop and mobile. App screens: up to 5 screens in Figma (for example onboarding, login, sign-up and one key flow). Both include 2 rounds of revisions and take about 5 days.',
    link: { label: 'See the packages', href: '#packages' },
  },
  {
    id: 'work',
    question: 'Can I see his work?',
    keywords: ['portfolio', 'project', 'projects', 'case study', 'case studies', 'examples', 'your work', 'his work', 'tripwise', 'stepwise', 'pawcare', 'filelens'],
    answer:
      'Selected projects are TripWise and PawCare (UX case studies) and StepWise (UI/UX design), plus more app and landing-page design work.',
    link: { label: 'View selected work', href: '#work' },
  },
  {
    id: 'process',
    question: 'How does he work?',
    keywords: ['process', 'approach', 'steps', 'method', 'how do you work', 'how does he work', 'how you work', 'how he works'],
    answer:
      'A structured process: Understand the problem, Structure the experience, Design the interface, and Refine with feedback.',
    link: { label: 'See the process', href: '#process' },
  },
  {
    id: 'pricing',
    question: 'What does it cost?',
    keywords: ['price', 'prices', 'pricing', 'cost', 'costs', 'how much', 'package', 'packages', 'budget', 'rate', 'rates', '€', 'fixed', 'ways to start', 'custom'],
    answer:
      'Each starter package is a fixed €250: Landing page design or App screens. Both are design only, in Figma. Anything beyond that scope is custom work, quoted separately.',
    link: { label: 'See the packages', href: '#packages' },
  },
  {
    id: 'start',
    question: 'How do we start working together?',
    keywords: ['get started', 'start', 'begin', 'call', 'fit call', 'free', 'work together', 'working together', 'hire', 'async', 'message', 'questions'],
    answer:
      'With a free 15-minute fit call. If you prefer, send your questions by message instead and he’ll answer async.',
    link: { label: 'Contact options', href: '#contact' },
  },
];
