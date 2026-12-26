import type { Content } from './en';

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const fr: Content = {
  meta: {
    title: 'Violeta Calvo · Une technologie pensée avec soin',
    description:
      'Violeta Calvo met la technologie au service des personnes, avec plus de {software} ans dans le logiciel et plus de {total} ans comme ingénieure.',
  },
  a11y: {
    skip: 'Aller au contenu',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue',
    mainNav: 'Principale',
    newTab: 's’ouvre dans un nouvel onglet',
  },
  nav: {
    tagline: 'Sustrai Studio',
    about: 'À propos',
    experience: 'Expérience',
    work: 'Projets',
    roots: 'Racines',
    education: 'Apprentissages',
    beyond: 'C’est aussi moi',
    contact: 'Me contacter',
  },
  hero: {
    eyebrow: 'Ingénierie, produit et technologie',
    role: 'Une technologie pensée avec soin',
    claim: 'Je comprends l’ensemble et je fais en sorte que tout s’emboîte, fonctionne et continue de grandir.',
    lead: 'Je conçois et développe des applications de bout en bout, pour que chaque personne prenne plaisir à donner le meilleur d’elle-même. Plus de {software} ans dans le logiciel, plus de {total} ans comme ingénieure.',
    getInTouch: 'Me contacter',
    viewExperience: 'Voir l’expérience',
    downloadCv: 'Télécharger le CV',
    currently: 'Actuellement',
    currentRole: 'SustraiLab · Sustrai Studio',
    photoAlt: 'Portrait de Violeta Calvo',
  },
  quote: {
    text: 'Je fais toujours ce que je ne sais pas faire, pour apprendre à le faire.',
    author: 'Pablo Picasso',
  },
  about: {
    eyebrow: 'À propos',
    heading: 'Ma façon de travailler',
    paragraphs: [
      'J’ai commencé dans l’industrie et je suis passée au logiciel en 2015. Aujourd’hui, je crée mes propres applis avec une équipe d’agents d’IA, et je signe mes projets individuels sous le nom de Sustrai Studio. Ce qui m’anime, c’est que chaque personne puisse se consacrer à ce qu’elle sait le mieux donner.',
      'J’aime travailler à distance, avec des objectifs clairs, une culture qui donne de l’autonomie, et grandir avec les personnes avec qui je collabore.',
    ],
    values: [
      { title: 'À distance et en asynchrone', text: 'Des horaires flexibles adaptés à ma vie, avec du temps de concentration protégé.' },
      { title: 'Petites équipes autonomes', text: 'Là où je vois l’impact de mon travail.' },
      { title: 'Culture de l’écrit', text: 'La clé pour rester asynchrone tout en échangeant suffisamment.' },
      { title: 'Grandir ensemble', text: 'Partager idées et feedback pour s’aider à progresser.' },
    ],
  },
  experience: {
    eyebrow: 'Expérience',
    heading: 'Je crée des produits depuis 2015',
    present: 'aujourd’hui',
    current: 'Actuel',
    careerBreak: 'Pause professionnelle',
    breaks: { health: 'Santé et bien-être', family: 'Temps en famille' },
    duration: (m) => {
      const y = Math.floor(m / 12);
      const r = m % 12;
      if (y === 0) return `${r} mois`;
      const years = plural(y, 'an', 'ans');
      return r ? `${years} ${r} mois` : years;
    },
    jobs: {
      sustrailab: {
        role: 'Technology Partner',
        intro:
          'Les applis que je crée en équipe, avec mon associée : de l’idée à l’architecture, au développement et au déploiement, avec un accent sur la simplicité et l’automatisation.',
        bullets: [],
        tags: ['Stratégie produit', 'Architecture', 'SaaS', 'Automatisation', 'Systèmes d’agents d’IA'],
        aiNote: {
          text: 'J’ai conçu l’équipe d’agents d’IA qui construit et relit nos applis.',
          link: 'Mon équipe d’agents ↓',
        },
      },
      studio: {
        role: 'Ma marque',
        intro:
          'Mes projets individuels : des solutions pour des personnes et des groupes proches, et IZARIMA, une appli d’astrologie et de connaissance de soi en préparation. Construits de la même façon.',
        bullets: [],
        tags: [],
      },
      hiboo: {
        role: 'Senior Full Stack Engineer',
        extraTags: ['Architecture hexagonale'],
        intro: 'J’ai rejoint une équipe expérimentée à la hiérarchie horizontale, où chacun avait beaucoup d’autonomie et de responsabilités.',
        bullets: [
          'Migration du backend vers une architecture hexagonale (ports et adaptateurs).',
          'Méthodologie agile maison, inspirée de Shape Up, de Scrum et des idées de Marty Cagan.',
          'Le rôle de Tech Lead dans le trio produit tournait entre nous.',
        ],
      },
      greenly: {
        role: 'Tech Lead · Full Stack Engineer',
        extraTags: ['Architecture'],
        intro:
          'Tech Lead à partir d’août 2022. J’ai eu le plaisir d’accompagner la progression de l’équipe et d’aider à trouver des solutions à un niveau plus élevé qu’auparavant.',
        bullets: [
          'Accompagnement de l’équipe par des 1:1, du feedback technique en revue de PR et la conception des solutions techniques.',
          'Développement et amélioration de fonctionnalités, correction de bugs avec de bonnes pratiques et du code propre.',
          'Création de notre propre méthodologie de travail, inspirée de Scrum et de Shape Up.',
        ],
      },
      flitdesk: {
        role: 'Backend Engineer',
        intro:
          'J’ai beaucoup appris de mes collègues en échangeant, en donnant et en recevant du feedback, et en décidant ensemble de migrer vers une stack plus moderne et un code plus propre.',
        bullets: [
          'Migration du code legacy vers un framework plus moderne et une architecture distribuée adaptée à nos clients.',
          'Développement de nouvelles fonctionnalités et de nouveaux services, et correction de bugs au sein de l’équipe backend.',
          'Passage de Scrum à un Shape Up adapté début 2021.',
        ],
      },
      brozerly: {
        role: 'R&D Full Stack Engineer → Lead Full Stack Engineer',
        extraTags: ['Architecture'],
        intro:
          'Seule développeuse à temps plein pendant les 10 premiers mois, puis seule développeuse et ingénieure web de l’entreprise, en travaillant main dans la main avec le CEO.',
        bullets: [
          'Passage du prototype du CTO à une PWA en production avec Meteor, puis création et publication des apps Android et iOS avec Cordova.',
          'Conception et développement du back-office, avec paiements avancés et remboursements via Stripe.',
          'Également en charge du design graphique, des traductions (FR/EN/ES), d’animations vidéo et du marketing sur les réseaux sociaux.',
        ],
      },
    },
  },
  ai: {
    eyebrow: 'Agents d’IA',
    heading: 'Mon équipe d’agents',
    text: 'Chaque agent a son rôle et l’un d’eux coordonne les autres.',
    steps: [
      { title: 'Penser', text: 'Produit et design.' },
      { title: 'Construire', text: 'Développement et intégration.' },
      { title: 'Soigner', text: 'Tests, relecture de code, accessibilité et sécurité.' },
      { title: 'Veiller', text: 'Erreurs et mise en production.' },
    ],
    problem: { label: 'Le premier', text: 'J’ai commencé avec un agent qui portait les questions entre mes sessions de travail et mon associée, pour ne plus jouer les messagères.' },
    solution: { label: 'Aujourd’hui', text: 'C’est une équipe : ils pensent, construisent, relisent et surveillent les applis.' },
    result: { label: 'Mon rôle', text: 'Je décide de ce qui se fait et de ce qui se publie.' },
    stackLabel: 'Stack',
    stack: ['Claude', 'Relectures automatiques', 'Tâches programmées'],
  },
  work: {
    meta: { title: 'Projets · Violeta Calvo', description: 'Études de cas et projets de Violeta Calvo : automatisation avec l’IA et solutions créées avec Sustrai Studio.' },
    eyebrow: 'Projets',
    heading: 'Quelques-unes de mes créations',
    seeAll: 'Voir tous les projets',
    patentText: 'Un brevet délivré, déposé en 2012, pendant mes années d’ingénieure conception et développement chez Bonopark.',
    caseStudy: 'Étude de cas',
    backHome: 'Retour à l’accueil',
  },
  projects: {
    eyebrow: 'Projets',
    heading: 'Solutions créées avec Sustrai Studio',
    text: 'Sustrai Studio est ma marque pour des solutions sur mesure pour des personnes et des groupes proches, de la première idée à la mise en ligne.',
    backendLabel: 'Backend',
    items: {
      zirkoloretsua: {
        client: 'Compagnie de cirque',
        summary: 'Ses spectacles et un agenda que la compagnie met à jour seule.',
        text: 'En espagnol et en basque, avec ses spectacles et l’agenda des représentations, que la compagnie met à jour seule depuis un espace d’administration avec connexion par code e-mail. Design de Jabugrafik.',
        backend: 'Un petit Worker Cloudflare avec une base D1 pour l’agenda, et un espace d’administration avec connexion par code e-mail (Cloudflare Access) où la compagnie ajoute ses propres événements.',
        imageAlt: 'Page d’accueil du site de Zirkoloretsua',
      },
      laluciernaga: {
        client: 'Groupe de montagne',
        summary: 'Les randonnées, photos et poèmes du groupe, migrés depuis WordPress, avec connexion des membres.',
        text: 'Le groupe réunit ses randonnées, ses photos et ses poèmes, migrés depuis WordPress. Les membres se connectent pour voir les détails, et une personne administratrice valide chaque nouvel accès.',
        backend: 'Cloudflare Workers avec une base D1 et le stockage de fichiers R2, connexion avec Better Auth et un espace pour ajouter les entrées des randonnées. Les photos sont réduites dans le navigateur et le serveur refuse celles de plus de 1 Mo.',
        imageAlt: 'Page d’accueil du site de La Luciérnaga',
      },
    },
  },
  video: {
    eyebrow: 'Animation',
    heading: 'Animation 3D marketing',
    text: 'Réalisée pendant mon stage chez HOFF, en 2014.',
    play: 'Lire la vidéo',
    watchOn: 'Voir sur YouTube',
  },
  roots: {
    eyebrow: 'Racines · 2004 — 2014',
    heading: 'D’abord, dix ans d’ingénierie industrielle',
    text: 'Des éoliennes aux ancrages de vélos et à l’IoT : mes années d’ingénierie avant le logiciel, dont un brevet délivré.',
    items: {
      ulma: {
        role: 'Ingénieure systèmes embarqués IoT (stage)',
        text: 'Application IoT pour piloter et surveiller à distance des machines à laver industrielles, côté appareil et côté poste de travail, pour mon projet de master.',
      },
      hoff: {
        role: 'Ingénieure 3D (stage)',
        text: 'J’ai conçu des moules 3D pour skateboards en bois et réalisé une animation 3D marketing, en travaillant en français.',
      },
      bonopark: {
        role: 'Ingénieure conception et développement',
        text: 'Conception de l’ancrage entre le vélo et la borne du système de vélos en libre-service de Saint-Sébastien. Mes outils VBA pour SolidWorks ont réduit la production de plans 2D d’une journée à environ une heure.',
      },
      gamesa: {
        role: 'Ingénieure support logiciel de contrôle',
        text: 'Co-conception du premier algorithme d’autodiagnostic pour éoliennes et analyse des erreurs du logiciel de contrôle.',
      },
      schneider: {
        role: 'Ingénieure amélioration continue des processus',
        text: 'Pilotage de projets 5S, Lean Manufacturing et 6 Sigma. Mes outils VBA faisaient gagner 2 heures par semaine à chaque manager.',
      },
    },
    patent: { label: 'Co-inventrice · Brevet EP2955092', title: 'Système d’ancrage et de recharge pour vélos électriques de location', url: 'https://patents.google.com/patent/EP2955092B1/fr' },
  },
  education: {
    eyebrow: 'Apprentissages',
    heading: 'Quatre diplômes d’ingénierie',
    items: [
      { years: '2013 — 2014', title: 'Master en ingénierie des systèmes embarqués', school: 'Euskal Herriko Unibertsitatea', award: 'Prix de la meilleure étudiante' },
      { years: '2009 — 2016', title: 'Ingénierie technique des télécommunications — son et image', school: 'Universidad Pública de Navarra' },
      { years: '1999 — 2003', title: 'Ingénierie technique industrielle — électricité', school: 'Universidad Pública de Navarra', award: 'Projet de fin d’études avec mention' },
      { years: '2014 — 2015', title: 'Diplôme en génie électrique (Bac+4)', school: 'Universidad de León', note: 'Nouveau diplôme universitaire après un changement de loi.' },
    ],
  },
  beyond: {
    eyebrow: 'C’est aussi moi',
    languagesTitle: 'Langues',
    languages: [
      { name: 'Espagnol', level: 'Langue maternelle' },
      { name: 'Anglais', level: 'B2 · TOEIC 900' },
      { name: 'Français', level: 'B2 · Professionnel' },
      { name: 'Basque', level: 'B1' },
    ],
    activeTitle: 'Rester active',
    activeText:
      'Quand je ne crée pas de logiciels, rester active est une priorité. Cela me garde en forme, concentrée et pleine d’énergie pour mon fils et pour mon travail.',
    active: ['Pole dance et acrobaties', 'Plongée sous-marine'],
    activeLink: { label: 'Dans Diario de Navarra (en espagnol) : « Pole dance : cela leur a changé la vie »', url: 'https://www.diariodenavarra.es/noticias/deportes/2026/12/10/pole-dance-les-cambio-vida-845316-30.html' },
    communityTitle: 'Éducation et communauté',
    communityText:
      'L’éducation et la communauté comptent beaucoup pour moi. J’ai fait l’instruction en famille, et mon fils va maintenant dans une école alternative d’inspiration Montessori. Ce que je valorise le plus, c’est une éducation qui respecte le rythme de chaque enfant et l’aide à s’écouter, à résoudre les conflits et à collaborer. Je participe aussi à des projets avec d’autres familles.',
    enjoyTitle: 'J’aime aussi',
    enjoy: [
      'Jouer avec mon fils',
      'Apprendre quelque chose de nouveau',
      'Profiter de la nature',
      'Aquarelle et lettering',
      'Chanter et jouer de la guitare',
      'Coudre et tricoter, de temps en temps',
    ],
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Parlons-en.',
    text: 'Une idée de produit, un projet, ou simplement envie d’échanger ? J’aurai plaisir à vous lire.',
  },
  cv: {
    title: 'Violeta Calvo — CV',
    role: 'Ingénierie, produit et technologie',
    profile:
      'Ingénieure avec plus de {total} ans d’expérience, dont plus de {software} dans le logiciel. Je comprends l’ensemble et je fais en sorte que tout s’emboîte, fonctionne et continue de grandir : produit, architecture et développement avec des agents d’IA. J’ai été Tech Lead et je donne le meilleur de moi-même dans de petites équipes autonomes à distance.',
    contact: 'Contact',
    skills: 'Compétences',
    skillList: [
      'TypeScript · JavaScript',
      'Node.js · NestJS · Express',
      'React · Next.js',
      'PostgreSQL · MongoDB',
      'GraphQL · REST',
      'AWS · GCP · Heroku',
      'Architecture hexagonale',
      'Shape Up · Agile',
      'Leadership technique et coaching',
    ],
    languages: 'Langues',
    education: 'Formation',
    educationItems: [
      { title: 'Master en ingénierie des systèmes embarqués', meta: 'UPV/EHU · 2014', award: 'Prix de la meilleure étudiante' },
      { title: 'Diplôme en génie électrique (Bac+4)', meta: 'Universidad de León · 2015' },
      { title: 'Ingénierie technique des télécommunications, son et image', meta: 'UPNA · 2016' },
      { title: 'Ingénierie technique industrielle, électricité', meta: 'UPNA · 2003', award: 'Projet de fin d’études avec mention' },
    ],
    experience: 'Expérience',
    jobs: {
      sustrailab: 'Applis web et SaaS créées en équipe, avec mon associée, avec une équipe d’agents d’IA qui construit et relit.',
      studio: 'Mes projets individuels : des solutions pour des personnes et des groupes proches, et IZARIMA (astrologie et connaissance de soi), en préparation.',
      hiboo:
        'Migration du backend vers une architecture hexagonale ; rôle tournant de Tech Lead dans le trio produit. TypeScript, Node.js, React, PostgreSQL, GraphQL.',
      greenly: 'Tech Lead à partir d’août 2022 : 1:1, revues de PR et conception technique. Node.js, React, PostgreSQL, AWS.',
      flitdesk:
        'Migration du code legacy vers une architecture distribuée moderne et passage de l’équipe à Shape Up. NestJS, GraphQL, MongoDB, GCP.',
      brozerly: 'Seule développeuse : PWA et apps iOS/Android avec Meteor, et back-office avec paiements Stripe.',
    },
    earlierTitle: 'Ingénierie avant le logiciel · 2004 – 2014',
    earlier: [
      { company: 'Bonopark', role: 'Ingénieure conception et développement', years: '2011 – 2013' },
      { company: 'Matis Hispania pour Gamesa', role: 'Ingénieure support logiciel de contrôle', years: '2007 – 2009' },
      { company: 'Schneider Electric', role: 'Ingénieure amélioration continue', years: '2004 – 2007' },
      { company: 'Stages', role: 'ULMA Embedded Solutions · HOFF distribution', years: '2014' },
    ],
    projectsTitle: 'Projets · Sustrai Studio',
    projects: {
      zirkoloretsua: 'Solution pour une compagnie de cirque (ES/EU), avec un agenda géré par la compagnie. Next.js, Cloudflare Workers, D1.',
      laluciernaga: 'Solution pour un groupe de montagne, migrée depuis WordPress, avec accès membres. Astro, Cloudflare, Better Auth.',
    },
    beyondTitle: 'En dehors du travail',
    beyond:
      'Pole dance et acrobaties, plongée, aquarelle et guitare. Engagée dans des projets d’éducation et de communauté avec d’autres familles.',
  },
  notFound: {
    title: 'Page introuvable · Violeta Calvo',
    heading: 'Cette page n’existe pas',
    text: 'Le lien est peut-être ancien ou mal saisi.',
    toHome: 'Je vous ramène à l’accueil dans {n} secondes.',
    toBack: 'Je vous ramène à la page précédente dans {n} secondes.',
    goHome: 'Aller à l’accueil',
    goBack: 'Revenir en arrière',
  },
};
