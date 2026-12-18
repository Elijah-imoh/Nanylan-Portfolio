export type Language = 'en' | 'fr' | 'es';

export interface LocalizedProject {
  title: string;
  category: string;
  description: string;
  extendedDescription: string;
  thumbnailAlt: string;
  deliverables: string[];
}

export interface TranslationBundle {
  meta: {
    pageTitle: string;
  };
  nav: {
    home: string;
    resume: string;
    work: string;
    openMenu: string;
    closeMenu: string;
    activeLabel: string;
  };
  hero: {
    professionalTitle: string;
    experienceLabel: string;
    locationLabel: string;
    headline: string;
    rotatingTitles: string[];
    intro: string;
    exploreCta: string;
    bookCallCta: string;
  };
  clock: {
    cityLabel: string;
    timezoneAbbr: string;
  };
  languageNames: Record<Language, string>;
  works: {
    archiveLabel: string;
    heading: string;
    subheading: string;
    projectLabel: string;
    deliverablesLabel: string;
    viewStill: string;
    playReel: string;
    fullProject: string;
    closeModal: string;
    projects: Record<string, LocalizedProject>;
  };
  bookModal: {
    kicker: string;
    title: string;
    subtitle: string;
    closeLabel: string;
    requestPrepared: string;
    thankYouPrefix: string;
    thankYouSuffix: string;
    thankYouMid: string;
    openEmailDraft: string;
    done: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    focusLabel: string;
    dateLabel: string;
    briefLabel: string;
    briefPlaceholder: string;
    submitCta: string;
    copyEmail: string;
    copied: string;
    call: string;
    disciplines: string[];
  };
  footer: {
    directContact: string;
    channels: string;
    copyright: string;
    backToTop: string;
  };
}

export const translations: Record<Language, TranslationBundle> = {
  en: {
    meta: {
      pageTitle: 'NANYLAN — Multimedia Specialist | Film, Broadcast & Aerial',
    },
    nav: {
      home: 'Home',
      resume: 'Resume',
      work: 'Work',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      activeLabel: 'Active',
    },
    hero: {
      professionalTitle: 'Multimedia Specialist',
      experienceLabel: '8+ Years Experience',
      locationLabel: 'Film · Broadcast · Aerial · Digital',
      headline: 'MULTIMEDIA SPECIALIST.',
      rotatingTitles: [
        'Media Specialist',
        'Video Editor',
        'Drone Pilot',
        'Broadcast Specialist',
        'Visual Storyteller',
        'Digital Content Creator',
      ],
      intro:
        'Creating compelling visual experiences through storytelling, technology and creativity.',
      exploreCta: 'EXPLORE MY WORK',
      bookCallCta: 'Book a Call',
    },
    clock: {
      cityLabel: 'Lagos, Nigeria',
      timezoneAbbr: 'WAT',
    },
    languageNames: {
      en: 'English',
      fr: 'Français',
      es: 'Español',
    },
    works: {
      archiveLabel: 'Portfolio Archive',
      heading: 'SELECTED WORKS.',
      subheading: 'A collection of creative projects, visual stories and experiences.',
      projectLabel: 'Project',
      deliverablesLabel: 'Deliverables',
      viewStill: 'View Still',
      playReel: 'Play Reel',
      fullProject: 'Full Project',
      closeModal: 'Close project detail',
      projects: {
        'video-production': {
          title: 'Video Production',
          category: 'Film & Video',
          description:
            'Placeholder project showcasing narrative cinematography, multi-camera directing, and color-graded editorial finishing.',
          extendedDescription:
            'Placeholder case study for end-to-end film and commercial video production. Covers pre-production storyboarding, cinema camera operation, lighting design, offline/online editing, and sound mixing. Replace this copy and attach your final project reel.',
          thumbnailAlt:
            'Cinematographer operating a motorized cinema camera gimbal inside an architectural interior',
          deliverables: [
            'Direction & Cinematography',
            '4K Offline & Online Edit',
            'Color Grading',
          ],
        },
        'live-broadcast': {
          title: 'Live Broadcast',
          category: 'Broadcasting & Streaming',
          description:
            'Placeholder project highlighting multi-camera live switching, master control room operations, and real-time broadcast streaming.',
          extendedDescription:
            'Placeholder case study representing multi-camera live television and digital broadcast operations. Includes signal routing, live vision mixing, lower-third graphics integration, and redundant low-latency streaming workflows.',
          thumbnailAlt:
            'Master control room and live broadcast switcher console surrounded by multi-view monitors',
          deliverables: ['MCR Operations', 'Multi-Cam Switching', 'Live Stream Encoding'],
        },
        'aerial-perspectives': {
          title: 'Aerial Perspectives',
          category: 'Drone Cinematography',
          description:
            'Placeholder project featuring stabilized aerial cinematography, sweeping coastal flight paths, and high-altitude visual storytelling.',
          extendedDescription:
            'Placeholder case study for licensed drone piloting and aerial cinematography. Demonstrates precision flight choreography, natural golden-hour exposure control, and seamless integration of aerial plates into documentary narratives.',
          thumbnailAlt: 'Aerial drone photograph of misty basalt sea cliffs at golden hour',
          deliverables: [
            'Aerial Piloting',
            'Flight Planning & Safety',
            'RAW Aerial Grading',
          ],
        },
        'digital-stories': {
          title: 'Digital Stories',
          category: 'Social Media & Content Creation',
          description:
            'Placeholder project built for multi-platform digital storytelling across YouTube, television promos, and high-retention social formats.',
          extendedDescription:
            'Placeholder case study for cross-platform digital content creation and audience optimization. Combines studio lighting, concise pacing, platform-native framing, and analytics-driven iteration to maximize watch time and reach.',
          thumbnailAlt:
            'Minimalist content creation studio with mirrorless camera, softbox light, and grading console',
          deliverables: ['Content Strategy', 'Multi-Aspect Delivery', 'Audience Analytics'],
        },
      },
    },
    bookModal: {
      kicker: 'NANYLAN · Consultation',
      title: 'Book a Call',
      subtitle:
        'Schedule a discovery call for film production, live broadcast operations, drone cinematography, or digital storytelling.',
      closeLabel: 'Close booking modal',
      requestPrepared: 'Request Prepared',
      thankYouPrefix: 'Thank you',
      thankYouMid: 'Your call inquiry for',
      thankYouSuffix:
        'has been logged. You can also send it directly via your email client below.',
      openEmailDraft: 'Open Email Draft',
      done: 'Done',
      nameLabel: 'Your Name',
      namePlaceholder: 'Alex Morgan',
      emailLabel: 'Email Address',
      emailPlaceholder: 'alex@studio.com',
      focusLabel: 'Project Focus',
      dateLabel: 'Preferred Date',
      briefLabel: 'Brief / Timeline',
      briefPlaceholder:
        'Share production dates, deliverables, or broadcast requirements...',
      submitCta: 'Request Call',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      call: 'Call',
      disciplines: [
        'Video Production',
        'Live Broadcast & Streaming',
        'Drone Cinematography',
        'Graphics & Motion Design',
        'Digital Content & Social',
      ],
    },
    footer: {
      directContact: 'Direct contact',
      channels: 'Channels',
      copyright: `© ${new Date().getFullYear()} NANYLAN. All rights reserved.`,
      backToTop: 'Back to top',
    },
  },
  fr: {
    meta: {
      pageTitle: 'NANYLAN — Spécialiste Multimédia | Cinéma, Diffusion & Aérien',
    },
    nav: {
      home: 'Accueil',
      resume: 'CV',
      work: 'Projets',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      activeLabel: 'Actif',
    },
    hero: {
      professionalTitle: 'Spécialiste Multimédia',
      experienceLabel: "8+ Ans d'Expérience",
      locationLabel: 'Cinéma · Diffusion · Aérien · Digital',
      headline: 'SPÉCIALISTE MULTIMÉDIA.',
      rotatingTitles: [
        'Spécialiste Médias',
        'Monteur Vidéo',
        'Pilote de Drone',
        'Spécialiste Diffusion',
        'Conteur Visuel',
        'Créateur de Contenu Digital',
      ],
      intro:
        'Créer des expériences visuelles captivantes grâce à la narration, la technologie et la créativité.',
      exploreCta: 'DÉCOUVRIR MON TRAVAIL',
      bookCallCta: 'Réserver un Appel',
    },
    clock: {
      cityLabel: 'Lagos, Nigéria',
      timezoneAbbr: 'WAT',
    },
    languageNames: {
      en: 'English',
      fr: 'Français',
      es: 'Español',
    },
    works: {
      archiveLabel: 'Archives du Portfolio',
      heading: 'PROJETS SÉLECTIONNÉS.',
      subheading:
        "Une collection de projets créatifs, d'histoires visuelles et d'expériences.",
      projectLabel: 'Projet',
      deliverablesLabel: 'Livrables',
      viewStill: 'Voir Image',
      playReel: 'Lire la Vidéo',
      fullProject: 'Projet Complet',
      closeModal: 'Fermer le détail du projet',
      projects: {
        'video-production': {
          title: 'Production Vidéo',
          category: 'Cinéma & Vidéo',
          description:
            'Projet de démonstration présentant la direction photo narrative, la réalisation multi-caméras et l’étalonnage éditorial.',
          extendedDescription:
            'Étude de cas de production cinématographique et commerciale de bout en bout : storyboard, prise de vue caméra cinéma, éclairage, montage offline/online et mixage audio.',
          thumbnailAlt:
            'Directeur de la photographie manipulant un stabilisateur motorisé dans un intérieur architectural',
          deliverables: [
            'Réalisation & Cinématographie',
            'Montage 4K Offline & Online',
            'Étalonnage Couleur',
          ],
        },
        'live-broadcast': {
          title: 'Diffusion en Direct',
          category: 'Télévision & Streaming',
          description:
            'Projet mettant en avant la commutation multi-caméras en direct, les opérations en régie finale (MCR) et la diffusion temps réel.',
          extendedDescription:
            'Étude de cas de diffusion télévisuelle et numérique en direct : routage des signaux, mélange vidéo en direct, intégration graphique et flux redondants à faible latence.',
          thumbnailAlt:
            'Régie de diffusion en direct et console de commutation entourée de moniteurs multi-vues',
          deliverables: [
            'Opérations MCR',
            'Commutation Multi-Caméras',
            'Encodage Flux Direct',
          ],
        },
        'aerial-perspectives': {
          title: 'Perspectives Aériennes',
          category: 'Cinématographie par Drone',
          description:
            'Projet illustrant la captation aérienne stabilisée, les trajectoires côtières et la narration visuelle en haute altitude.',
          extendedDescription:
            'Étude de cas de pilotage de drone certifié et de cinématographie aérienne : chorégraphie de vol précise, exposition à l’heure dorée et intégration narrative.',
          thumbnailAlt:
            'Photographie aérienne par drone de falaises basaltiques embrumées à l’heure dorée',
          deliverables: [
            'Pilotage Aérien',
            'Planification & Sécurité de Vol',
            'Étalonnage RAW Aérien',
          ],
        },
        'digital-stories': {
          title: 'Histoires Digitales',
          category: 'Réseaux Sociaux & Création de Contenu',
          description:
            'Projet conçu pour la narration numérique multi-plateformes sur YouTube, les bandes-annonces TV et les formats sociaux.',
          extendedDescription:
            'Étude de cas dédiée à la création de contenu multi-plateformes et à l’optimisation de l’audience, alliant éclairage studio, rythme éditorial et analyse de performance.',
          thumbnailAlt:
            'Studio minimaliste de création de contenu avec boîtier hybride, boîte à lumière et console d’étalonnage',
          deliverables: [
            'Stratégie de Contenu',
            'Formats Multi-Ratios',
            'Analyse de Performance',
          ],
        },
      },
    },
    bookModal: {
      kicker: 'NANYLAN · Consultation',
      title: 'Réserver un Appel',
      subtitle:
        'Planifiez un appel découverte pour vos projets de production vidéo, diffusion en direct, captation par drone ou narration digitale.',
      closeLabel: 'Fermer la fenêtre de réservation',
      requestPrepared: 'Demande Préparée',
      thankYouPrefix: 'Merci',
      thankYouMid: 'Votre demande pour',
      thankYouSuffix:
        'a été enregistrée. Vous pouvez également l’envoyer directement via votre messagerie ci-dessous.',
      openEmailDraft: 'Ouvrir le Brouillon Email',
      done: 'Terminer',
      nameLabel: 'Votre Nom',
      namePlaceholder: 'Alex Morgan',
      emailLabel: 'Adresse Email',
      emailPlaceholder: 'alex@studio.com',
      focusLabel: 'Domaine du Projet',
      dateLabel: 'Date Souhaitée',
      briefLabel: 'Brief / Calendrier',
      briefPlaceholder:
        'Indiquez vos dates de production, livrables ou besoins de diffusion...',
      submitCta: 'Demander un Appel',
      copyEmail: 'Copier l’Email',
      copied: 'Copié',
      call: 'Appeler',
      disciplines: [
        'Production Vidéo',
        'Diffusion en Direct & Streaming',
        'Cinématographie par Drone',
        'Graphisme & Motion Design',
        'Contenu Digital & Social',
      ],
    },
    footer: {
      directContact: 'Contact direct',
      channels: 'Réseaux',
      copyright: `© ${new Date().getFullYear()} NANYLAN. Tous droits réservés.`,
      backToTop: 'Haut de page',
    },
  },
  es: {
    meta: {
      pageTitle: 'NANYLAN — Especialista Multimedia | Cine, Emisión y Aéreo',
    },
    nav: {
      home: 'Inicio',
      resume: 'Currículum',
      work: 'Trabajo',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      activeLabel: 'Activo',
    },
    hero: {
      professionalTitle: 'Especialista Multimedia',
      experienceLabel: '8+ Años de Experiencia',
      locationLabel: 'Cine · Emisión · Aéreo · Digital',
      headline: 'ESPECIALISTA MULTIMEDIA.',
      rotatingTitles: [
        'Especialista en Medios',
        'Editor de Video',
        'Piloto de Dron',
        'Especialista en Emisión',
        'Narrador Visual',
        'Creador de Contenido Digital',
      ],
      intro:
        'Creando experiencias visuales cautivadoras a través de la narrativa, la tecnología y la creatividad.',
      exploreCta: 'EXPLORAR MI TRABAJO',
      bookCallCta: 'Reservar una Llamada',
    },
    clock: {
      cityLabel: 'Lagos, Nigeria',
      timezoneAbbr: 'WAT',
    },
    languageNames: {
      en: 'English',
      fr: 'Français',
      es: 'Español',
    },
    works: {
      archiveLabel: 'Archivo de Portafolio',
      heading: 'TRABAJOS SELECCIONADOS.',
      subheading:
        'Una colección de proyectos creativos, historias visuales y experiencias.',
      projectLabel: 'Proyecto',
      deliverablesLabel: 'Entregables',
      viewStill: 'Ver Imagen',
      playReel: 'Reproducir Video',
      fullProject: 'Proyecto Completo',
      closeModal: 'Cerrar detalle del proyecto',
      projects: {
        'video-production': {
          title: 'Producción de Video',
          category: 'Cine y Video',
          description:
            'Proyecto de muestra que presenta cinematografía narrativa, dirección multicámara y acabado editorial con corrección de color.',
          extendedDescription:
            'Caso de estudio integral de producción cinematográfica y comercial: guion gráfico, operación de cámara de cine, diseño de iluminación, edición offline/online y mezcla de sonido.',
          thumbnailAlt:
            'Director de fotografía operando un estabilizador motorizado de cámara de cine en un interior arquitectónico',
          deliverables: [
            'Dirección y Cinematografía',
            'Edición 4K Offline y Online',
            'Corrección de Color',
          ],
        },
        'live-broadcast': {
          title: 'Transmisión en Vivo',
          category: 'Emisión y Streaming',
          description:
            'Proyecto que destaca la conmutación multicámara en vivo, operaciones de control maestro (MCR) y streaming en tiempo real.',
          extendedDescription:
            'Caso de estudio de televisión en vivo y emisión digital: enrutamiento de señal, mezcla de video en directo, integración gráfica y flujos redundantes de baja latencia.',
          thumbnailAlt:
            'Sala de control maestro y consola de conmutación en vivo rodeada de monitores multipantalla',
          deliverables: [
            'Operaciones MCR',
            'Conmutación Multicámara',
            'Codificación en Vivo',
          ],
        },
        'aerial-perspectives': {
          title: 'Perspectivas Aéreas',
          category: 'Cinematografía con Dron',
          description:
            'Proyecto con cinematografía aérea estabilizada, recorridos costeros y narrativa visual desde gran altitud.',
          extendedDescription:
            'Caso de estudio de pilotaje certificado de drones y cinematografía aérea: coreografía de vuelo precisa, control de exposición en hora dorada e integración documental.',
          thumbnailAlt:
            'Fotografía aérea con dron de acantilados basálticos entre niebla al atardecer',
          deliverables: [
            'Pilotaje Aéreo',
            'Planificación y Seguridad',
            'Etalonaje RAW Aéreo',
          ],
        },
        'digital-stories': {
          title: 'Historias Digitales',
          category: 'Redes Sociales y Creación de Contenido',
          description:
            'Proyecto diseñado para narrativa digital multiplataforma en YouTube, promociones de televisión y formatos sociales.',
          extendedDescription:
            'Caso de estudio enfocado en creación de contenido multiplataforma y optimización de audiencia, combinando iluminación de estudio, ritmo ágil y análisis de métricas.',
          thumbnailAlt:
            'Estudio minimalista de creación de contenido con cámara sin espejo, luz suave y consola de color',
          deliverables: [
            'Estrategia de Contenido',
            'Entrega Multi-Formato',
            'Analítica de Audiencia',
          ],
        },
      },
    },
    bookModal: {
      kicker: 'NANYLAN · Consulta',
      title: 'Reservar una Llamada',
      subtitle:
        'Programa una llamada exploratoria para producción de video, emisión en vivo, cinematografía con dron o narrativa digital.',
      closeLabel: 'Cerrar ventana de reserva',
      requestPrepared: 'Solicitud Preparada',
      thankYouPrefix: 'Gracias',
      thankYouMid: 'Tu consulta para',
      thankYouSuffix:
        'ha sido registrada. También puedes enviarla directamente desde tu cliente de correo abajo.',
      openEmailDraft: 'Abrir Borrador de Correo',
      done: 'Listo',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Alex Morgan',
      emailLabel: 'Correo Electrónico',
      emailPlaceholder: 'alex@studio.com',
      focusLabel: 'Enfoque del Proyecto',
      dateLabel: 'Fecha Preferida',
      briefLabel: 'Resumen / Plazos',
      briefPlaceholder:
        'Comparte fechas de producción, entregables o requisitos de emisión...',
      submitCta: 'Solicitar Llamada',
      copyEmail: 'Copiar Correo',
      copied: 'Copiado',
      call: 'Llamar',
      disciplines: [
        'Producción de Video',
        'Transmisión en Vivo y Streaming',
        'Cinematografía con Dron',
        'Diseño Gráfico y Motion',
        'Contenido Digital y Social',
      ],
    },
    footer: {
      directContact: 'Contacto directo',
      channels: 'Canales',
      copyright: `© ${new Date().getFullYear()} NANYLAN. Todos los derechos reservados.`,
      backToTop: 'Volver arriba',
    },
  },
};
