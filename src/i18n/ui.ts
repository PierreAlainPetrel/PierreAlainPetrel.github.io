import type { Locale } from './index';

const en = {
  role: 'Full-stack developer in Montréal',
  chooser: {
    title: 'Choose your version',
    question: 'How would you like to visit?',
    classic: 'Classic',
    classicText: 'Clear and direct: projects, experience and resume.',
    classicAction: 'Open the classic version',
    geek: 'geek',
    geekText: 'An old terminal, a working shell and a few surprises.',
    geekAction: 'Open the geek version',
    note: 'Same projects in both. You can switch at any time.',
  },
  toGeek: 'Geek version',
  toClassic: 'Classic version',
  chooserLink: 'Choose a version',
  downloadCv: 'Download my resume',
  skip: 'Skip to content',
  nav: { projects: 'Projects', equinoxe: 'Équinoxe', experience: 'Experience', training: 'Training', contact: 'Contact' },
  facts: { now: 'Now', nowText: 'Full-stack developer at Les Soins de vie Équinoxe', open: 'Open to', openText: 'Full-stack roles', learning: 'Training', learningText: 'Anthropic Developer Toolkit and MCP course', languages: 'Languages' },
  projectsHeading: 'Projects',
  projectsIntro: 'Products I designed and built myself. Each one has a page that explains the problem, the choices and the technology.',
  readMore: 'Read about',
  status: { live: 'Online', dev: 'In development', shipped: 'On the Mac App Store' },
  clientHeading: 'Client work',
  contactText: 'Looking for a full-stack developer who can take a product from idea to production? Write to me, or find me on LinkedIn.',
  back: 'All projects',
  next: 'Next project',
};

const fr: typeof en = {
  role: 'Développeur full stack à Montréal',
  chooser: {
    title: 'Choisis ta version',
    question: 'Comment veux-tu visiter ?',
    classic: 'Classique',
    classicText: 'Claire et directe : projets, expérience et CV.',
    classicAction: 'Ouvrir la version classique',
    geek: 'geek',
    geekText: 'Un vieux terminal, un vrai shell et quelques surprises.',
    geekAction: 'Ouvrir la version geek',
    note: 'Les mêmes projets dans les deux. Tu peux changer à tout moment.',
  },
  toGeek: 'Version geek',
  toClassic: 'Version classique',
  chooserLink: 'Choisir une version',
  downloadCv: 'Télécharger mon CV',
  skip: 'Aller au contenu',
  nav: { projects: 'Projets', equinoxe: 'Équinoxe', experience: 'Expérience', training: 'Formation', contact: 'Contact' },
  facts: { now: 'En ce moment', nowText: 'Développeur full stack chez Les Soins de vie Équinoxe', open: 'Ouvert à', openText: 'Des postes full stack', learning: 'En formation', learningText: 'Anthropic Developer Toolkit et cours MCP', languages: 'Langues' },
  projectsHeading: 'Projets',
  projectsIntro: 'Des produits que j’ai conçus et construits moi-même. Chacun a sa page, qui explique le problème, les choix et la technique.',
  readMore: 'Découvrir',
  status: { live: 'En ligne', dev: 'En développement', shipped: 'Sur le Mac App Store' },
  clientHeading: 'Projets clients',
  contactText: 'Tu cherches une personne full stack qui sait mener un produit de l’idée à la production ? Écris-moi, ou retrouve-moi sur LinkedIn.',
  back: 'Tous les projets',
  next: 'Projet suivant',
};

export type Ui = typeof en;
export function getUi(lang: Locale): Ui {
  return lang === 'fr' ? fr : en;
}
