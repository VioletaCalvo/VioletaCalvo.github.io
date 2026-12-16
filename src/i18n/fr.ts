import type { Content } from './en';

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const fr: Content = {
  meta: {
    title: 'Violeta Calvo · Ingénieure Full Stack & Technology Partner',
    description:
      'Violeta Calvo conçoit et développe des applications web de bout en bout, avec plus de {software} ans dans le logiciel et plus de {total} ans comme ingénieure.',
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
    tagline: 'Ingénieure Full Stack',
    about: 'À propos',
    experience: 'Expérience',
    work: 'Réalisations',
    roots: 'Racines',
    education: 'Formation',
    beyond: 'En dehors du travail',
    contact: 'Me contacter',
  },
  hero: {
    role: 'Ingénieure Full Stack & Technology Partner',
    lead: 'Je conçois et développe des applications web de bout en bout : de l’idée produit à l’architecture, au développement et au déploiement. Plus de {software} ans dans le logiciel, plus de {total} ans comme ingénieure.',
    getInTouch: 'Me contacter',
    viewExperience: 'Voir l’expérience',
    downloadCv: 'Télécharger le CV',
    currently: 'Actuellement',
    currentRole: 'Technology Partner · SustraiLab',
    photoAlt: 'Portrait de Violeta Calvo',
  },
  quote: {
    text: 'Je fais toujours ce que je ne sais pas faire, pour apprendre à le faire.',
    author: 'Pablo Picasso',
  },
  about: {
    eyebrow: 'À propos',
    heading: 'Ce que je peux apprendre compte plus que ce que je sais déjà.',
    paragraphs: [
      'Je suis ingénieure depuis plus de {total} ans, et ingénieure logiciel depuis plus de {software} ans. J’ai commencé dans l’industrie — éoliennes, vélos en libre-service, IoT, et un brevet au passage — avant de passer au logiciel en 2015. Depuis, je crée des applications full stack et je participe à toutes les phases du développement, comme Full Stack Engineer, Backend Engineer et Tech Lead.',
      'Aujourd’hui, je suis Technology Partner chez SustraiLab, où je transforme des idées en produits de bout en bout. Je donne le meilleur de moi-même en télétravail, dans de petites équipes autonomes où je vois l’impact de ce que je construis, où j’échange des idées avec mes collègues et où nous grandissons ensemble.',
      'J’apprécie la flexibilité et la communication asynchrone : elles me permettent d’adapter mon travail à ma vie tout en protégeant le temps de concentration dont j’ai besoin pour bien travailler. Et je crois qu’avec une vraie culture de l’écrit, une équipe à distance peut rester asynchrone tout en restant assez proche pour s’aider à grandir.',
    ],
    values: [
      { title: 'À distance et en asynchrone', text: 'Des horaires flexibles adaptés à ma vie, avec du temps de concentration protégé.' },
      { title: 'Petites équipes autonomes', text: 'Des startups où je vois l’impact de mon travail.' },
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
          'Je transforme des idées produit en produits numériques qui fonctionnent, de la stratégie produit à l’architecture, au développement et au déploiement. Je crée des applications web modernes et des produits SaaS en misant sur la simplicité, l’automatisation et les workflows assistés par l’IA.',
        bullets: [],
        tags: ['Stratégie produit', 'Architecture', 'SaaS', 'Automatisation', 'Workflows assistés par l’IA'],
        aiNote: {
          text: 'J’ai créé une boucle asynchrone d’agents qui supprime le relais manuel entre mes sessions de code et mon associée.',
          link: 'Async Partner Loop ↓',
        },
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
    eyebrow: 'IA & automatisation',
    heading: 'Async Partner Loop',
    text: 'Une boucle de questions et réponses entre mes sessions de code et mon associée, sans relais manuel.',
    steps: [
      { title: 'Demander', text: 'Chaque session de code ajoute des questions à une page partagée.' },
      { title: 'Répondre', text: 'Mon associée répond quand elle peut, depuis son téléphone ou à la voix.' },
      { title: 'Prévenir', text: 'Un appui sur « prévenir » et je reçois les réponses.' },
      { title: 'Agir', text: 'Un agent lancé toutes les heures les lit et poursuit le travail.' },
    ],
    problem: {
      label: 'Problème',
      text: 'J’étais le relais humain : je récupérais les questions de chaque session de code, je les envoyais à mon associée, je rassemblais ses réponses et je les recollais dans l’IA.',
    },
    solution: {
      label: 'Solution',
      text: 'Une page web partagée sur une base de données en temps réel. Les questions arrivent groupées par projet et par lot. Les réponses s’enregistrent toutes seules en brouillon et se synchronisent en direct. Un agent lancé toutes les heures envoie les nouvelles questions, lit les réponses et agit dessus sans que j’intervienne.',
    },
    result: {
      label: 'Résultat',
      text: 'Mon associée répond quand elle le peut, à son rythme, et je suis prévenue d’un seul appui, ce qui me permet de rester en concentration profonde au lieu de changer de contexte. Plus de relais manuel, plus de réponses à courir après : la boucle question, réponse et action tourne toute seule. Je l’ai automatisée dès le premier jour, parce que relayer l’information à la main est un « design smell », et une ingénieure doit le traiter comme tel.',
    },
    stackLabel: 'Stack',
    stack: ['Claude', 'Base de données en temps réel', 'Exécutions planifiées d’agents', 'Dictée vocale'],
  },
  work: {
    meta: { title: 'Réalisations · Violeta Calvo', description: 'Études de cas et sites de Violeta Calvo : automatisation avec l’IA et sites créés avec Sustrai Studio.' },
    eyebrow: 'Réalisations',
    heading: 'Quelques-unes de mes créations',
    seeAll: 'Voir toutes les réalisations',
    patentText: 'Un brevet délivré, déposé en 2012, pendant mes années d’ingénieure conception et développement chez Bonopark.',
    caseStudy: 'Étude de cas',
    backHome: 'Retour à l’accueil',
  },
  projects: {
    eyebrow: 'Projets',
    heading: 'Sites créés avec Sustrai Studio',
    text: 'Sustrai Studio est ma marque pour les sites de personnes et de groupes proches, de la première idée à la mise en ligne.',
    backendLabel: 'Backend',
    items: {
      zirkoloretsua: {
        client: 'Compagnie de cirque',
        summary: 'Un site avec ses spectacles et un agenda que la compagnie met à jour seule.',
        text: 'Un site en espagnol et en basque avec ses spectacles et l’agenda des représentations, que la compagnie met à jour seule depuis un espace d’administration avec connexion par code e-mail. Design de Jabugrafik.',
        backend: 'Un petit Worker Cloudflare avec une base D1 pour l’agenda, et un espace d’administration avec connexion par code e-mail (Cloudflare Access) où la compagnie ajoute ses propres événements.',
        imageAlt: 'Page d’accueil du site de Zirkoloretsua',
      },
      laluciernaga: {
        client: 'Groupe de montagne',
        summary: 'Les randonnées, photos et poèmes du groupe, migrés depuis WordPress, avec connexion des membres.',
        text: 'Le site du groupe avec ses randonnées, ses photos et ses poèmes, migré depuis WordPress. Les membres se connectent pour voir les détails, et une personne administratrice valide chaque nouvel accès.',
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
    eyebrow: 'Formation',
    heading: 'Quatre diplômes d’ingénierie',
    items: [
      { years: '2013 — 2014', title: 'Master en ingénierie des systèmes embarqués', school: 'Euskal Herriko Unibertsitatea', award: 'Prix de la meilleure étudiante' },
      { years: '2009 — 2016', title: 'Ingénierie technique des télécommunications — son et image', school: 'Universidad Pública de Navarra' },
      { years: '1999 — 2003', title: 'Ingénierie technique industrielle — électricité', school: 'Universidad Pública de Navarra', award: 'Projet de fin d’études avec mention' },
      { years: '2014 — 2015', title: 'Diplôme en génie électrique (Bac+4)', school: 'Universidad de León', note: 'Nouveau diplôme universitaire après un changement de loi.' },
    ],
  },
  beyond: {
    eyebrow: 'Un peu plus sur moi',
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
    role: 'Ingénieure Full Stack & Technology Partner',
    profile:
      'Ingénieure avec plus de {total} ans d’expérience, dont plus de {software} dans le logiciel. Je conçois et développe des applications web de bout en bout : de l’idée produit à l’architecture, au développement et au déploiement. Ancienne Tech Lead, je donne le meilleur de moi-même dans de petites équipes autonomes, en télétravail.',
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
      sustrailab:
        'Je transforme des idées produit en applications web et SaaS de bout en bout, en misant sur la simplicité, l’automatisation et les workflows assistés par l’IA.',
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
      zirkoloretsua: 'Site d’une compagnie de cirque (ES/EU) avec un agenda géré par la compagnie. Next.js, Cloudflare Workers, D1.',
      laluciernaga: 'Site d’un groupe de montagne migré depuis WordPress, avec accès membres. Astro, Cloudflare, Better Auth.',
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
