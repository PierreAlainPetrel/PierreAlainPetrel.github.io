import type { Locale } from './index';

export interface CvJob {
  role: string;
  place: string;
  dates: string;
  points: string[];
}

export interface Cv {
  title: string;
  headline: string;
  location: string;
  languages: string;
  profileHeading: string;
  profile: string;
  skillsHeading: string;
  skills: { label: string; items: string }[];
  experienceHeading: string;
  jobs: CvJob[];
  projectsHeading: string;
  projects: { name: string; text: string; href?: string }[];
  educationHeading: string;
  education: string[];
  download: string;
  readOnline: string;
  pdf: string;
}

const en: Cv = {
  title: 'Resume',
  headline: 'Full Stack Developer, PHP / Laravel · Automation and AI integration',
  location: 'Montréal, QC',
  languages: 'French (native), English (professional)',
  profileHeading: 'Summary',
  profile:
    'Full stack developer with 6 years of PHP, including 3+ years of Laravel in production. Since 2026 in Montréal, building internal tools with LLMs and n8n, SEO, and Law 25 compliance. Before development, 10 years in sales and customer relations (2009 – 2019).',
  skillsHeading: 'Skills',
  skills: [
    { label: 'Back end', items: 'PHP 8.3, Laravel 11 and 12 (Queues, Horizon, Livewire, Filament, Inertia), Symfony, Node.js, REST and SOAP APIs, PHPUnit' },
    { label: 'Front end and mobile', items: 'TypeScript, React, React Native (Expo), SvelteKit, WordPress, Electron, Tailwind, Figma' },
    { label: 'AI and automation', items: 'Claude API, agents and business prompts, AI voice (Cartesia), n8n, MCP' },
    { label: 'Data and infrastructure', items: 'MySQL, PostgreSQL, SQLite, Supabase, Redis, Docker, Stripe, RevenueCat, Cloudflare' },
    { label: 'SEO and compliance', items: 'Technical SEO, Search Console, Google Business Profile, Quebec Law 25, GDPR' },
  ],
  experienceHeading: 'Experience',
  jobs: [
    {
      role: 'Full Stack Developer (professional internship, OFQJ program)',
      place: 'Les Soins de vie Équinoxe, Montréal',
      dates: 'Sept. 2026 – present',
      points: [
        'Rebuilt the bilingual WordPress site and own SEO: local SEO +18 points, mobile score from 60 to 80, LCP 2.5x faster.',
        'Built YouTube, Reddit and Facebook monitoring with replies drafted by the Claude API and approved by a person, used by 2 companies.',
        'Built SvelteKit apps: client portal with online payment and AlayaCare integration, multi-company Google and Apple listings tool.',
        'Automated workflows with n8n and the Claude API (visit reports, call transcription) in line with Quebec Law 25.',
      ],
    },
    {
      role: 'Back-End Laravel Developer',
      place: 'HumanToComputer, Rouen (France)',
      dates: 'Nov. 2022 – Feb. 2026',
      points: [
        'Built e-commerce sites in Laravel 11 and PHP 8.3, with 10+ REST APIs to ERPs and partners.',
        'Delivered LLM product-data translation and a back office for quotes, invoicing and multi-country accounting exports.',
        'Ran Redis and Horizon queues with automatic retries: no job lost in production.',
      ],
    },
    {
      role: 'Founder and Freelance Developer',
      place: 'BoothForge and client work',
      dates: 'Mar. 2022 – present',
      points: [
        'BoothForge: SaaS for photo booth operators built with Laravel 12, Filament, Inertia and React, with 3 user roles, a template editor and an AI studio (Claude API).',
      ],
    },
    {
      role: 'Developer, work-study',
      place: 'Attineos, Emotion’s Agency, Rufux, Rouen',
      dates: '2020 – 2022',
      points: ['Symfony, Node.js and TypeScript, React Native.'],
    },
  ],
  projectsHeading: 'Personal projects',
  projects: [
    { name: 'EquiRange', text: 'poker equity calculator for macOS (Electron, React, TypeScript), on the Mac App Store.', href: 'https://apps.apple.com/us/app/equirange/id6806819121' },
    { name: 'Heroia', text: 'mobile app with AI-generated stories read by a synthetic voice (Expo, Supabase, Claude API, Cartesia).', href: 'https://heroia.app' },
    { name: 'BirdHelp', text: 'app to report animals in distress and its location API (Flutter, Supabase, PostGIS), in development.', href: 'https://github.com/PierreAlainPetrel/birdhelp' },
    { name: 'PokerPulse', text: 'poker tournament tracker for macOS (Electron, React, SQLite), in development.' },
    { name: 'VaultKeeeper', text: 'net worth tracker (Electron, PostgreSQL).', href: 'https://vaultkeeeper.com' },
    { name: 'MonSyndicFacile', text: 'micro-SaaS (PHP, Stripe).', href: 'https://monsyndicfacile.fr' },
  ],
  educationHeading: 'Education',
  education: [
    'CESI, software development (2-year degree), 2020 – 2022',
    'AFPA, web developer, 2019 – 2020',
    'In progress: Anthropic Developer Toolkit (Coursera), MCP course (Hugging Face), ending Feb. 2027',
  ],
  download: 'Download PDF',
  readOnline: 'Read the resume',
  pdf: '/cv/pierre-alain-petrel-resume-en.pdf',
};

const fr: Cv = {
  title: 'CV',
  headline: 'Développeur full stack PHP / Laravel · Automatisation et intégration IA',
  location: 'Montréal, QC',
  languages: 'Français et anglais professionnel',
  profileHeading: 'Profil',
  profile:
    'Développeur full stack, 6 ans en PHP dont plus de 3 ans en Laravel en production. À Montréal depuis 2026 : outils internes avec LLM et n8n, SEO, conformité Loi 25. Avant le développement, 10 ans de vente et de relation client (2009 – 2019).',
  skillsHeading: 'Compétences',
  skills: [
    { label: 'Back-end', items: 'PHP 8.3, Laravel 11 et 12 (Queues, Horizon, Livewire, Filament, Inertia), Symfony, Node.js, API REST et SOAP, PHPUnit' },
    { label: 'Front-end et mobile', items: 'TypeScript, React, React Native (Expo), SvelteKit, WordPress, Electron, Tailwind, Figma' },
    { label: 'IA et automatisation', items: 'API Claude, agents et prompts métier, voix IA (Cartesia), n8n, MCP' },
    { label: 'Données et infra', items: 'MySQL, PostgreSQL, SQLite, Supabase, Redis, Docker, Stripe, RevenueCat, Cloudflare' },
    { label: 'SEO et conformité', items: 'SEO technique, Search Console, Google Business Profile, Loi 25, RGPD' },
  ],
  experienceHeading: 'Expérience professionnelle',
  jobs: [
    {
      role: 'Développeur full stack (stage professionnel OFQJ)',
      place: 'Les Soins de vie Équinoxe, Montréal',
      dates: 'sept. 2026 – aujourd’hui',
      points: [
        'Refonte du site WordPress bilingue et SEO : SEO local +18 points, score mobile de 60 à 80, LCP divisé par 2,5.',
        'Veille YouTube, Reddit et Facebook avec réponses rédigées par l’API Claude et validées par une personne, utilisée par 2 entreprises.',
        'Applications SvelteKit : portail client avec paiement en ligne et intégration AlayaCare, outil multi-entreprises de fiches Google et Apple.',
        'Automatisations n8n et API Claude (rapports de visites, transcription d’appels) conformes à la Loi 25.',
      ],
    },
    {
      role: 'Développeur back-end Laravel',
      place: 'HumanToComputer, Rouen (France)',
      dates: 'nov. 2022 – févr. 2026',
      points: [
        'Sites e-commerce en Laravel 11 et PHP 8.3, plus de 10 API REST vers des ERP et des partenaires.',
        'Traduction de fiches produits par LLM, back-office de devis, facturation et export comptable multi-pays.',
        'Files Redis et Horizon avec reprises automatiques : aucun job perdu en production.',
      ],
    },
    {
      role: 'Fondateur et développeur autonome',
      place: 'BoothForge et mandats clients',
      dates: 'mars 2022 – aujourd’hui',
      points: [
        'BoothForge : SaaS pour opérateurs de photobooth en Laravel 12, Filament, Inertia et React, avec 3 rôles, un éditeur de gabarits et un studio IA (API Claude).',
      ],
    },
    {
      role: 'Développeur en alternance',
      place: 'Attineos, Emotion’s Agency, Rufux, Rouen',
      dates: '2020 – 2022',
      points: ['Symfony, Node.js et TypeScript, React Native.'],
    },
  ],
  projectsHeading: 'Projets personnels',
  projects: [
    { name: 'EquiRange', text: 'calculateur d’équité poker pour macOS (Electron, React, TypeScript), sur le Mac App Store.', href: 'https://apps.apple.com/us/app/equirange/id6806819121' },
    { name: 'Heroia', text: 'application mobile d’histoires générées par IA et lues par voix de synthèse (Expo, Supabase, API Claude, Cartesia).', href: 'https://heroia.app' },
    { name: 'BirdHelp', text: 'application de signalement d’animaux en détresse et son API géographique (Flutter, Supabase, PostGIS), en développement.', href: 'https://github.com/PierreAlainPetrel/birdhelp' },
    { name: 'PokerPulse', text: 'tracker de tournois de poker pour macOS (Electron, React, SQLite), en développement.' },
    { name: 'VaultKeeeper', text: 'suivi de patrimoine (Electron, PostgreSQL).', href: 'https://vaultkeeeper.com' },
    { name: 'MonSyndicFacile', text: 'micro-SaaS (PHP, Stripe).', href: 'https://monsyndicfacile.fr' },
  ],
  educationHeading: 'Formation',
  education: [
    'CESI, développeur informatique (Bac+2), 2020 – 2022',
    'AFPA, développeur web, 2019 – 2020',
    'En cours : Anthropic Developer Toolkit (Coursera), cours MCP (Hugging Face), fin février 2027',
  ],
  download: 'Télécharger le PDF',
  readOnline: 'Lire le CV',
  pdf: '/cv/pierre-alain-petrel-cv-fr.pdf',
};

export function getCv(lang: Locale): Cv {
  return lang === 'fr' ? fr : en;
}
