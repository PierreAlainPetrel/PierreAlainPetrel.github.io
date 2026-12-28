import type { Locale } from './index';

export interface Work {
  equinoxe: {
    heading: string;
    place: string;
    dates: string;
    url: string;
    intro: string;
    results: { value: string; label: string }[];
    areas: { word: string; fact: string; title: string; text: string; points: string[]; stack: string[] }[];
  };
  training: {
    heading: string;
    intro: string;
    items: { name: string; org: string; status: string; text: string }[];
  };
}

const en: Work = {
  equinoxe: {
    heading: 'What I do at Équinoxe',
    place: 'Les Soins de vie Équinoxe, home care in Montréal',
    dates: 'Since September 2026',
    url: 'https://equinoxelifecare.com',
    intro:
      'I look after the bilingual website, search visibility and internal tools of a home care company. The work runs from redesign to AI automation, in line with Quebec’s Law 25 on personal data.',
    results: [
      { value: '+18 pts', label: 'local SEO score' },
      { value: '60 → 80', label: 'mobile performance score' },
      { value: '2.5×', label: 'faster main content display (LCP)' },
    ],
    areas: [
      {
        word: 'SEO',
        fact: '+18 points in local search',
        title: 'SEO',
        text: 'Making each service easy to find in French and English.',
        points: [
          'Heading structure, redirects and internal links reviewed across service pages and the blog.',
          'schema.org structured data on the business and its services.',
          'Richer service pages with frequently asked questions, plus local listings on Google and Apple.',
        ],
        stack: ['Technical SEO', 'schema.org', 'Search Console', 'Google Business Profile'],
      },
      {
        word: 'Design',
        fact: 'The bilingual site, redone',
        title: 'Redesign and graphic work',
        text: 'A clearer site and a consistent brand, on the web and on social media.',
        points: [
          'Rebuild of the bilingual WordPress site, including navigation and service pages.',
          'Art direction and branded templates for social media posts.',
        ],
        stack: ['WordPress', 'Figma', 'Art direction'],
      },
      {
        word: 'Speed',
        fact: 'Mobile score from 60 to 80',
        title: 'Refactoring and performance',
        text: 'Lighter pages, first of all on phones.',
        points: [
          'Images converted to WebP, about 90% lighter.',
          'Videos, scripts and styles loaded only when they are needed.',
        ],
        stack: ['Core Web Vitals', 'WebP', 'PHP', 'JavaScript'],
      },
      {
        word: 'Apps',
        fact: 'Client portal with online payment',
        title: 'Business apps',
        text: 'Tools for clients and for the team.',
        points: [
          'Client portal with online payment and AlayaCare integration.',
          'Tool that manages Google and Apple listings for several companies.',
        ],
        stack: ['SvelteKit', 'TypeScript', 'AlayaCare'],
      },
      {
        word: 'AI',
        fact: 'Claude drafts, a person approves',
        title: 'Automation and LLMs',
        text: 'AI prepares the work, a person makes the decision.',
        points: [
          'YouTube, Reddit and Facebook monitoring, with replies drafted by Claude and approved by a person. Used by 2 companies.',
          'Visit reports and call transcription automated with n8n and the Claude API.',
        ],
        stack: ['Claude API', 'n8n', 'LLM', 'Law 25'],
      },
    ],
  },
  training: {
    heading: 'Certifications and education',
    intro: 'I am currently training on building with Claude. Both courses end in February 2027.',
    items: [
      { name: 'Anthropic Developer Toolkit', org: 'Anthropic, on Coursera', status: 'IN PROGRESS', text: 'Building applications with the Claude API.' },
      { name: 'MCP Course', org: 'Hugging Face', status: 'IN PROGRESS', text: 'Connecting AI models to tools and data with the Model Context Protocol, created by Anthropic.' },
    ],
  },
};

const fr: Work = {
  equinoxe: {
    heading: 'Ce que je fais chez Équinoxe',
    place: 'Les Soins de vie Équinoxe, soins à domicile à Montréal',
    dates: 'Depuis septembre 2026',
    url: 'https://equinoxelifecare.com',
    intro:
      'Je m’occupe du site bilingue, du référencement et des outils internes d’une entreprise de soins à domicile. Le travail va de la refonte graphique à l’automatisation par IA, dans le respect de la Loi 25 sur les données personnelles.',
    results: [
      { value: '+18 pts', label: 'de score SEO local' },
      { value: '60 → 80', label: 'de score de performance mobile' },
      { value: '2,5×', label: 'plus rapide à afficher le contenu principal (LCP)' },
    ],
    areas: [
      {
        word: 'SEO',
        fact: '+18 points en recherche locale',
        title: 'SEO',
        text: 'Rendre chaque service facile à trouver, en français et en anglais.',
        points: [
          'Titres, redirections et liens internes revus sur les pages de services et le blogue.',
          'Données structurées schema.org sur l’entreprise et ses services.',
          'Pages de services enrichies avec des questions fréquentes, et fiches locales Google et Apple.',
        ],
        stack: ['SEO technique', 'schema.org', 'Search Console', 'Google Business Profile'],
      },
      {
        word: 'Design',
        fact: 'Le site bilingue, refait à neuf',
        title: 'Refonte graphique',
        text: 'Un site plus clair et une marque cohérente, sur le web comme sur les réseaux.',
        points: [
          'Refonte du site WordPress bilingue, navigation et pages de services comprises.',
          'Direction artistique et gabarits de marque pour les publications sur les réseaux sociaux.',
        ],
        stack: ['WordPress', 'Figma', 'Direction artistique'],
      },
      {
        word: 'Vitesse',
        fact: 'Score mobile de 60 à 80',
        title: 'Refactoring et performance',
        text: 'Des pages plus légères, d’abord sur téléphone.',
        points: [
          'Images converties en WebP, environ 90 % plus légères.',
          'Vidéos, scripts et styles chargés seulement quand ils servent.',
        ],
        stack: ['Core Web Vitals', 'WebP', 'PHP', 'JavaScript'],
      },
      {
        word: 'Applis',
        fact: 'Portail client avec paiement en ligne',
        title: 'Applications métier',
        text: 'Des outils pour les clients et pour l’équipe.',
        points: [
          'Portail client avec paiement en ligne et intégration AlayaCare.',
          'Outil de gestion des fiches Google et Apple pour plusieurs entreprises.',
        ],
        stack: ['SvelteKit', 'TypeScript', 'AlayaCare'],
      },
      {
        word: 'IA',
        fact: 'Claude rédige, une personne valide',
        title: 'Automatisations et LLM',
        text: 'L’IA prépare le travail, une personne décide.',
        points: [
          'Veille YouTube, Reddit et Facebook, avec des réponses rédigées par Claude et validées par une personne. Utilisée par 2 entreprises.',
          'Rapports de visites et transcription d’appels automatisés avec n8n et l’API Claude.',
        ],
        stack: ['API Claude', 'n8n', 'LLM', 'Loi 25'],
      },
    ],
  },
  training: {
    heading: 'Certifications et formation',
    intro: 'Je me forme en ce moment au développement avec Claude. Les deux cours se terminent en février 2027.',
    items: [
      { name: 'Anthropic Developer Toolkit', org: 'Anthropic, sur Coursera', status: 'EN COURS', text: 'Construire des applications avec l’API Claude.' },
      { name: 'Cours MCP', org: 'Hugging Face', status: 'EN COURS', text: 'Relier les modèles d’IA à des outils et à des données avec le Model Context Protocol, créé par Anthropic.' },
    ],
  },
};

export function getWork(lang: Locale): Work {
  return lang === 'fr' ? fr : en;
}
