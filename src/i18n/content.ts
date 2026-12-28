import type { Locale } from './index';
import { getCv } from './cv';
import { projectsEn, projectsFr } from './projects';

export type ProjectStatus = 'live' | 'dev' | 'shipped';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Screenshot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  status: ProjectStatus;
  statusLabel: string;
  tagline: string;
  problem: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  note?: string;
  schematic: { stages: { label: string; detail?: string }[]; caption: string };
  screenshot?: Screenshot;
  gallery?: Screenshot[];
}

export interface ClientSite {
  name: string;
  url: string;
  context: string;
  contributions: string[];
}

export interface JourneyStop {
  years: string;
  title: string;
  body: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: { work: string; journey: string; cv: string; contact: string };
  theme: { green: string; amber: string; paperGreen: string; paperPurple: string };
  boot: { lines: string[]; skip: string; dialogLabel: string; dialogInstructions: string };
  terminal: {
    launcherLabel: string;
    title: string;
    intro: string[];
    prompt: string;
    help: string[];
    unknown: string;
    whoami: string[];
    cv: string[];
    projectsIntro: string;
    contactLines: string[];
    matrixHint: string;
    sandwich: string;
    closeLabel: string;
    wakeLines: string[];
    wakeResponse: string[];
    wakeHint: string;
    pages: Record<string, string[]>;
  };
  hero: {
    stationName: string;
    title: string;
    lede: string;
    ctaPrimary: string;
    ctaPrimaryHref: string;
    ctaSecondary: string;
  };
  board: {
    heading: string;
    groupPersonal: string;
    groupClient: string;
    groupJob: string;
    groupTraining: string;
    statusLive: string;
    statusDev: string;
    statusShipped: string;
    viewCaseStudy: string;
    visitSite: string;
    details: string;
    demoAccount: string;
    demoNote: string;
  };
  projects: Project[];
  clientWork: {
    intro: string;
    sites: ClientSite[];
  };
  journey: {
    heading: string;
    intro: string;
    stops: JourneyStop[];
  };
  contact: {
    heading: string;
    body: string;
    email: string;
    linkedin: string;
    github: string;
  };
  footer: { rights: string };
  caseStudyBack: string;
  caseStudyProblem: string;
  caseStudyArchitecture: string;
  caseStudyEngineering: string;
  caseStudyStack: string;
}

function terminalCv(lang: Locale): string[] {
  const cv = getCv(lang);
  return [
    'PIERRE-ALAIN PÉTREL',
    cv.headline,
    cv.location + ' · ' + cv.languages,
    '',
    cv.skillsHeading.toUpperCase(),
    ...cv.skills.map((s) => `  ${s.label}: ${s.items}`),
    '',
    cv.experienceHeading.toUpperCase(),
    ...cv.jobs.flatMap((j) => [`  ${j.dates}`, `  ${j.role}, ${j.place}`, ...j.points.map((p) => `    - ${p}`), '']),
    cv.educationHeading.toUpperCase(),
    ...cv.education.map((e) => `  ${e}`),
    '',
    'PDF: ' + cv.pdf,
  ];
}

function box(title: string, body: string[]): string[] {
  const w = 44;
  const row = (t: string) => '│ ' + t.padEnd(w - 2) + ' │';
  return ['┌' + '─'.repeat(w) + '┐', row(title), '├' + '─'.repeat(w) + '┤', ...body.map(row), '└' + '─'.repeat(w) + '┘'];
}

const en: Content = {
  meta: {
    title: 'Pierre-Alain Pétrel — Full-stack developer & product builder',
    description:
      'Portfolio of Pierre-Alain Pétrel: full-stack developer in Montréal. Live demos and case studies, not a list of links.',
  },
  nav: { work: 'Work', journey: 'Journey', cv: 'Resume', contact: 'Contact' },
  theme: {
    green: 'Green phosphor, eyes open',
    amber: 'Amber phosphor, eyes open',
    paperGreen: 'Paper green, sunglasses on',
    paperPurple: 'Paper purple, sunglasses on',
  },
  boot: {
    skip: 'Skip [any key]',
    dialogLabel: 'System boot sequence',
    dialogInstructions: 'System boot sequence playing. Press any key, or activate the skip button, to continue to the site.',
    lines: [
      'PAP-OS v2.6.0 — DEVELOPER TERMINAL',
      'Montréal Systems Inc.',
      '',
      'Initializing kernel................... [OK]',
      'Mounting /dev/fullstack................ [OK]',
      'Loading modules: laravel, node, react, electron, react-native',
      'Checking production uptime — HumanToComputer clients... [ACTIVE]',
      'Linking VaultKeeeper live instance...... [ONLINE]',
      'Decompressing 10 years of commerce experience... [DONE]',
      'Mounting private repositories........... [ACCESS: CASE STUDY ONLY]',
      '',
      'Welcome, recruiter.',
      '',
      'Press any key to continue_',
    ],
  },
  terminal: {
    launcherLabel: 'Open terminal',
    title: 'guest@pap-os: ~',
    intro: [
      'PAP-OS v2.6.0 (tty1)',
      'Type "help" to list commands.',
      '',
    ],
    prompt: 'guest@pap-os:~$',
    help: [
      'Available commands:',
      '  whoami      — who runs this machine',
      '  cv          — print the plain-text resume',
      '  projects    — list the project files',
      '  browse      — surf PAP·NET (1987 edition)',
      '  ls          — list files and folders',
      '  cd <folder> — move to a folder (cd .. to go back)',
      '  cat <file>  — read a file',
      '  [Tab]       — complete a command or a file name',
      '  contact     — how to reach Pierre-Alain',
      '  matrix      — ...',
      '  clear       — clear the screen',
      '  exit        — close this terminal',
    ],
    unknown: 'command not found. Type "help".',
    whoami: [
      'guest has no privileges on this machine.',
      'operator: Pierre-Alain Pétrel — full-stack developer & product builder.',
      '10 years commerce, 6 years shipping code. Based in Montréal.',
    ],
    cv: terminalCv('en'),
    projectsIntro: 'Opening board view — scroll to WORK for full case studies.',
    contactLines: [
      'pierrealainpetrel@gmail.com',
      'linkedin.com/in/pierrealain-petrel',
      'github.com/PierreAlainPetrel',
    ],
    matrixHint: 'Wake up...',
    sandwich: 'Sudo privileges not granted. Make your own sandwich.',
    closeLabel: 'Close',
    wakeLines: ['wake up, guest...', 'the OS has you...', 'follow the white rabbit.'],
    wakeResponse: ['...still there.', 'knock, knock.', '', 'type "help" to look around.'],
    wakeHint: '(click and answer the stranger)',
    pages: {
      home: box('PAP·NET                              v0.9', [
        '',
        'W E L C O M E   T O   P A P · N E T',
        '',
        '1  browse heroia',
        '2  browse vaultkeeeper',
        '3  browse boothforge',
        '4  browse github',
        '',
        'type: browse <name>',
      ]),
      heroia: box('heroia.app', ['', 'One wish. A new story every night.', '', 'Estia the flame is awake.']),
      vaultkeeeper: box('vaultkeeeper.com', ['', 'One dashboard for everything you own.', '', 'One-click demo account.']),
      boothforge: box('boothforge.app', ['', 'The Photoshop back-and-forth, automated.', '', 'Say cheese.']),
      github: box('github.com/PierreAlainPetrel', ['', 'birdhelp — Flutter, Supabase', 'API-birdhelp — Symfony, PostGIS', '', 'Private repos: see the case studies.']),
    },
  },
  hero: {
    stationName: 'PIERRE-ALAIN PÉTREL',
    title: 'Full-stack developer & product builder.',
    lede: 'Based in Montréal. Six years of PHP, more than three of them running Laravel in production for paying clients, and my own products in React, Electron and React Native, built end to end.',
    ctaPrimary: 'Open the live demo',
    ctaPrimaryHref: 'https://app.vaultkeeeper.com',
    ctaSecondary: 'See the board',
  },
  board: {
    heading: 'Departures',
    groupPersonal: 'Personal products',
    groupClient: 'Production — client work',
    groupJob: 'On duty — Les Soins de vie Équinoxe',
    groupTraining: 'Certifications in progress',
    statusLive: 'LIVE',
    statusDev: 'IN DEV',
    statusShipped: 'SHIPPED',
    viewCaseStudy: 'View case study',
    visitSite: 'Visit site',
    details: 'Details',
    demoAccount: 'Demo account',
    demoNote: 'Read-only public demo — no signup needed.',
  },
  projects: projectsEn,
  clientWork: {
    intro:
      'Three e-commerce platforms delivered at HumanToComputer, all live. Real users, real integration constraints — the through-line is third-party systems integration, business-process automation, and permission models.',
    sites: [
      {
        name: 'atelierdesboiseux.fr',
        url: 'https://atelierdesboiseux.fr',
        context:
          'Woodworking & metalworking machinery dealer, Maromme (Normandy) — 30 years in business, authorized Kity reseller.',
        contributions: [
          'Full back-office',
          'Internal quoting tool',
          'Invoicing with professional-account-specific terms',
          'International accounting data export',
        ],
      },
      {
        name: 'poulette.fr',
        url: 'https://poulette.fr',
        context:
          'Domaine du Clos des Poulettes, winegrower in Côte de Nuits (16 ha, 7 generations), shipping to 15+ countries.',
        contributions: [
          'Logistics integration for pre-orders, PDA QR-code scanning',
          'Order-preparation and shipping-slip generation',
          'Automated client payment reminders',
        ],
      },
      {
        name: 'vpv-direct.com',
        url: 'https://vpv-direct.com',
        context:
          'B2B/B2C building materials, warehouse in Roye — 80,000+ m² sold in 2025, delivering to France and Belgium.',
        contributions: [
          'Interconnection with an external international ERP',
          'Role and permission management',
          'Internal messaging with sales tracking and per-salesperson statistics',
        ],
      },
    ],
  },
  journey: {
    heading: 'Route history',
    intro: 'Ten years in sales, then six years writing code. Not a pivot: a second skill stacked on the first.',
    stops: [
      { years: '2009 – 2019', title: 'Sales and customer relations', body: 'Ten years of listening to customers and negotiating, before the first line of production code.' },
      { years: '2019 – 2022', title: 'Training and work-study', body: 'AFPA, then CESI, with work-study at Attineos, Emotion’s Agency and Rufux: Symfony, Node.js, TypeScript and React Native.' },
      { years: '2022 – 2026', title: 'Back-end Laravel developer, HumanToComputer', body: 'E-commerce in production for paying clients: 10+ REST APIs to ERPs and partners, back offices, accounting exports, Redis queues.' },
      { years: '2022 – now', title: 'Founder, BoothForge', body: 'A SaaS for photo booth operators, plus client work on the side.' },
      { years: '2026 – now', title: 'Full-stack developer, Les Soins de vie Équinoxe, Montréal', body: 'Bilingual site rebuild, SEO, SvelteKit apps and automations with n8n and the Claude API, in line with Quebec’s Law 25.' },
    ],
  },
  contact: {
    heading: 'Contact',
    body: 'Open to full-stack roles — send a message, or find the code and the profile below.',
    email: 'pierrealainpetrel@gmail.com',
    linkedin: 'https://www.linkedin.com/in/pierrealain-petrel/',
    github: 'https://github.com/PierreAlainPetrel',
  },
  footer: { rights: 'Built and maintained by Pierre-Alain Pétrel.' },
  caseStudyBack: 'Back to the board',
  caseStudyProblem: 'The problem',
  caseStudyArchitecture: 'Architecture',
  caseStudyEngineering: 'Engineering highlights',
  caseStudyStack: 'Stack',
};

const fr: Content = {
  meta: {
    title: 'Pierre-Alain Pétrel — Développeur fullstack & créateur de produits',
    description:
      'Portfolio de Pierre-Alain Pétrel : développeur fullstack à Montréal. Démos en direct et études de cas, pas une liste de liens.',
  },
  nav: { work: 'Projets', journey: 'Parcours', cv: 'CV', contact: 'Contact' },
  theme: {
    green: 'Phosphore vert, yeux ouverts',
    amber: 'Phosphore ambre, yeux ouverts',
    paperGreen: 'Papier vert, lunettes de soleil',
    paperPurple: 'Papier violet, lunettes de soleil',
  },
  boot: {
    skip: 'Passer [touche quelconque]',
    dialogLabel: 'Séquence de démarrage système',
    dialogInstructions: 'Séquence de démarrage en cours. Appuie sur une touche, ou active le bouton passer, pour continuer vers le site.',
    lines: [
      'PAP-OS v2.6.0 — TERMINAL DÉVELOPPEUR',
      'Montréal Systems Inc.',
      '',
      'Initialisation du noyau................ [OK]',
      'Montage de /dev/fullstack............... [OK]',
      'Chargement des modules : laravel, node, react, electron, react-native',
      'Vérification uptime prod — clients HumanToComputer... [ACTIF]',
      'Connexion instance VaultKeeeper en direct... [EN LIGNE]',
      'Décompression de 10 ans d’expérience commerce... [FAIT]',
      'Montage des dépôts privés............... [ACCÈS : ÉTUDE DE CAS SEULEMENT]',
      '',
      'Bienvenue, recruteur.',
      '',
      'Appuie sur une touche pour continuer_',
    ],
  },
  terminal: {
    launcherLabel: 'Ouvrir le terminal',
    title: 'guest@pap-os: ~',
    intro: [
      'PAP-OS v2.6.0 (tty1)',
      'Tape "help" pour lister les commandes.',
      '',
    ],
    prompt: 'guest@pap-os:~$',
    help: [
      'Commandes disponibles :',
      '  whoami        — qui fait tourner cette machine',
      '  cv            — afficher le CV en texte brut',
      '  projects      — lister les fiches projet',
      '  browse        — surfer sur PAP·NET (édition 1987)',
      '  ls            — lister les fichiers et dossiers',
      '  cd <dossier>  — changer de dossier (cd .. pour revenir)',
      '  cat <fichier> — lire un fichier',
      '  [Tab]         — compléter une commande ou un nom de fichier',
      '  contact       — comment joindre Pierre-Alain',
      '  matrix        — ...',
      '  clear         — effacer l’écran',
      '  exit          — fermer ce terminal',
    ],
    unknown: 'commande inconnue. Tape "help".',
    whoami: [
      'guest n’a aucun privilège sur cette machine.',
      'opérateur : Pierre-Alain Pétrel — développeur fullstack & créateur de produits.',
      '10 ans de commerce, 6 ans à livrer du code. Basé à Montréal.',
    ],
    cv: terminalCv('fr'),
    projectsIntro: 'Ouverture de la vue tableau — descends à PROJETS pour les études de cas complètes.',
    contactLines: [
      'pierrealainpetrel@gmail.com',
      'linkedin.com/in/pierrealain-petrel',
      'github.com/PierreAlainPetrel',
    ],
    matrixHint: 'Réveille-toi...',
    sandwich: 'Privilèges sudo non accordés. Fais-le toi-même, le sandwich.',
    closeLabel: 'Fermer',
    wakeLines: ['réveille-toi, invité...', "l'OS t'a...", 'suis le lapin blanc.'],
    wakeResponse: ['...encore là.', 'toc toc.', '', 'tape "help" pour explorer.'],
    wakeHint: '(clique et réponds à l’inconnu)',
    pages: {
      home: box('PAP·NET                              v0.9', [
        '',
        'B I E N V E N U E   S U R   P A P · N E T',
        '',
        '1  browse heroia',
        '2  browse vaultkeeeper',
        '3  browse boothforge',
        '4  browse github',
        '',
        'tape : browse <nom>',
      ]),
      heroia: box('heroia.app', ['', 'Un vœu. Une nouvelle histoire par soir.', '', 'Estia la flamme est réveillée.']),
      vaultkeeeper: box('vaultkeeeper.com', ['', 'Tout ton patrimoine, un tableau de bord.', '', 'Compte démo en un clic.']),
      boothforge: box('boothforge.app', ['', 'Les allers-retours Photoshop, automatisés.', '', 'Souriez.']),
      github: box('github.com/PierreAlainPetrel', ['', 'birdhelp — Flutter, Supabase', 'API-birdhelp — Symfony, PostGIS', '', 'Dépôts privés : voir les études de cas.']),
    },
  },
  hero: {
    stationName: 'PIERRE-ALAIN PÉTREL',
    title: 'Développeur fullstack & créateur de produits.',
    lede: 'Basé à Montréal. Six ans de PHP, dont plus de trois en Laravel en production pour des clients payants, et mes propres produits en React, Electron et React Native, construits de bout en bout.',
    ctaPrimary: 'Ouvrir la démo en direct',
    ctaPrimaryHref: 'https://app.vaultkeeeper.com',
    ctaSecondary: 'Voir le tableau',
  },
  board: {
    heading: 'Départs',
    groupPersonal: 'Produits personnels',
    groupClient: 'Production — travail client',
    groupJob: 'En poste — Les Soins de vie Équinoxe',
    groupTraining: 'Certifications en cours',
    statusLive: 'EN LIGNE',
    statusDev: 'EN COURS',
    statusShipped: 'LIVRÉ',
    viewCaseStudy: "Voir l'étude de cas",
    visitSite: 'Visiter le site',
    details: 'Détails',
    demoAccount: 'Compte démo',
    demoNote: 'Démo publique en lecture seule — aucune inscription requise.',
  },
  projects: projectsFr,
  clientWork: {
    intro:
      'Trois plateformes e-commerce livrées chez HumanToComputer, toutes en ligne. De vrais utilisateurs, de vraies contraintes d’intégration — le fil conducteur : intégration de systèmes tiers, automatisation de processus métier, et modèles de permissions.',
    sites: [
      {
        name: 'atelierdesboiseux.fr',
        url: 'https://atelierdesboiseux.fr',
        context:
          "Négoce de machines et outillage bois/métal, Maromme (Normandie) — 30 ans d'activité, revendeur agréé Kity.",
        contributions: [
          'Back-office complet',
          'Outil de devis interne',
          'Facturation avec conditions spécifiques aux comptes professionnels',
          'Export de données comptables au format international',
        ],
      },
      {
        name: 'poulette.fr',
        url: 'https://poulette.fr',
        context:
          'Domaine du Clos des Poulettes, vigneron en Côte de Nuits (16 ha, 7 générations), expédition vers 15+ pays.',
        contributions: [
          'Intégration logistique des précommandes, scan QR code sur PDA',
          'Génération des bordereaux de préparation et d’expédition',
          'Automatisation des relances de paiement client',
        ],
      },
      {
        name: 'vpv-direct.com',
        url: 'https://vpv-direct.com',
        context:
          "Matériaux de construction B2B/B2C, entrepôt à Roye — plus de 80 000 m² vendus en 2025, livraison France et Belgique.",
        contributions: [
          'Interconnexion avec un ERP externe international',
          'Gestion des rôles et des droits associés',
          'Messagerie interne avec tracking des ventes et statistiques par vendeur',
        ],
      },
    ],
  },
  journey: {
    heading: 'Historique de trajet',
    intro: 'Dix ans dans la vente, puis six ans à écrire du code. Pas une reconversion : une seconde compétence empilée sur la première.',
    stops: [
      { years: '2009 – 2019', title: 'Vente et relation client', body: 'Dix ans à écouter les clients et à négocier, avant la première ligne de code en production.' },
      { years: '2019 – 2022', title: 'Formation et alternance', body: 'AFPA puis CESI, avec des alternances chez Attineos, Emotion’s Agency et Rufux : Symfony, Node.js, TypeScript et React Native.' },
      { years: '2022 – 2026', title: 'Développeur back-end Laravel, HumanToComputer', body: 'De l’e-commerce en production pour des clients payants : plus de 10 API REST vers des ERP et des partenaires, back-offices, exports comptables, files Redis.' },
      { years: '2022 – aujourd’hui', title: 'Fondateur, BoothForge', body: 'Un SaaS pour opérateurs de photobooth, et des mandats clients en parallèle.' },
      { years: '2026 – aujourd’hui', title: 'Développeur full stack, Les Soins de vie Équinoxe, Montréal', body: 'Refonte du site bilingue, SEO, applications SvelteKit et automatisations avec n8n et l’API Claude, conformes à la Loi 25.' },
    ],
  },
  contact: {
    heading: 'Contact',
    body: 'Ouvert à des postes fullstack — envoie un message, ou retrouve le code et le profil ci-dessous.',
    email: 'pierrealainpetrel@gmail.com',
    linkedin: 'https://www.linkedin.com/in/pierrealain-petrel/',
    github: 'https://github.com/PierreAlainPetrel',
  },
  footer: { rights: 'Construit et maintenu par Pierre-Alain Pétrel.' },
  caseStudyBack: 'Retour au tableau',
  caseStudyProblem: 'Le problème',
  caseStudyArchitecture: 'Architecture',
  caseStudyEngineering: 'Points techniques',
  caseStudyStack: 'Stack',
};

export function getContent(lang: Locale): Content {
  return lang === 'fr' ? fr : en;
}
