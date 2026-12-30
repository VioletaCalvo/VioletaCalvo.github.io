// Texts of the home page that no other page uses.
import type { EarlierId, JobId, Lang } from '../data/cv';

export interface HomeText {
  nav: { apps: string; how: string };
  viewApps: string;
  how: { title: string; text: string; link: string; motto: string };
  apps: {
    title: string;
    screenAlt: (name: string) => string;
    ordua: string;
    dokulan: string;
    aldeko: string;
    izarima: string;
    inProgress: string;
  };
  solutions: { title: string; siteAlt: (name: string) => string; zirkoloretsua: string; laluciernaga: string };
  software: string;
  industrial: string;
  jobs: Record<JobId, { role: string; text: string }>;
  earlier: Record<EarlierId, string>;
  also: { text: string; newsLink: string; languages: string; pole: string; poleAlt: string; diving: string; divingAlt: string };
  cvLink: string;
}

export const home: Record<Lang, HomeText> = {
  es: {
    nav: { apps: 'Apps', how: 'Cómo trabajo' },
    viewApps: 'Ver mis apps',
    how: {
      title: 'Cómo trabajo',
      text: 'He diseñado mi propio equipo de agentes de IA: defino su arquitectura, les enseño mi criterio, guío y decido.',
      link: 'Ver mi equipo de agentes',
      motto:
        'Me mueve que cada persona pueda dedicarse a lo que mejor sabe dar. En remoto, con equipos pequeños y aprendiendo juntos.',
    },
    apps: {
      title: 'Las apps que creo',
      screenAlt: (name) => `Pantalla de ${name} en el móvil`,
      ordua: 'Reservas de clases y citas a medida de cada centro.',
      dokulan: 'Gestión de contratos y documentos de compañías y asociaciones.',
      aldeko: 'Productores, tiendas, mercados y ferias cerca de ti.',
      izarima: 'Un atlas de tu cielo: astrología y autoconocimiento.',
      inProgress: 'App en preparación',
    },
    solutions: {
      title: 'Soluciones a medida',
      siteAlt: (name) => `Portada de la web de ${name}`,
      zirkoloretsua: 'He desarrollado su web en castellano y euskera, con una agenda que la compañía actualiza sola.',
      laluciernaga: 'He pasado su web desde WordPress a una nueva, con acceso privado para los miembros del grupo.',
    },
    software: 'Productos digitales · Software',
    industrial: 'Ingeniería industrial',
    jobs: {
      sustrailab: {
        role: 'Technology Partner',
        text: 'Las apps que creo en equipo, con mi socia: de la idea a la arquitectura, el desarrollo y el despliegue, con foco en la simplicidad y la automatización.',
      },
      studio: {
        role: 'Mi marca',
        text: 'Mis proyectos propios, entre ellos Izarima, una app de astrología y autoconocimiento en preparación.',
      },
      hiboo: {
        role: 'Senior Full Stack Engineer',
        text: 'Parte de un equipo autónomo y horizontal que hacía crecer el producto, sobre todo en backend y también en frontend, turnándonos como tech lead.',
      },
      greenly: {
        role: 'Tech Lead · Full Stack Engineer',
        text: 'Tech Lead desde agosto de 2022, acompañando al equipo en su crecimiento.',
      },
      flitdesk: { role: 'Backend Engineer', text: 'Decidimos juntos migrar a un stack más moderno y a un código más limpio.' },
      brozerly: {
        role: 'R&D Full Stack Engineer → Lead Full Stack Engineer',
        text: 'Única desarrolladora de la empresa: web, apps de iOS y Android, y pagos.',
      },
    },
    earlier: {
      ulma: 'Aplicación IoT para controlar lavadoras industriales en remoto.',
      hoff: 'Moldes 3D para skateboards y una animación 3D de marketing.',
      bonopark: 'Anclaje de la bicicleta pública de San Sebastián.',
      gamesa: 'Primer algoritmo de autodiagnóstico para aerogeneradores, codiseñado.',
      schneider: 'Mejora continua y herramientas VBA para los responsables.',
    },
    also: {
      text: 'Pole dance, buceo, acuarela y lettering. Maternidad y educación consciente: me importa un acompañamiento que respete los ritmos y a cada ser en su totalidad.',
      newsLink: 'En Diario de Navarra: «Pole dance: les cambió la vida»',
      languages: 'Castellano nativo · Inglés B2 · Francés B2 · Euskera B1',
      pole: 'Pole',
      poleAlt: 'Violeta en una figura de pole dance',
      diving: 'Buceo, 20 m',
      divingAlt: 'Violeta buceando, con el puño en alto',
    },
    cvLink: 'CV en PDF',
  },
  en: {
    nav: { apps: 'Apps', how: 'How I work' },
    viewApps: 'See my apps',
    how: {
      title: 'How I work',
      text: 'I have designed my own team of AI agents: I define its architecture, teach them my judgement, guide and decide.',
      link: 'Meet my team of agents',
      motto:
        'What drives me is that each person can spend their time on what they give best. Remote, in small teams and learning together.',
    },
    apps: {
      title: 'The apps I build',
      screenAlt: (name) => `${name} on a phone`,
      ordua: 'Class and appointment booking, tailored to each centre.',
      dokulan: 'Contract and document management for companies and associations.',
      aldeko: 'Producers, shops, markets and fairs near you.',
      izarima: 'An atlas of your sky: astrology and self-knowledge.',
      inProgress: 'App in the making',
    },
    solutions: {
      title: 'Tailored solutions',
      siteAlt: (name) => `Home page of the ${name} website`,
      zirkoloretsua: 'I developed their website in Spanish and Basque, with an agenda the company updates on its own.',
      laluciernaga: 'I moved their website from WordPress to a new one, with private access for the group members.',
    },
    software: 'Digital products · Software',
    industrial: 'Industrial engineering',
    jobs: {
      sustrailab: {
        role: 'Technology Partner',
        text: 'The apps I build as a team, with my business partner: from the idea to architecture, development and deployment, focused on simplicity and automation.',
      },
      studio: {
        role: 'My brand',
        text: 'My own projects, among them Izarima, an astrology and self-knowledge app in the making.',
      },
      hiboo: {
        role: 'Senior Full Stack Engineer',
        text: 'Part of an autonomous, flat team that grew the product, mostly on the backend and also on the frontend, taking turns as tech lead.',
      },
      greenly: {
        role: 'Tech Lead · Full Stack Engineer',
        text: 'Tech Lead from August 2022, supporting the team as it grew.',
      },
      flitdesk: { role: 'Backend Engineer', text: 'Together we decided to move to a more modern stack and cleaner code.' },
      brozerly: {
        role: 'R&D Full Stack Engineer → Lead Full Stack Engineer',
        text: 'The company’s only developer: web, iOS and Android apps, and payments.',
      },
    },
    earlier: {
      ulma: 'IoT application to control industrial washing machines remotely.',
      hoff: '3D moulds for skateboards and a 3D marketing animation.',
      bonopark: 'Docking system for the public bikes of San Sebastián.',
      gamesa: 'First self-diagnosis algorithm for wind turbines, co-designed.',
      schneider: 'Continuous improvement and VBA tools for team managers.',
    },
    also: {
      text: 'Pole dance, scuba diving, watercolours and lettering. Motherhood and conscious education: I care about accompanying in a way that respects each pace and each being as a whole.',
      newsLink: 'In Diario de Navarra (in Spanish): “Pole dance: it changed their lives”',
      languages: 'Spanish native · English B2 · French B2 · Basque B1',
      pole: 'Pole',
      poleAlt: 'Violeta in a pole dance move',
      diving: 'Diving, 20 m',
      divingAlt: 'Violeta scuba diving, raising a fist',
    },
    cvLink: 'CV (PDF)',
  },
  fr: {
    nav: { apps: 'Apps', how: 'Ma façon de travailler' },
    viewApps: 'Voir mes apps',
    how: {
      title: 'Ma façon de travailler',
      text: 'J’ai conçu ma propre équipe d’agents d’IA : je définis son architecture, je leur transmets mes critères, je les guide et je décide.',
      link: 'Voir mon équipe d’agents',
      motto:
        'Ce qui me motive, c’est que chaque personne puisse se consacrer à ce qu’elle sait le mieux donner. À distance, en petites équipes et en apprenant ensemble.',
    },
    apps: {
      title: 'Les apps que je crée',
      screenAlt: (name) => `Écran de ${name} sur mobile`,
      ordua: 'Réservation de cours et de rendez-vous, adaptée à chaque centre.',
      dokulan: 'Gestion des contrats et documents de compagnies et d’associations.',
      aldeko: 'Producteurs, commerces, marchés et foires près de chez vous.',
      izarima: 'Un atlas de votre ciel : astrologie et connaissance de soi.',
      inProgress: 'App en préparation',
    },
    solutions: {
      title: 'Solutions sur mesure',
      siteAlt: (name) => `Page d’accueil du site de ${name}`,
      zirkoloretsua: 'J’ai développé leur site en espagnol et en basque, avec un agenda que la compagnie met à jour elle-même.',
      laluciernaga: 'J’ai fait passer leur site de WordPress à un nouveau, avec un accès privé pour les membres du groupe.',
    },
    software: 'Produits numériques · Logiciel',
    industrial: 'Ingénierie industrielle',
    jobs: {
      sustrailab: {
        role: 'Technology Partner',
        text: 'Les apps que je crée en équipe, avec mon associée : de l’idée à l’architecture, au développement et au déploiement, en privilégiant la simplicité et l’automatisation.',
      },
      studio: {
        role: 'Ma marque',
        text: 'Mes projets personnels, dont Izarima, une app d’astrologie et de connaissance de soi en préparation.',
      },
      hiboo: {
        role: 'Senior Full Stack Engineer',
        text: 'Membre d’une équipe autonome et horizontale qui faisait grandir le produit, surtout côté backend et aussi frontend, avec un rôle de tech lead tournant.',
      },
      greenly: {
        role: 'Tech Lead · Full Stack Engineer',
        text: 'Tech Lead à partir d’août 2022, en accompagnant l’équipe dans sa croissance.',
      },
      flitdesk: { role: 'Backend Engineer', text: 'Nous avons décidé ensemble de migrer vers une stack plus moderne et un code plus propre.' },
      brozerly: {
        role: 'R&D Full Stack Engineer → Lead Full Stack Engineer',
        text: 'Seule développeuse de l’entreprise : web, apps iOS et Android, et paiements.',
      },
    },
    earlier: {
      ulma: 'Application IoT pour piloter à distance des lave-linge industriels.',
      hoff: 'Moules 3D pour des skateboards et une animation 3D de marketing.',
      bonopark: 'Système d’ancrage des vélos en libre-service de Saint-Sébastien.',
      gamesa: 'Premier algorithme d’autodiagnostic pour éoliennes, co-conçu.',
      schneider: 'Amélioration continue et outils VBA pour les responsables.',
    },
    also: {
      text: 'Pole dance, plongée, aquarelle et lettering. Maternité et éducation consciente : je tiens à un accompagnement qui respecte les rythmes et chaque être dans sa globalité.',
      newsLink: 'Dans Diario de Navarra (en espagnol) : « Pole dance : cela leur a changé la vie »',
      languages: 'Espagnol langue maternelle · Anglais B2 · Français B2 · Basque B1',
      pole: 'Pole',
      poleAlt: 'Violeta dans une figure de pole dance',
      diving: 'Plongée, 20 m',
      divingAlt: 'Violeta en plongée, le poing levé',
    },
    cvLink: 'CV en PDF',
  },
};
