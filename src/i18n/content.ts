import type { Locale } from './index';

export type ProjectStatus = 'live' | 'dev' | 'shipped';

export interface ProjectLink {
  label: string;
  href: string;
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
  hasCaseStudy: boolean;
  note?: string;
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
  nav: { work: string; journey: string; contact: string; caseStudies: string };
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
    groupSecondary: string;
    statusLive: string;
    statusDev: string;
    statusShipped: string;
    viewCaseStudy: string;
    visitSite: string;
    viewRepo: string;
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

const en: Content = {
  meta: {
    title: 'Pierre-Alain Petrel — Full-stack developer & product builder',
    description:
      'Portfolio of Pierre-Alain Petrel: full-stack developer in Montréal. Live demos and case studies, not a list of links.',
  },
  nav: { work: 'Work', journey: 'Journey', contact: 'Contact', caseStudies: 'Case studies' },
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
      '  cv          — print the plain-text résumé',
      '  projects    — list shipped projects',
      '  contact     — how to reach Pierre-Alain',
      '  matrix      — ...',
      '  clear       — clear the screen',
      '  exit        — close this terminal',
    ],
    unknown: 'command not found. Type "help".',
    whoami: [
      'guest has no privileges on this machine.',
      'operator: Pierre-Alain Petrel — full-stack developer & product builder.',
      '10 years commerce, 6 years shipping code. Based in Montréal.',
    ],
    cv: [
      'PIERRE-ALAIN PETREL',
      'Full-stack developer & product builder — Montréal, QC',
      '',
      'EXPERIENCE',
      '  HumanToComputer — Laravel developer',
      '    3 production e-commerce platforms, live: atelierdesboiseux.fr,',
      '    poulette.fr, vpv-direct.com. ERP integration, logistics',
      '    automation, accounting exports, permission systems.',
      '',
      '  10 years, commerce (pre-dev)',
      '    Reading customers, negotiating, running a business day to day.',
      '',
      'PRODUCTS SHIPPED (personal)',
      '  VaultKeeeper   live      Node/TS + PostgreSQL + React + Electron',
      '  BoothForge     in dev    Laravel + Filament, multi-tenant SaaS',
      '  PokerPulse     shipped   Electron + React + TypeScript',
      '  EquiMac        shipped   macOS equity calculator, closed-source',
      '  Ryder          shipped   Uber clone, React Native (public repo)',
      '',
      'STACK',
      '  PHP/Laravel, Node/TypeScript, React, Electron, React Native,',
      '  PostgreSQL, SQLite, Docker, GitHub Actions, OAuth2 PKCE',
      '',
      'CONTACT',
      '  pierrealainpetrel@gmail.com',
      '  linkedin.com/in/pierrealain-petrel',
      '  github.com/PierreAlainPetrel',
    ],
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
    wakeResponse: ['...still there.', 'knock, knock.'],
  },
  hero: {
    stationName: 'PIERRE-ALAIN PETREL',
    title: 'Full-stack developer & product builder.',
    lede: 'Based in Montréal. Five years of production Laravel behind paying clients, six years of Node/TypeScript, React, Electron and React Native behind personal products shipped end to end.',
    ctaPrimary: 'Open the live demo',
    ctaPrimaryHref: 'https://app.vaultkeeeper.com',
    ctaSecondary: 'See the board',
  },
  board: {
    heading: 'Departures',
    groupPersonal: 'Personal products',
    groupClient: 'Production — client work',
    groupSecondary: 'Also shipped',
    statusLive: 'LIVE',
    statusDev: 'IN DEV',
    statusShipped: 'SHIPPED',
    viewCaseStudy: 'View case study',
    visitSite: 'Visit site',
    viewRepo: 'View repo',
    details: 'Details',
    demoAccount: 'Demo account',
    demoNote: 'Read-only public demo — no signup needed.',
  },
  projects: [
    {
      slug: 'vaultkeeper',
      name: 'VaultKeeeper',
      status: 'live',
      statusLabel: 'LIVE',
      tagline: 'One dashboard for everything you own.',
      problem:
        "No single app tracks bank accounts, savings, investments, multi-chain crypto, real estate, and collectibles together — people stitch four different tools together and lose the whole picture. VaultKeeeper is the one place that holds all of it.",
      architecture:
        'A Node.js/TypeScript REST API backed by PostgreSQL, a React frontend served same-origin through Express, and the same codebase packaged as an Electron desktop shell for macOS.',
      highlights: [
        'Multi-format CSV import that auto-detects the source bank (Revolut, Trade Republic, Caisse d’Épargne, BNC) and deduplicates transactions by hash.',
        'PDF statement parsing that splits a single multi-account statement into its checking, savings, and PEA-cash sections, routing each to the right module.',
        'Revolut account synchronization over OAuth2 with PKCE.',
        'Daily market prices via Alpha Vantage with automatic currency conversion.',
        'Monthly and annual budgets whose actual_amount recalculates dynamically from live transactions.',
      ],
      stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'React', 'Express', 'Electron'],
      links: [
        { label: 'app.vaultkeeeper.com', href: 'https://app.vaultkeeeper.com' },
        { label: 'vaultkeeeper.com', href: 'https://vaultkeeeper.com' },
      ],
      hasCaseStudy: true,
      note: 'demo@finance.app / demo123',
    },
    {
      slug: 'boothforge',
      name: 'BoothForge',
      status: 'dev',
      statusLabel: 'IN DEV',
      tagline: 'The Photoshop back-and-forth, automated.',
      problem:
        'A photobooth operator personalizes each client’s visuals by hand in Photoshop, over email round-trips. BoothForge turns that hand-off into a B2B2C platform: the operator sets up a template once, and clients personalize it themselves through a link.',
      architecture:
        'Laravel with a Filament admin panel, Tailwind CSS, a Fabric.js canvas editor, Docker for local/CI parity, GitHub Actions for CI, and PHPUnit test coverage.',
      highlights: [
        'Strict multi-tenancy through an Eloquent global scope (OrganizationScope) plus an EnsureOrganization middleware.',
        'Three distinct roles with three separate interfaces: platform admin, operator, and end client.',
        'A passwordless client portal authenticated by a UUID token in a single-use link — no account, no password.',
        'A Fabric.js canvas editor for free-form personalization, or a simplified form for quick edits.',
        'ZIP + XML export compatible with DSLR Booth and Darkroom Booth.',
      ],
      stack: ['Laravel', 'Filament', 'Tailwind CSS', 'Fabric.js', 'Docker', 'GitHub Actions', 'PHPUnit'],
      links: [],
      hasCaseStudy: true,
      note: 'Private repository — presented as a case study, not linked.',
    },
    {
      slug: 'pokerpulse',
      name: 'PokerPulse',
      status: 'shipped',
      statusLabel: 'SHIPPED',
      tagline: 'A HUD and a hand-history engine, not another poker app.',
      problem:
        'Serious tournament players need real statistics and leak detection pulled from their own hand histories. PokerPulse reads three incompatible file formats and turns them into one coherent read on a player’s game.',
      architecture:
        'Electron 41 with React 19 and TypeScript, Vite 8 for the build, SQLite via better-sqlite3 for local storage, Recharts for visualization, and Vitest for tests.',
      highlights: [
        'Hand-history parsers for three proprietary formats: Winamax (text), PokerStars (text), and PMU/iPoker (XML).',
        'Custom calculation engines for EV, ICM, and M-ratio, plus 16 HUD statistics (VPIP, PFR, 3-Bet, C-Bet, WTSD, AF).',
        'Automatic detection of 10 recurring leak types across recent history.',
        'A visual hand replayer, action by action, with real-time pot odds and required equity.',
      ],
      stack: ['Electron', 'React', 'TypeScript', 'Vite', 'SQLite', 'Recharts', 'Vitest'],
      links: [],
      hasCaseStudy: true,
      note: 'Private repository, macOS desktop app.',
    },
  ],
  clientWork: {
    intro:
      'Three e-commerce platforms delivered at HumanToComputer, all live and verified active. Real users, real integration constraints — the through-line is third-party systems integration, business-process automation, and permission models.',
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
    intro:
      'Ten years in commerce, then six years writing production code. Not a pivot — a second skill stacked on the first.',
    stops: [
      {
        years: '10 years',
        title: 'Commerce',
        body: 'Reading customers, negotiating terms, running a business day to day — the instincts a portfolio of side projects can’t teach on its own.',
      },
      {
        years: '5 years',
        title: 'Laravel at HumanToComputer',
        body: 'Shipping production e-commerce for paying clients: ERP integrations, logistics automation, accounting exports, permission systems.',
      },
      {
        years: '6 years',
        title: 'Node/TypeScript, React, Electron, React Native',
        body: 'Building personal products end to end — web, desktop, and now mobile — from problem to shipped software.',
      },
      {
        years: 'Now',
        title: 'Full-stack developer & product builder',
        body: 'Both instincts at once: what a client actually needs, and how to ship it.',
      },
    ],
  },
  contact: {
    heading: 'Contact',
    body: 'Open to full-stack roles — send a message, or find the code and the profile below.',
    email: 'pierrealainpetrel@gmail.com',
    linkedin: 'https://www.linkedin.com/in/pierrealain-petrel/',
    github: 'https://github.com/PierreAlainPetrel',
  },
  footer: { rights: 'Built and maintained by Pierre-Alain Petrel.' },
  caseStudyBack: 'Back to the board',
  caseStudyProblem: 'The problem',
  caseStudyArchitecture: 'Architecture',
  caseStudyEngineering: 'Engineering highlights',
  caseStudyStack: 'Stack',
};

const fr: Content = {
  meta: {
    title: 'Pierre-Alain Petrel — Développeur fullstack & créateur de produits',
    description:
      'Portfolio de Pierre-Alain Petrel : développeur fullstack à Montréal. Démos en direct et études de cas, pas une liste de liens.',
  },
  nav: { work: 'Projets', journey: 'Parcours', contact: 'Contact', caseStudies: 'Études de cas' },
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
    title: 'invite@pap-os: ~',
    intro: [
      'PAP-OS v2.6.0 (tty1)',
      'Tape "help" pour lister les commandes.',
      '',
    ],
    prompt: 'invite@pap-os:~$',
    help: [
      'Commandes disponibles :',
      '  whoami      — qui fait tourner cette machine',
      '  cv          — afficher le CV en texte brut',
      '  projects    — lister les projets livrés',
      '  contact     — comment joindre Pierre-Alain',
      '  matrix      — ...',
      '  clear       — effacer l’écran',
      '  exit        — fermer ce terminal',
    ],
    unknown: 'commande inconnue. Tape "help".',
    whoami: [
      'invite n’a aucun privilège sur cette machine.',
      'opérateur : Pierre-Alain Petrel — développeur fullstack & créateur de produits.',
      '10 ans de commerce, 6 ans à livrer du code. Basé à Montréal.',
    ],
    cv: [
      'PIERRE-ALAIN PETREL',
      'Développeur fullstack & créateur de produits — Montréal, QC',
      '',
      'EXPÉRIENCE',
      '  HumanToComputer — développeur Laravel',
      '    3 plateformes e-commerce en production, en ligne : atelierdesboiseux.fr,',
      '    poulette.fr, vpv-direct.com. Intégration ERP, automatisation',
      '    logistique, exports comptables, systèmes de permissions.',
      '',
      '  10 ans, commerce (avant le dev)',
      '    Lire les clients, négocier, faire tourner une activité au quotidien.',
      '',
      'PRODUITS LIVRÉS (personnels)',
      '  VaultKeeeper   en ligne   Node/TS + PostgreSQL + React + Electron',
      '  BoothForge     en cours   Laravel + Filament, SaaS multi-tenant',
      '  PokerPulse     livré      Electron + React + TypeScript',
      '  EquiMac        livré      Calculateur equity macOS, closed-source',
      '  Ryder          livré      Clone Uber, React Native (dépôt public)',
      '',
      'STACK',
      '  PHP/Laravel, Node/TypeScript, React, Electron, React Native,',
      '  PostgreSQL, SQLite, Docker, GitHub Actions, OAuth2 PKCE',
      '',
      'CONTACT',
      '  pierrealainpetrel@gmail.com',
      '  linkedin.com/in/pierrealain-petrel',
      '  github.com/PierreAlainPetrel',
    ],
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
    wakeResponse: ['...encore là.', 'toc toc.'],
  },
  hero: {
    stationName: 'PIERRE-ALAIN PETREL',
    title: 'Développeur fullstack & créateur de produits.',
    lede: 'Basé à Montréal. Cinq ans de Laravel en production pour des clients payants, six ans de Node/TypeScript, React, Electron et React Native sur des produits personnels livrés de bout en bout.',
    ctaPrimary: 'Ouvrir la démo en direct',
    ctaPrimaryHref: 'https://app.vaultkeeeper.com',
    ctaSecondary: 'Voir le tableau',
  },
  board: {
    heading: 'Départs',
    groupPersonal: 'Produits personnels',
    groupClient: 'Production — travail client',
    groupSecondary: 'Aussi livré',
    statusLive: 'EN LIGNE',
    statusDev: 'EN COURS',
    statusShipped: 'LIVRÉ',
    viewCaseStudy: "Voir l'étude de cas",
    visitSite: 'Visiter le site',
    viewRepo: 'Voir le dépôt',
    details: 'Détails',
    demoAccount: 'Compte démo',
    demoNote: 'Démo publique en lecture seule — aucune inscription requise.',
  },
  projects: [
    {
      slug: 'vaultkeeper',
      name: 'VaultKeeeper',
      status: 'live',
      statusLabel: 'EN LIGNE',
      tagline: 'Un seul tableau de bord pour tout ce que tu possèdes.',
      problem:
        "Aucune app ne suit à la fois les comptes bancaires, l'épargne, les investissements, la crypto multi-chaînes, l'immobilier et les objets de collection — on empile quatre outils et on perd la vue d'ensemble. VaultKeeeper est l'endroit unique qui regroupe tout.",
      architecture:
        'Une API REST Node.js/TypeScript adossée à PostgreSQL, un frontend React servi same-origin via Express, et le même code packagé en application de bureau Electron pour macOS.',
      highlights: [
        "Import CSV multi-format avec détection automatique de la banque source (Revolut, Trade Republic, Caisse d'Épargne, BNC) et déduplication des transactions par hash.",
        "Parsing de relevés PDF qui découpe un relevé multi-comptes en ses sections courant, épargne et PEA numéraire, chacune routée vers le bon module.",
        'Synchronisation des comptes Revolut en OAuth2 avec PKCE.',
        'Cours du marché au jour le jour via Alpha Vantage, avec conversion de devise automatique.',
        'Budgets mensuels et annuels dont le actual_amount est recalculé dynamiquement depuis les transactions réelles.',
      ],
      stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'React', 'Express', 'Electron'],
      links: [
        { label: 'app.vaultkeeeper.com', href: 'https://app.vaultkeeeper.com' },
        { label: 'vaultkeeeper.com', href: 'https://vaultkeeeper.com' },
      ],
      hasCaseStudy: true,
      note: 'demo@finance.app / demo123',
    },
    {
      slug: 'boothforge',
      name: 'BoothForge',
      status: 'dev',
      statusLabel: 'EN COURS',
      tagline: 'Les allers-retours Photoshop, automatisés.',
      problem:
        "Un opérateur photobooth personnalise à la main les visuels de chaque client dans Photoshop, par allers-retours email. BoothForge transforme cette passerelle en plateforme B2B2C : l'opérateur configure un template une fois, et les clients le personnalisent eux-mêmes via un lien.",
      architecture:
        'Laravel avec un panneau d’administration Filament, Tailwind CSS, un éditeur canvas Fabric.js, Docker pour la parité local/CI, GitHub Actions pour la CI, et une couverture de tests PHPUnit.',
      highlights: [
        "Multi-tenancy stricte via un global scope Eloquent (OrganizationScope) et un middleware EnsureOrganization.",
        "Trois rôles distincts avec trois interfaces séparées : admin plateforme, opérateur, client final.",
        "Portail client sans mot de passe, authentifié par un token UUID dans un lien à usage unique — sans compte.",
        "Éditeur canvas Fabric.js pour la personnalisation libre, ou un formulaire simplifié pour les retouches rapides.",
        "Export ZIP + XML compatible avec DSLR Booth et Darkroom Booth.",
      ],
      stack: ['Laravel', 'Filament', 'Tailwind CSS', 'Fabric.js', 'Docker', 'GitHub Actions', 'PHPUnit'],
      links: [],
      hasCaseStudy: true,
      note: 'Dépôt privé — présenté en étude de cas, non lié.',
    },
    {
      slug: 'pokerpulse',
      name: 'PokerPulse',
      status: 'shipped',
      statusLabel: 'LIVRÉ',
      tagline: "Un HUD et un moteur d'historique de mains, pas une app de poker de plus.",
      problem:
        "Les joueurs de tournoi sérieux ont besoin de vraies statistiques et d'une détection de leaks tirées de leurs propres historiques de mains. PokerPulse lit trois formats de fichiers incompatibles et en fait une lecture cohérente du jeu d'un joueur.",
      architecture:
        'Electron 41 avec React 19 et TypeScript, Vite 8 pour le build, SQLite via better-sqlite3 pour le stockage local, Recharts pour la visualisation, et Vitest pour les tests.',
      highlights: [
        'Parsers d’historiques de mains pour trois formats propriétaires : Winamax (texte), PokerStars (texte), et PMU/iPoker (XML).',
        'Moteurs de calcul maison pour EV, ICM et M-ratio, plus 16 statistiques HUD (VPIP, PFR, 3-Bet, C-Bet, WTSD, AF).',
        'Détection automatique de 10 types de leaks récurrents sur l’historique récent.',
        'Un replayer visuel, action par action, avec cotes du pot et equity requise en temps réel.',
      ],
      stack: ['Electron', 'React', 'TypeScript', 'Vite', 'SQLite', 'Recharts', 'Vitest'],
      links: [],
      hasCaseStudy: true,
      note: 'Dépôt privé, application de bureau macOS.',
    },
  ],
  clientWork: {
    intro:
      'Trois plateformes e-commerce livrées chez HumanToComputer, toutes en ligne et vérifiées actives. De vrais utilisateurs, de vraies contraintes d’intégration — le fil conducteur : intégration de systèmes tiers, automatisation de processus métier, et modèles de permissions.',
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
    intro:
      "Dix ans dans le commerce, puis six ans à écrire du code en production. Pas une reconversion — une seconde compétence empilée sur la première.",
    stops: [
      {
        years: '10 ans',
        title: 'Commerce',
        body: "Lire les clients, négocier, faire tourner une activité au quotidien — des réflexes qu'un portfolio de side projects n'enseigne pas seul.",
      },
      {
        years: '5 ans',
        title: 'Laravel chez HumanToComputer',
        body: 'Livrer de l’e-commerce en production pour des clients payants : intégrations ERP, automatisation logistique, exports comptables, systèmes de permissions.',
      },
      {
        years: '6 ans',
        title: 'Node/TypeScript, React, Electron, React Native',
        body: 'Construire des produits personnels de bout en bout — web, desktop, et maintenant mobile — du problème au logiciel livré.',
      },
      {
        years: 'Aujourd’hui',
        title: 'Développeur fullstack & créateur de produits',
        body: 'Les deux réflexes à la fois : ce dont un client a vraiment besoin, et comment le livrer.',
      },
    ],
  },
  contact: {
    heading: 'Contact',
    body: 'Ouvert à des postes fullstack — envoie un message, ou retrouve le code et le profil ci-dessous.',
    email: 'pierrealainpetrel@gmail.com',
    linkedin: 'https://www.linkedin.com/in/pierrealain-petrel/',
    github: 'https://github.com/PierreAlainPetrel',
  },
  footer: { rights: 'Construit et maintenu par Pierre-Alain Petrel.' },
  caseStudyBack: 'Retour au tableau',
  caseStudyProblem: 'Le problème',
  caseStudyArchitecture: 'Architecture',
  caseStudyEngineering: 'Points techniques',
  caseStudyStack: 'Stack',
};

export function getContent(lang: Locale): Content {
  return lang === 'fr' ? fr : en;
}
