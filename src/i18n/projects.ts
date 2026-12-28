import type { Project } from './content';

export const projectsEn: Project[] = [
  {
    slug: 'boothforge',
    name: 'BoothForge',
    status: 'live',
    statusLabel: 'LIVE',
    tagline: 'The Photoshop back-and-forth, automated.',
    problem:
      'Photo booth operators personalize each client’s visuals by hand in Photoshop, over email round-trips. With BoothForge, the operator sets a template up once and clients personalize it themselves through a link.',
    architecture:
      'Laravel 12 with a Filament admin panel, Inertia and React for the operator and client interfaces, a Fabric.js canvas editor, the Claude API for the AI studio, Stripe billing, Docker, and more than 250 tests run on every change.',
    highlights: [
      'Strict multi-tenancy through an Eloquent global scope plus a dedicated middleware.',
      'Three roles with three separate interfaces: platform admin, operator and end client.',
      'A client portal with no account and no password, authenticated by a unique UUID link.',
      'An AI studio: one sentence designs a template around the photo zones, then adapts it to every print format.',
      'A three-step editor with live preview and autosave, in French and English.',
      'ZIP export (PNG + XML) that photo booth software loads directly.',
      'Bulk import of existing frames: the format and photo zones are detected from the image.',
    ],
    stack: ['Laravel', 'Filament', 'Inertia', 'React', 'Fabric.js', 'Claude API', 'Stripe', 'Docker', 'PHPUnit'],
    links: [{ label: 'boothforge.app', href: 'https://boothforge.app' }],
    note: '14-day free trial and a public demo.',
    schematic: {
      stages: [
        { label: 'Operator template', detail: 'editable zones' },
        { label: 'Client link', detail: 'UUID token, no account' },
        { label: 'Fabric.js editor', detail: 'text, colours, photo' },
        { label: 'Operator review', detail: 'approve or send back' },
        { label: 'ZIP export', detail: 'PNG + XML' },
      ],
      caption: 'The path of a design, from the operator’s template to the photo booth.',
    },
    screenshot: {
      src: '/images/boothforge-en.webp',
      width: 1500,
      height: 938,
      alt: 'BoothForge home page: “Your clients develop their own print”, next to a personalized party photo.',
      caption: 'The public site, in English and French.',
    },
    gallery: [
      {
        src: '/images/boothforge-studio-en.webp',
        width: 1360,
        height: 956,
        alt: 'BoothForge AI studio: a sentence describing a boho wedding, then the four matching templates it produced.',
        caption: 'The AI studio: one sentence, four print formats.',
      },
    ],
  },
  {
    slug: 'heroia',
    name: 'Heroia',
    status: 'dev',
    statusLabel: 'IN DEV',
    tagline: 'A mobile evening ritual, told as a Greek myth.',
    problem:
      'Most wellness apps hand everyone the same script. Heroia helps you put one wish into words, then writes and narrates a new story about it each night, with Estia, a small flame that grows with you.',
    architecture:
      'An Expo / React Native app with scenes drawn in Skia, backed by Supabase (PostgreSQL and edge functions). The edge functions call the Claude API for the text and Cartesia for the voice, and RevenueCat handles subscriptions.',
    highlights: [
      'Personalized stories written by the Claude API, then read aloud by a synthetic voice.',
      'A dedicated safety-check function, plus a real-help screen that opens when a user shows distress.',
      'Animated scenes and mascot rendered in Skia rather than played back as video.',
      'Business logic kept as pure TypeScript, separate from the screens, with 260+ test files in the repository.',
      'Data export and account deletion built in as server functions.',
    ],
    stack: ['React Native', 'Expo', 'Supabase', 'Claude API', 'Skia', 'Cartesia', 'RevenueCat', 'TypeScript'],
    links: [{ label: 'heroia.app', href: 'https://heroia.app' }],
    note: 'Coming to iPhone in early 2027. The waiting list is open.',
    schematic: {
      stages: [
        { label: 'One wish', detail: 'onboarding with the oracle' },
        { label: 'Safety check', detail: 'edge function' },
        { label: 'Claude API', detail: 'writes the story' },
        { label: 'Cartesia', detail: 'reads it aloud' },
        { label: 'Expo + Skia', detail: 'iPhone first' },
      ],
      caption: 'From a sentence typed by the user to a narrated story.',
    },
    screenshot: {
      src: '/images/heroia.webp',
      width: 1500,
      height: 928,
      alt: 'Three Heroia screens: the oracle rephrasing a wish, the home screen with Estia the flame, and a story being narrated.',
      caption: 'The oracle, the evening home screen and a narrated story (the app is in French).',
    },
  },
  {
    slug: 'birdhelp',
    name: 'BirdHelp',
    status: 'dev',
    statusLabel: 'IN DEV',
    tagline: 'Report an animal in trouble, and see those near you.',
    problem:
      'Someone who finds an injured, stray or mistreated animal rarely knows who to tell. BirdHelp lets them report it in a few steps, with a photo and a position, and shows the reports around them on a map.',
    architecture:
      'A Flutter app started in 2022 and picked up again in late 2026. The new version drops Firebase and the first API in favour of Supabase, which now covers sign-in, data and photos.',
    highlights: [
      'Report with a position on the map, a category, the condition of the animal and a photo.',
      'Map of reports within a radius of 1 to 200 km.',
      'Sign-in by verified email or with Google.',
      'Everyone can view, edit and delete their own reports.',
      'Revival started with a code cleanup, bug fixes and automated tests.',
    ],
    stack: ['Flutter', 'Dart', 'Supabase', 'flutter_map'],
    links: [{ label: 'GitHub', href: 'https://github.com/PierreAlainPetrel/birdhelp' }],
    note: 'Back in development, move to Supabase in progress.',
    schematic: {
      stages: [
        { label: 'Photo', detail: 'of the animal' },
        { label: 'Position', detail: 'on the map' },
        { label: 'Condition', detail: 'injured, stray, mistreated' },
        { label: 'Report', detail: 'saved in Supabase' },
        { label: 'Nearby map', detail: '1 to 200 km' },
      ],
      caption: 'From finding an animal to the map everyone sees.',
    },
  },
  {
    slug: 'api-birdhelp',
    name: 'BirdHelp API',
    status: 'dev',
    statusLabel: 'IN DEV',
    tagline: 'The data behind BirdHelp, rebuilt around location.',
    problem:
      'BirdHelp has to answer one question quickly: which animals need help near me? It must do so without exposing the personal data of the people who report them.',
    architecture:
      'The first version is a Symfony 5.4 API with API Platform, Doctrine and PostgreSQL. Its replacement is a Supabase schema, where PostGIS handles distances and access rules live in the database itself.',
    highlights: [
      'Radius search up to 200 km computed by PostGIS.',
      'Row-level security: each person can only change their own reports.',
      'Photos kept in private storage.',
      'SQL tests that check the access rules.',
      'Migration documented, from the first API to the new schema.',
    ],
    stack: ['PostgreSQL', 'PostGIS', 'Supabase', 'Symfony', 'API Platform', 'PHP'],
    links: [{ label: 'GitHub', href: 'https://github.com/PierreAlainPetrel/API-birdhelp' }],
    note: 'Move from Symfony to Supabase in progress.',
    schematic: {
      stages: [
        { label: 'BirdHelp app', detail: 'Flutter' },
        { label: 'Sign-in', detail: 'email or Google' },
        { label: 'Access rules', detail: 'row-level security' },
        { label: 'PostGIS', detail: 'radius search' },
        { label: 'Private photos', detail: 'Supabase Storage' },
      ],
      caption: 'Each request goes through the access rules before it reaches the data.',
    },
  },
  {
    slug: 'vaultkeeper',
    name: 'VaultKeeeper',
    status: 'live',
    statusLabel: 'LIVE',
    tagline: 'One dashboard for everything you own.',
    problem:
      'No single app tracks bank accounts, savings, investments, multi-chain crypto, real estate and collectibles together, so people stitch four tools together and lose the whole picture. VaultKeeeper holds all of it in one place.',
    architecture:
      'A Node.js/TypeScript REST API backed by PostgreSQL, a React frontend served same-origin through Express, and the same codebase packaged as an Electron desktop app for macOS.',
    highlights: [
      'Multi-format CSV import that detects the source bank (Revolut, Trade Republic, Caisse d’Épargne, BNC) and deduplicates transactions by hash.',
      'PDF statement parsing that splits a multi-account statement into its sections and routes each one to the right module.',
      'Read-only crypto wallets across Ethereum, Solana and exchanges: no private key is ever stored.',
      'Daily market prices via Alpha Vantage with automatic currency conversion.',
      'Monthly and annual budgets recalculated from actual transactions.',
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'React', 'Express', 'Electron'],
    links: [
      { label: 'app.vaultkeeeper.com', href: 'https://app.vaultkeeeper.com' },
      { label: 'vaultkeeeper.com', href: 'https://vaultkeeeper.com' },
    ],
    note: 'One-click demo account, no sign-up.',
    schematic: {
      stages: [
        { label: 'CSV / PDF statements', detail: 'Revolut, Trade Republic, CdE, BNC' },
        { label: 'Bank detection + dedup', detail: 'hash-based' },
        { label: 'Prices & wallets', detail: 'Alpha Vantage, CoinGecko' },
        { label: 'PostgreSQL', detail: 'Node.js / TypeScript API' },
        { label: 'React + Electron', detail: 'web app & macOS shell' },
      ],
      caption: 'Import pipeline: from source detection to the dashboard, same code path on web and desktop.',
    },
    screenshot: {
      src: '/images/vaultkeeper.webp',
      width: 1500,
      height: 866,
      alt: 'VaultKeeeper dashboard showing net worth over a year, with cards for each account.',
      caption: 'Overview screen, demo account data.',
    },
  },
  {
    slug: 'equirange',
    name: 'EquiRange',
    status: 'shipped',
    statusLabel: 'SHIPPED',
    tagline: 'A native-feeling poker equity calculator for the Mac.',
    problem:
      'The reference equity calculator only runs on Windows. EquiRange gives Mac players the same depth: weighted ranges, equity, board analysis and training quizzes, fully offline.',
    architecture:
      'Electron, React and TypeScript with Zustand for state. The Monte Carlo engine runs in a Web Worker so the interface stays responsive during a simulation.',
    highlights: [
      'Monte Carlo engine from 10,000 to 1 million iterations, for 2 to 6 players.',
      'A 13×13 range grid with weights, drag-to-paint and two-way text notation.',
      'Equity heatmap, turn and river scenario analysis, and equity filter.',
      'Training quizzes: equity estimation and call / fold / raise decisions.',
      'Shipped through Apple’s review process to the Mac App Store.',
    ],
    stack: ['Electron', 'React', 'TypeScript', 'Zustand', 'Web Workers', 'Vitest'],
    links: [{ label: 'Mac App Store', href: 'https://apps.apple.com/us/app/equirange/id6806819121' }],
    schematic: {
      stages: [
        { label: 'Range input', detail: '13×13 grid or notation' },
        { label: 'Card removal', detail: 'board + dead cards' },
        { label: 'Monte Carlo', detail: 'Web Worker' },
        { label: 'Equity', detail: 'win / tie per player' },
        { label: 'Analysis', detail: 'heatmap, scenarios, quiz' },
      ],
      caption: 'Everything runs locally: no account, no server.',
    },
    screenshot: {
      src: '/images/equirange.webp',
      width: 1440,
      height: 740,
      alt: 'EquiRange calculator comparing two hand ranges, 68% against 32%, next to the equity heatmap.',
      caption: 'Range against range, 100,000 simulations.',
    },
  },
  {
    slug: 'pokerpulse',
    name: 'PokerPulse',
    status: 'dev',
    statusLabel: 'IN DEV',
    tagline: 'A tournament tracker that finds your leaks.',
    problem:
      'Serious tournament players need statistics and leak detection drawn from their own hand histories. PokerPulse reads three incompatible file formats and turns them into one coherent read on a player’s game.',
    architecture:
      'Electron with React 19 and TypeScript, Vite for the build, SQLite via better-sqlite3 for local storage, Recharts for charts and Vitest for tests.',
    highlights: [
      'Hand-history parsers for three proprietary formats: Winamax (text), PokerStars (text) and PMU/iPoker (XML).',
      'Custom engines for EV, ICM and M-ratio, plus 16 player statistics.',
      'Automatic detection of 10 recurring leak types across recent hands.',
      'A visual hand replayer, action by action, with pot odds and required equity.',
    ],
    stack: ['Electron', 'React', 'TypeScript', 'SQLite', 'Vite', 'Recharts', 'Vitest'],
    links: [],
    note: 'macOS desktop app, private repository.',
    schematic: {
      stages: [
        { label: 'Winamax / PokerStars / PMU', detail: 'text + XML parsers' },
        { label: 'Calculation engine', detail: 'EV · ICM · M-ratio · 16 stats' },
        { label: 'Leak detector', detail: '10 leak types' },
        { label: 'SQLite', detail: 'better-sqlite3' },
        { label: 'Replayer + charts', detail: 'React + Recharts' },
      ],
      caption: 'Three incompatible formats become one hand-history model, then one player read.',
    },
    screenshot: {
      src: '/images/pokerpulse.webp',
      width: 1500,
      height: 904,
      alt: 'PokerPulse dashboard: profit curve over 180 tournaments, return on investment and player statistics.',
      caption: 'Dashboard with sample data (the app is in French).',
    },
  },
  {
    slug: 'monsyndicfacile',
    name: 'MonSyndicFacile',
    status: 'live',
    statusLabel: 'LIVE',
    tagline: 'A co-pilot for volunteer building managers in France.',
    problem:
      'In small French co-owned buildings, one owner often manages everything for free, with legal duties few people know. MonSyndicFacile gives them the checklists, document templates and tools they are missing.',
    architecture:
      'A deliberately light site: PHP and MySQL, vanilla JavaScript and Tailwind CSS. Stripe takes payments and Mailjet sends the transactional emails.',
    highlights: [
      'Payment confirmed server-side through a Stripe webhook.',
      'Lead capture with a free kit sent automatically by email.',
      'A paid general meeting pack (€19) that generates 7 documents: notice, agenda, proxies, minutes and more.',
      'A library of practical guides written for search engines.',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'Stripe', 'Mailjet'],
    links: [{ label: 'monsyndicfacile.fr', href: 'https://monsyndicfacile.fr' }],
    schematic: {
      stages: [
        { label: 'Guides', detail: 'organic search' },
        { label: 'Free kit', detail: 'Mailjet email' },
        { label: 'PHP + MySQL', detail: 'leads' },
        { label: 'Stripe', detail: 'checkout + webhook' },
        { label: 'Documents', detail: 'meeting pack' },
      ],
      caption: 'From a search result to a ready-to-send document.',
    },
    screenshot: {
      src: '/images/monsyndicfacile.webp',
      width: 1440,
      height: 900,
      alt: 'MonSyndicFacile home page, with the free kit form and the general meeting pack.',
      caption: 'Free legal kit and paid general meeting pack (in French).',
    },
  },
];

export const projectsFr: Project[] = [
  {
    slug: 'boothforge',
    name: 'BoothForge',
    status: 'live',
    statusLabel: 'EN LIGNE',
    tagline: 'Les allers-retours Photoshop, automatisés.',
    problem:
      'Les opérateurs de photobooth personnalisent à la main les visuels de chaque client dans Photoshop, par allers-retours de courriels. Avec BoothForge, l’opérateur prépare un gabarit une fois et ses clients le personnalisent eux-mêmes via un lien.',
    architecture:
      'Laravel 12 avec un panneau d’administration Filament, Inertia et React pour les interfaces opérateur et client, un éditeur canvas Fabric.js, l’API Claude pour le studio IA, la facturation Stripe, Docker et plus de 250 tests lancés à chaque changement.',
    highlights: [
      'Multi-tenancy stricte par un global scope Eloquent et un middleware dédié.',
      'Trois rôles et trois interfaces séparées : admin plateforme, opérateur, client final.',
      'Portail client sans compte ni mot de passe, authentifié par un lien UUID unique.',
      'Un studio IA : une phrase compose un gabarit autour des zones photo, puis le décline dans chaque format d’impression.',
      'Éditeur en trois étapes avec aperçu en direct et enregistrement automatique, en français et en anglais.',
      'Export ZIP (PNG + XML) que les logiciels de borne chargent directement.',
      'Import en lot des cadres existants : le format et les zones photo sont détectés dans l’image.',
    ],
    stack: ['Laravel', 'Filament', 'Inertia', 'React', 'Fabric.js', 'API Claude', 'Stripe', 'Docker', 'PHPUnit'],
    links: [{ label: 'boothforge.app', href: 'https://boothforge.app' }],
    note: '14 jours d’essai gratuit et démo publique.',
    schematic: {
      stages: [
        { label: 'Gabarit opérateur', detail: 'zones modifiables' },
        { label: 'Lien client', detail: 'token UUID, sans compte' },
        { label: 'Éditeur Fabric.js', detail: 'textes, couleurs, photo' },
        { label: 'Validation opérateur', detail: 'approuver ou renvoyer' },
        { label: 'Export ZIP', detail: 'PNG + XML' },
      ],
      caption: 'Le trajet d’un visuel, du gabarit de l’opérateur à la borne.',
    },
    screenshot: {
      src: '/images/boothforge-fr.webp',
      width: 1500,
      height: 938,
      alt: 'Accueil de BoothForge : « Vos clients développent leur propre visuel », à côté d’une photo de fête personnalisée.',
      caption: 'Le site public, en français et en anglais.',
    },
    gallery: [
      {
        src: '/images/boothforge-studio-fr.webp',
        width: 1360,
        height: 1043,
        alt: 'Studio IA de BoothForge : une phrase décrit un mariage bohème, et les quatre gabarits assortis qu’elle a produits.',
        caption: 'Le studio IA : une phrase, quatre formats d’impression.',
      },
    ],
  },
  {
    slug: 'heroia',
    name: 'Heroia',
    status: 'dev',
    statusLabel: 'EN COURS',
    tagline: 'Un rituel du soir sur mobile, raconté comme un mythe grec.',
    problem:
      'La plupart des apps de bien-être servent le même texte à tout le monde. Heroia aide à mettre un vœu en mots, puis écrit et raconte chaque soir une nouvelle histoire autour de lui, avec Estia, une petite flamme qui grandit avec toi.',
    architecture:
      'Une app Expo / React Native aux scènes dessinées en Skia, adossée à Supabase (PostgreSQL et edge functions). Les edge functions appellent l’API Claude pour le texte et Cartesia pour la voix ; RevenueCat gère les abonnements.',
    highlights: [
      'Histoires personnalisées écrites par l’API Claude, puis lues par une voix de synthèse.',
      'Une fonction de contrôle dédiée à la sécurité, et un écran d’aide réelle qui s’ouvre en cas de détresse.',
      'Scènes et mascotte animées, rendues en Skia plutôt qu’en vidéo.',
      'Logique métier en TypeScript pur, séparée des écrans, avec plus de 260 fichiers de tests dans le dépôt.',
      'Export des données et suppression du compte prévus côté serveur.',
    ],
    stack: ['React Native', 'Expo', 'Supabase', 'API Claude', 'Skia', 'Cartesia', 'RevenueCat', 'TypeScript'],
    links: [{ label: 'heroia.app', href: 'https://heroia.app' }],
    note: 'Sortie prévue début 2027 sur iPhone. La liste d’attente est ouverte.',
    schematic: {
      stages: [
        { label: 'Un vœu', detail: 'accueil avec l’oracle' },
        { label: 'Contrôle de sécurité', detail: 'edge function' },
        { label: 'API Claude', detail: 'écrit l’histoire' },
        { label: 'Cartesia', detail: 'la lit à voix haute' },
        { label: 'Expo + Skia', detail: 'iPhone d’abord' },
      ],
      caption: 'D’une phrase tapée par l’utilisateur à une histoire racontée.',
    },
    screenshot: {
      src: '/images/heroia.webp',
      width: 1500,
      height: 928,
      alt: 'Trois écrans de Heroia : l’oracle qui reformule un vœu, l’accueil avec Estia la flamme, et une histoire en cours de lecture.',
      caption: 'L’oracle, l’accueil du soir et une histoire racontée.',
    },
  },
  {
    slug: 'birdhelp',
    name: 'BirdHelp',
    status: 'dev',
    statusLabel: 'EN COURS',
    tagline: 'Signaler un animal en détresse, et voir ceux près de chez toi.',
    problem:
      'Quand on trouve un animal blessé, errant ou maltraité, on sait rarement qui prévenir. BirdHelp permet de le signaler en quelques étapes, avec une photo et une position, et affiche sur une carte les signalements autour de soi.',
    architecture:
      'Une app Flutter commencée en 2022 et reprise fin 2026. La nouvelle version remplace Firebase et la première API par Supabase, qui gère la connexion, les données et les photos.',
    highlights: [
      'Signalement avec position sur la carte, catégorie, état de l’animal et photo.',
      'Carte des signalements dans un rayon de 1 à 200 km.',
      'Connexion par courriel vérifié ou avec Google.',
      'Chacun peut consulter, modifier et supprimer ses signalements.',
      'Une reprise qui a commencé par un nettoyage du code, des corrections et des tests automatiques.',
    ],
    stack: ['Flutter', 'Dart', 'Supabase', 'flutter_map'],
    links: [{ label: 'GitHub', href: 'https://github.com/PierreAlainPetrel/birdhelp' }],
    note: 'De retour en développement, passage à Supabase en cours.',
    schematic: {
      stages: [
        { label: 'Photo', detail: 'de l’animal' },
        { label: 'Position', detail: 'sur la carte' },
        { label: 'État', detail: 'blessé, errant, maltraité' },
        { label: 'Signalement', detail: 'enregistré dans Supabase' },
        { label: 'Carte à proximité', detail: '1 à 200 km' },
      ],
      caption: 'De l’animal trouvé à la carte que tout le monde voit.',
    },
  },
  {
    slug: 'api-birdhelp',
    name: 'API BirdHelp',
    status: 'dev',
    statusLabel: 'EN COURS',
    tagline: 'Les données de BirdHelp, reconstruites autour de la position.',
    problem:
      'BirdHelp doit répondre vite à une question : quels animaux ont besoin d’aide près de moi ? Et le faire sans exposer les données personnelles des personnes qui les signalent.',
    architecture:
      'La première version est une API Symfony 5.4 avec API Platform, Doctrine et PostgreSQL. Sa remplaçante est un schéma Supabase, où PostGIS calcule les distances et où les règles d’accès vivent dans la base elle-même.',
    highlights: [
      'Recherche par rayon jusqu’à 200 km, calculée par PostGIS.',
      'Sécurité ligne par ligne : chacun ne peut modifier que ses propres signalements.',
      'Photos gardées dans un stockage privé.',
      'Tests SQL qui vérifient les règles d’accès.',
      'Migration documentée, de la première API au nouveau schéma.',
    ],
    stack: ['PostgreSQL', 'PostGIS', 'Supabase', 'Symfony', 'API Platform', 'PHP'],
    links: [{ label: 'GitHub', href: 'https://github.com/PierreAlainPetrel/API-birdhelp' }],
    note: 'Passage de Symfony à Supabase en cours.',
    schematic: {
      stages: [
        { label: 'App BirdHelp', detail: 'Flutter' },
        { label: 'Connexion', detail: 'courriel ou Google' },
        { label: 'Règles d’accès', detail: 'sécurité ligne par ligne' },
        { label: 'PostGIS', detail: 'recherche par rayon' },
        { label: 'Photos privées', detail: 'Supabase Storage' },
      ],
      caption: 'Chaque requête passe par les règles d’accès avant d’atteindre les données.',
    },
  },
  {
    slug: 'vaultkeeper',
    name: 'VaultKeeeper',
    status: 'live',
    statusLabel: 'EN LIGNE',
    tagline: 'Un seul tableau de bord pour tout ce que tu possèdes.',
    problem:
      'Aucune app ne suit à la fois les comptes bancaires, l’épargne, les investissements, la crypto multi-chaînes, l’immobilier et les objets de collection : on empile quatre outils et on perd la vue d’ensemble. VaultKeeeper regroupe tout.',
    architecture:
      'Une API REST Node.js/TypeScript adossée à PostgreSQL, un frontend React servi same-origin par Express, et le même code empaqueté en application de bureau Electron pour macOS.',
    highlights: [
      'Import CSV multi-format qui reconnaît la banque source (Revolut, Trade Republic, Caisse d’Épargne, BNC) et déduplique les transactions par hash.',
      'Lecture de relevés PDF qui découpe un relevé multi-comptes en sections et envoie chacune vers le bon module.',
      'Portefeuilles crypto en lecture seule sur Ethereum, Solana et des plateformes d’échange : aucune clé privée stockée.',
      'Cours du jour via Alpha Vantage, avec conversion de devise automatique.',
      'Budgets mensuels et annuels recalculés depuis les transactions réelles.',
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'React', 'Express', 'Electron'],
    links: [
      { label: 'app.vaultkeeeper.com', href: 'https://app.vaultkeeeper.com' },
      { label: 'vaultkeeeper.com', href: 'https://vaultkeeeper.com' },
    ],
    note: 'Compte démo en un clic, sans inscription.',
    schematic: {
      stages: [
        { label: 'Relevés CSV / PDF', detail: 'Revolut, Trade Republic, CdE, BNC' },
        { label: 'Détection banque + dédup', detail: 'par hash' },
        { label: 'Cours et portefeuilles', detail: 'Alpha Vantage, CoinGecko' },
        { label: 'PostgreSQL', detail: 'API Node.js / TypeScript' },
        { label: 'React + Electron', detail: 'app web et macOS' },
      ],
      caption: 'Le pipeline d’import, de la détection de source au tableau de bord : même code sur web et desktop.',
    },
    screenshot: {
      src: '/images/vaultkeeper.webp',
      width: 1500,
      height: 866,
      alt: 'Tableau de bord VaultKeeeper montrant l’évolution du patrimoine sur un an et une carte par compte.',
      caption: 'Écran de synthèse, données du compte démo.',
    },
  },
  {
    slug: 'equirange',
    name: 'EquiRange',
    status: 'shipped',
    statusLabel: 'LIVRÉ',
    tagline: 'Le calculateur d’équité poker qui manquait sur Mac.',
    problem:
      'Le calculateur d’équité de référence ne tourne que sur Windows. EquiRange apporte la même profondeur sur Mac : ranges pondérées, équité, analyse de board et quiz d’entraînement, le tout hors ligne.',
    architecture:
      'Electron, React et TypeScript, avec Zustand pour l’état. Le moteur Monte Carlo tourne dans un Web Worker : l’interface reste fluide pendant une simulation.',
    highlights: [
      'Moteur Monte Carlo de 10 000 à 1 million d’itérations, pour 2 à 6 joueurs.',
      'Grille de ranges 13×13 pondérée, avec sélection au glissé et notation texte dans les deux sens.',
      'Heatmap d’équité, analyse des scénarios turn et river, filtre d’équité.',
      'Quiz d’entraînement : estimation d’équité et décisions call / fold / raise.',
      'Validé par Apple et publié sur le Mac App Store.',
    ],
    stack: ['Electron', 'React', 'TypeScript', 'Zustand', 'Web Workers', 'Vitest'],
    links: [{ label: 'Mac App Store', href: 'https://apps.apple.com/us/app/equirange/id6806819121' }],
    schematic: {
      stages: [
        { label: 'Saisie des ranges', detail: 'grille 13×13 ou notation' },
        { label: 'Retrait des cartes', detail: 'board + cartes mortes' },
        { label: 'Monte Carlo', detail: 'Web Worker' },
        { label: 'Équité', detail: 'gain / égalité par joueur' },
        { label: 'Analyse', detail: 'heatmap, scénarios, quiz' },
      ],
      caption: 'Tout tourne en local : ni compte, ni serveur.',
    },
    screenshot: {
      src: '/images/equirange.webp',
      width: 1440,
      height: 740,
      alt: 'Calculateur EquiRange comparant deux ranges, 68 % contre 32 %, à côté de la heatmap d’équité.',
      caption: 'Range contre range, 100 000 simulations.',
    },
  },
  {
    slug: 'pokerpulse',
    name: 'PokerPulse',
    status: 'dev',
    statusLabel: 'EN COURS',
    tagline: 'Un tracker de tournois qui trouve tes leaks.',
    problem:
      'Les joueurs de tournoi sérieux ont besoin de statistiques et d’une détection de leaks tirées de leurs propres historiques de mains. PokerPulse lit trois formats de fichiers incompatibles et en fait une lecture cohérente du jeu d’un joueur.',
    architecture:
      'Electron avec React 19 et TypeScript, Vite pour le build, SQLite via better-sqlite3 pour le stockage local, Recharts pour les graphiques et Vitest pour les tests.',
    highlights: [
      'Parsers d’historiques pour trois formats propriétaires : Winamax (texte), PokerStars (texte) et PMU/iPoker (XML).',
      'Moteurs de calcul maison pour l’EV, l’ICM et le M-ratio, plus 16 statistiques par joueur.',
      'Détection automatique de 10 types de leaks récurrents sur les mains récentes.',
      'Un replayer visuel, action par action, avec cotes du pot et équité requise.',
    ],
    stack: ['Electron', 'React', 'TypeScript', 'SQLite', 'Vite', 'Recharts', 'Vitest'],
    links: [],
    note: 'Application de bureau macOS, dépôt privé.',
    schematic: {
      stages: [
        { label: 'Winamax / PokerStars / PMU', detail: 'parsers texte + XML' },
        { label: 'Moteur de calcul', detail: 'EV · ICM · M-ratio · 16 stats' },
        { label: 'Détecteur de leaks', detail: '10 types de leaks' },
        { label: 'SQLite', detail: 'better-sqlite3' },
        { label: 'Replayer + graphiques', detail: 'React + Recharts' },
      ],
      caption: 'Trois formats incompatibles deviennent un seul modèle d’historique, puis une seule lecture du joueur.',
    },
    screenshot: {
      src: '/images/pokerpulse.webp',
      width: 1500,
      height: 904,
      alt: 'Tableau de bord PokerPulse : courbe de gains sur 180 tournois, retour sur investissement et statistiques du joueur.',
      caption: 'Tableau de bord, données d’exemple.',
    },
  },
  {
    slug: 'monsyndicfacile',
    name: 'MonSyndicFacile',
    status: 'live',
    statusLabel: 'EN LIGNE',
    tagline: 'Le copilote du syndic bénévole.',
    problem:
      'Dans les petites copropriétés françaises, un copropriétaire gère souvent tout gratuitement, avec des obligations légales que peu de gens connaissent. MonSyndicFacile lui donne les checklists, les modèles et les outils qui lui manquent.',
    architecture:
      'Un site volontairement léger : PHP et MySQL, JavaScript sans framework et Tailwind CSS. Stripe encaisse les paiements et Mailjet envoie les courriels transactionnels.',
    highlights: [
      'Paiement confirmé côté serveur par un webhook Stripe.',
      'Capture de contacts avec envoi automatique d’un kit gratuit par courriel.',
      'Un pack assemblée générale (19 €) qui génère 7 documents : convocation, ordre du jour, pouvoirs, procès-verbal, etc.',
      'Une bibliothèque de guides pratiques pensés pour le référencement.',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'Stripe', 'Mailjet'],
    links: [{ label: 'monsyndicfacile.fr', href: 'https://monsyndicfacile.fr' }],
    schematic: {
      stages: [
        { label: 'Guides', detail: 'référencement naturel' },
        { label: 'Kit gratuit', detail: 'courriel Mailjet' },
        { label: 'PHP + MySQL', detail: 'contacts' },
        { label: 'Stripe', detail: 'paiement + webhook' },
        { label: 'Documents', detail: 'pack assemblée générale' },
      ],
      caption: 'D’un résultat de recherche à un document prêt à envoyer.',
    },
    screenshot: {
      src: '/images/monsyndicfacile.webp',
      width: 1440,
      height: 900,
      alt: 'Accueil de MonSyndicFacile, avec le formulaire du kit gratuit et le pack assemblée générale.',
      caption: 'Kit légal gratuit et pack assemblée générale payant.',
    },
  },
];
