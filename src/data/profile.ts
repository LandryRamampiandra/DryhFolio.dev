/* ------------------------------------------------------------------ */
/*  Données du portfolio — adaptées depuis le CV de Landry             */
/*  "CV Landry Ramampiandra 1.pdf"                                     */
/* ------------------------------------------------------------------ */

export type {
  Project,
  SkillIconKey,
  Skill,
  Experience,
  Education,
} from '../lib/types'
import type {
  Project,
  ExperienceSeed,
  EducationSeed,
  SkillSeed,
} from '../lib/types'

export const profile = {
  brand: 'DryhFolio',
  name: 'Ramampiandra Andriniaina Landry',
  fullName: 'Andriniaina Landry Ramampiandra',
  role: 'Développeur Full Stack',
  gradientRole: 'Web, Mobile & Desktop',
  heroDescription:
    "Je développe des applications rapides, fiables et prêtes pour la production. Spécialisé en JavaScript, React, Node.js, Electron.js et React Native, j'interviens de la conception à la mise en ligne.",
  heroImage:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB4Y0eTCgp3p3sMCBhG4DSxYGe2fDwclaEvZdPqoGnMrvM_nGJnWAZpZm_v9c3aWk7WOsbtXTpdfSRZkMohnoRlMPUIABrt7tWWz4n3rHD4DWIzKmvfqIB6pj9DQmtvt3C9C8zggoTp5k_Dz6PY9XQjlsr8CRhl2H3q6jo-fh3SX-p99J_Gd73cAhh_laO9Wr_hPt3gKMiZl6WHxEkQoAwlqfAlRsJQJK3S4kmk3JkQmpKkNQ3vbsj8',
  cvUrl: '/cv-landry-ramampiandra.pdf',
  email: 'ramampiandralandry@gmail.com',
  phone: '+261 34 59 226 89',
  phoneHref: 'tel:+261345922689',
  location: 'Antananarivo, Madagascar',
  address: 'Lot VK7 BF bis R Andrangaranga — Antananarivo',
  availability: 'Ouvert aux opportunités • CDI / Freelance',
  socials: {
    linkedin: {
      label: 'Landry Ramampiandra',
      url: 'https://www.linkedin.com/in/landry-ramampiandra-162aa7278/',
    },
    facebook: {
      label: 'Landry Ramampiandra',
      url: 'https://www.facebook.com/landry.ramampiandra13',
    },
    github: { label: 'GitHub', url: 'https://github.com/LandryRamampiandra' },
  },
  languages: ['Malgache', 'Français', 'Anglais'],
  hobbies: [
    'Basket',
    'Foot',
    'Tennis de table',
    'Moto',
    'Jeux vidéo / société',
    'Films',
  ],
}

export const navLinks = [
  { href: '#projets', label: 'Projets' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#competences', label: 'Compétences' },
  { href: '#experiences', label: 'Expériences' },
  { href: '#education', label: 'Éducation' },
  { href: '#contact', label: 'Contact' },
]

/* ----------------------------- Projets ---------------------------- */

export const projects: Project[] = [
  {
    chip: 'Mobile • IA',
    title: 'Smart Resto — Assistant IA',
    description:
      "Application mobile de suivi et d'assistance par intelligence artificielle pour un restaurant : recommandations, suivi du service et aide à la décision en temps réel.",
    tags: ['React Native', 'IA', 'Node.js'],
  },
  {
    chip: 'Desktop • BTP',
    title: 'Étude Ouvrage Pro',
    description:
      "Logiciel d'assistance informatique pour un projet de construction de route : gestion des études d'ouvrage, suivi des données techniques et reporting terrain.",
    tags: ['Electron.js', 'Desktop', 'BTP'],
  },
  {
    chip: 'Web • SaaS',
    title: 'TickEvent',
    description:
      "Application web de création et de gestion de tickets d'événement : billetterie en ligne, tableau de bord organisateur et diffusion publique.",
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
]

/* ------------------------- Résumé & Vision ------------------------ */

export const aboutFeatures = [
  {
    icon: 'smart_toy',
    title: 'IA & Algorithmique',
    description:
      "Intégration d'intelligence artificielle et de logique algorithmique : assistants intelligents, recommandations et analyse de données au service du produit.",
  },
  {
    icon: 'speed',
    title: 'Performance & UX',
    description:
      'Interfaces fluides, animations soignées (GSAP) et qualité visuelle attrayante, sur mobile comme sur desktop.',
  },
  {
    icon: 'database',
    title: 'Architecture & BDD',
    description:
      "Conception de bases de données (PostgreSQL, SQL, NoSQL) et d'architectures robustes adaptées à chaque plateforme.",
  },
]

/* --------------------------- Compétences --------------------------- */

export const skills: SkillSeed[] = [
  {
    icon: 'desktop_windows',
    title: 'Frontend',
    description:
      "Conception d'interfaces web réactives, animées et orientées performance utilisateur.",
    items: [
      { icon: 'react', label: 'React & JavaScript (ESNext)' },
      { icon: 'brackets', label: 'HTML5 / CSS3 modernes' },
      { icon: 'wave', label: 'Animations GSAP' },
      { icon: 'design', label: 'Design UI — Figma, Photoshop, C4D' },
    ],
    badges: ['Responsive', 'Animations', 'UI/UX'],
  },
  {
    icon: 'dns',
    title: 'Backend',
    description:
      'Développement d’APIs robustes et de logiques métier sécurisées en JavaScript, Python et Java.',
    items: [
      { icon: 'node', label: 'Node.js & Express' },
      { icon: 'python', label: 'Python (Backend & scripts)' },
      { icon: 'java', label: 'Java (POO & frameworks)' },
      { icon: 'php', label: 'PHP & sites dynamiques' },
    ],
    badges: ['APIs REST', 'POO', 'Clean Code'],
  },
  {
    icon: 'devices',
    title: 'Mobile & Desktop',
    description:
      'Applications natives et cross-plateformes pour iOS, Android, Windows & macOS.',
    items: [
      { icon: 'phone', label: 'React Native (iOS & Android)' },
      { icon: 'monitor', label: 'Electron.js (Desktop multi-OS)' },
      { icon: 'offline', label: 'Applications offline-first' },
      { icon: 'box', label: 'Installateurs & stores' },
    ],
    badges: ['Cross-Platform', 'Multi-OS'],
  },
  {
    icon: 'terminal',
    title: 'Données & DevOps',
    description:
      'Modélisation de données relationnelles, méthodes agiles et automatisation des processus.',
    items: [
      { icon: 'db', label: 'PostgreSQL & SQL avancé' },
      { icon: 'nosql', label: 'NoSQL (NeDb)' },
      { icon: 'server', label: 'XAMPP & environnements locaux' },
      { icon: 'agile', label: 'Méthodes Agile / Scrum / UML' },
    ],
    badges: ['SQL & NoSQL', 'Agile / Scrum', 'UML'],
  },
]

/* --------------------------- Expériences --------------------------- */

export const experiences: ExperienceSeed[] = [
  {
    title: 'Développeur Application Mobile (IA)',
    chip: 'Stage — ZENO',
    chipKind: 'secondary',
    subtitle: 'Application mobile de suivi & assistance par intelligence artificielle',
    period: 'Janvier 2026 — Présent • Antananarivo, Ankadivato',
    description:
      "Stage au sein de la boîte informatique ZENO. Conception et développement d'une application mobile permettant le suivi et l'assistance par intelligence artificielle à destination des restaurants.",
    highlights: [
      'Suivi en temps réel du service (salle & cuisine) et tableau de bord.',
      "Assistant IA intégré pour l'aide à la décision et l'assistance du personnel.",
    ],
    tags: ['React Native', 'IA', 'Node.js'],
  },
  {
    title: 'Projet d’Assistance Informatique',
    chip: 'Desktop — BTP',
    subtitle: 'Logiciel desktop pour un projet de construction de route',
    period: 'Mai 2026 — Juillet 2026 • Antananarivo, Ankadivato',
    description:
      "Création d'un logiciel d'assistance informatique dédié à un projet de construction de route, axé sur les études d'ouvrage et la gestion des données techniques du chantier.",
    highlights: [
      "Suivi des études d'ouvrage et des données techniques du chantier.",
      'Interface desktop adaptée aux usages terrain et au reporting.',
    ],
    tags: ['Electron.js', 'Desktop', 'BTP'],
  },
  {
    title: 'Consultant — Formation Prompt Engineering',
    chip: 'Consultant — Formation',
    subtitle: 'Formation IA auprès de l’UCP-Santé',
    period: 'Juin 2026 • Antananarivo, Ambohimiandra',
    description:
      "Formation d'un groupe de 30 personnes ou plus au sein de l'UCP-Santé sur l'utilisation de l'intelligence artificielle et du prompt engineering.",
    highlights: [
      "Conception et animation d'ateliers pratiques sur l'IA générative.",
      'Sensibilisation aux usages métier et aux bonnes pratiques.',
    ],
    tags: ['IA', 'Prompt Engineering', 'Formation'],
  },
  {
    title: 'Projet Personnel — Application Web',
    chip: 'Web — Personnel',
    subtitle: 'Création & gestion de tickets d’événement',
    period: 'Octobre 2025 — Décembre 2025',
    description:
      "Création d'une application web permettant de créer, gérer et diffuser des tickets d'événement, de la billetterie au tableau de bord organisateur.",
    highlights: [
      "Système de création et de gestion de tickets d'événement.",
      'Tableau de bord organisateur et diffusion publique.',
    ],
    tags: ['React', 'Node.js', 'Web'],
  },
  {
    title: 'Stage — CARE & MEDICAL ASSISTANCE HOSPITAL',
    chip: 'Stage — Hôpital',
    subtitle: 'Logiciel assistant un responsable des ressources humaines',
    period: 'Janvier 2024 — Juillet 2024 • Antananarivo, Anosibe',
    description:
      "Création d'un logiciel assistant un responsable des ressources humaines : gestion des dossiers du personnel et automatisation des tâches RH.",
    highlights: [
      'Gestion des dossiers du personnel et automatisation RH.',
      'Outils de suivi, de reporting et requêtes sur la base de données.',
    ],
    tags: ['Desktop', 'Java', 'RH'],
  },
  {
    title: 'Projets Universitaires',
    chip: 'École — Projets',
    subtitle: 'Web, Mobile & Desktop — Institut Supérieur Polytechnique de Madagascar',
    period: '2021 — 2025 • ISPM',
    description:
      'Réalisation de projets variés couvrant le web, le mobile et le desktop, de l’analyse des besoins à la livraison.',
    highlights: [
      "Logiciel d'assistance contre la cybercriminalité.",
      'Plateforme mobile de revente d’objets d’occasion.',
      'Site de gestion de commandes pour restaurant.',
      'Site dédié à l’art de la photographie.',
    ],
    tags: ['Web', 'Mobile', 'Desktop', 'Python'],
  },
]

/* --------------------------- Éducation ----------------------------- */

export const education: EducationSeed[] = [
  {
    badge: 'En cours',
    icon: 'school',
    kind: 'Master II',
    title: 'Master II — Développement Informatique, IA & Multimédia',
    period: 'Janvier 2026 — Présent',
    description:
      'Diplôme de Master II en développement informatique, intelligence artificielle, multimédia, image, son et vidéo.',
    bullets: [
      'Intelligence artificielle & analyse de données',
      'Multimédia, image, son & vidéo',
      'Architectures logicielles avancées',
    ],
    footerLeft: 'ISPM — Antananarivo',
    footerRight: 'En cours',
  },
  {
    badge: 'Diplômé',
    icon: 'code_blocks',
    kind: 'Licence',
    title: 'Licence — Développement Informatique, IA & Multimédia',
    period: 'Septembre 2024',
    description:
      'Diplôme de licence en développement informatique, intelligence artificielle, multimédia, image, son et vidéo.',
    bullets: [
      'Développement logiciel (Web, Mobile, Desktop)',
      'Algorithmique & bases de données',
      'Cybersécurité & bonnes pratiques',
    ],
    footerLeft: 'ISPM — Antananarivo',
    footerRight: 'Diplômé',
  },
  {
    badge: 'Certification',
    icon: 'security',
    kind: 'Formation',
    title: 'Formation Cybersécurité & Hacking Éthique',
    period: 'Mars 2024 — Mai 2024',
    description:
      'Formation spécialisée en cybersécurité et hacking éthique : sécurisation des systèmes, des réseaux et des applications.',
    bullets: [
      'Sécurité des systèmes, réseaux & applications',
      'Hacking éthique & méthodologies d’audit',
    ],
    footerLeft: 'CFT — Antananarivo',
    footerRight: 'Certifié',
  },
  {
    badge: 'Certification',
    icon: 'terminal',
    kind: 'Formation',
    title: 'Formation Langage Python',
    period: 'Février 2024',
    description:
      'Formation aux fondamentaux du langage Python : syntaxe, structures de données et bonnes pratiques de programmation.',
    bullets: [
      'Fondamentaux du langage Python',
      'Algorithmique & résolution de problèmes',
    ],
    footerLeft: 'IT-Club Madagascar',
    footerRight: 'Certifié',
  },
]

/* ----------------------------- Contact ----------------------------- */

export const contactLinks = [
  {
    icon: 'location_on',
    kind: 'Localisation',
    value: 'Antananarivo, Madagascar • Télétravail possible',
    href: undefined,
  },
  {
    icon: 'mail',
    kind: 'Email professionnel',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: 'call',
    kind: 'Téléphone',
    value: profile.phone,
    href: profile.phoneHref,
  },
]

export const socialCards = [
  {
    icon: 'badge',
    title: 'LinkedIn',
    subtitle: 'Réseau Pro',
    href: profile.socials.linkedin.url,
  },
  {
    icon: 'group',
    title: 'Facebook',
    subtitle: 'Profil',
    href: profile.socials.facebook.url,
  },
]

export const chatQuickQuestions = [
  'Quelle est ta stack principale ?',
  'Es-tu disponible pour un poste ?',
  'Comment te contacter ?',
]