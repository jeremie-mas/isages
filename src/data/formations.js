// Contenu des pages « Formation et filières » — repris du site isagestogo.com
import { img } from './site';

// Grilles de filières de la page d'accueil
export const homeGroups = [
  {
    id: 'sante-visuelle',
    title: 'Sciences de santé visuelle et technologie médicale',
    items: [
      { name: 'Imagerie médicale', image: img('2025/09/imagerie_medicale_2025_09_03_11_49.png'), to: '/formation/imagerie-medicale/' },
      { name: 'Optique - Lunetterie', image: img('2022/09/opticien-lunetier-isages.png'), to: '/formation/' },
    ],
  },
  {
    id: 'marketing',
    title: 'Marketing de la santé',
    items: [
      { name: 'Délégation médicale / Visite médicale', image: img('2025/09/visite_medicale_original.png'), to: '/formation/licences-professionnelles/' },
      { name: 'Auxiliaires en pharmacie', image: img('2025/09/auxilliaire_pharmacie_original.png'), to: '/formation/licences-professionnelles/' },
      { name: 'Kinésithérapie', image: img('2025/09/kinesitherapie_original.png'), to: '/formation/licences-professionnelles/' },
    ],
  },
  {
    id: 'administration',
    title: 'Sciences administratives et de gestion',
    items: [
      { name: 'Gestion et administration des structures sanitaires et hospitalières', image: img('2018/08/gestion-equipement-sanitaires-min.jpg'), to: '/formation/licences-professionnelles/' },
      { name: 'Assistant de direction', detail: 'Spécialités : médicale, juridique, entreprises et administration', image: img('2018/09/assist-min.jpg'), to: '/formation/licences-professionnelles/' },
      { name: 'Gestion des collectivités locales', detail: 'Suivi et évaluation des projets · Planification · Projet de développement local', image: img('2018/08/gestion-collectivites-locales-min.jpg'), to: '/formation/licences-professionnelles/' },
      { name: 'Assistant de direction administratif', image: img('2018/08/assistant-de-direction-min.jpg'), to: '/formation/licences-professionnelles/' },
      { name: 'Comptabilité, contrôle, audit et gestion des ressources humaines', image: img('2018/08/comptabilite-gestion-min.jpg'), to: '/formation/licences-professionnelles/' },
    ],
  },
  {
    id: 'masters',
    title: 'Masters professionnels (Bac+5)',
    items: [
      { name: 'Sciences économiques et de gestion', image: img('2025/09/science_economique_et_gestion_original.png'), to: '/formation/masters-professionnels/' },
      { name: 'Sciences et technologie', image: img('2025/09/science_technologique_original.png'), to: '/formation/masters-professionnels/' },
      { name: 'Sciences de la santé', image: img('2025/09/science_de_la_sante_original.png'), to: '/formation/masters-professionnels/' },
    ],
  },
];

export const doubleDiplome = [
  'Gestion des projets',
  'Management environnemental / Éco-management',
  'Management des ressources humaines',
  'Management global approfondi',
  'Ingénierie financière, contrôle de gestion et audit',
  'Ingénierie commerciale',
];

// Page /formation/
export const formationIntro = [
  "Le programme de l'enseignement supérieur diplômant et qualifiant à l'ISAGES est conçu conformément aux normes du système Licence-Master (LM).",
  "ISAGES est un institut supérieur de référence spécialisé dans la formation en sciences de santé visuelle (optique-lunetterie, optométrie, orthoptie…), en sciences paramédicales (kinésithérapie, auxiliaire en pharmacie, délégation médicale, gestion et administration des structures hospitalières, assistant de direction médical…), en sciences et technologies (imagerie médicale, nutrition humaine et hygiène alimentaire…) et en sciences de l'administration économique et de gestion (comptabilité, contrôle audit, gestion des collectivités locales, suivi et évaluation des projets, gestion des ressources humaines, planification des projets, gestion des projets et programmes).",
];

export const competences = {
  medicales: [
    "Exercer les métiers de spécialiste de santé visuelle : opticien-lunetier, orthoptiste, optométriste et génie biomédical",
    'Maîtriser les connaissances scientifiques, médicales et pharmaceutiques',
    'Communiquer et convaincre les professionnels de santé',
    'Maîtriser la législation pharmaceutique',
    'Planifier et organiser son activité professionnelle',
    'Faire preuve de qualités relationnelles et commerciales',
  ],
  gestion: [
    'Maîtriser les concepts et les outils permettant de traiter, de contrôler et d’élaborer les informations comptables et financières',
    'Développer les compétences pertinentes d’organisation et de gestion des entreprises',
  ],
};

export const debouches = [
  'Délégué médical',
  'Auxiliaire en pharmacie',
  'Secrétaire médical',
  'Gestionnaire et administrateur des structures hospitalières',
  'Assistant de direction',
  'Directeur commercial',
  'Auditeur interne et externe',
  'Chef comptable',
  'Responsable des ressources humaines',
  'Administrateur des communes et préfectures',
];

export const diplomes = [
  {
    title: 'Sciences et technologies',
    rows: [
      ['Imagerie médicale', 'Licence – Master'],
      ['Nutrition humaine et hygiène alimentaire', 'Licence – Master'],
    ],
  },
  {
    title: 'Sciences de la santé visuelle',
    rows: [
      ['Optique-lunetterie', 'Licence'],
      ['Optométrie', 'Licence – Master'],
      ['Orthoptie', 'Licence'],
    ],
  },
  {
    title: 'Sciences paramédicales',
    rows: [
      ['Kinésithérapie', 'Licence'],
      ['Auxiliaire en pharmacie', 'Licence'],
      ['Délégation médicale', 'Licence – Modulaire'],
      ['Assistant de direction médical', 'Licence'],
      ['Gestion hospitalière', 'Licence'],
    ],
  },
  {
    title: "Sciences d'administration économique et de gestion",
    rows: [
      ['Comptabilité, contrôle audit', 'Licence – Master'],
      ['Gestion des collectivités locales', 'Licence – Master'],
      ['Suivi et évaluation des projets et programmes', 'Master'],
      ['Gestion des ressources humaines', 'Licence – Master'],
      ['Planification des projets', 'Master'],
      ['Gestion des projets et programmes', 'Licence – Master'],
    ],
  },
];

export const nouvellesFilieres = [
  {
    tag: 'Nouvelle filière',
    title: 'Imagerie médicale',
    text: "Le présent parcours forme des professionnels capables de maîtriser les aspects techniques et scientifiques de l'imagerie médicale, ainsi que de contribuer au développement et à l'application de nouvelles technologies dans ce domaine. Les diplômés sont préparés à travailler dans des environnements variés, tels que les hôpitaux, les centres de recherche et de santé, et l'industrie technologique.",
    to: '/formation/imagerie-medicale/',
    image: img('2025/09/imagerie_medicale_2025_09_03_11_49.png'),
  },
  {
    tag: 'Nouvelle formation',
    title: 'Licence en optique-lunetterie',
    text: "Spécialiste de la vision, l'opticien-lunetier réalise, répare et vend principalement des lunettes. Pour choisir des verres correcteurs, il s'appuie le plus souvent sur la prescription d'un médecin spécialiste (l'ophtalmologiste). Si on le sollicite directement, il peut évaluer l'acuité visuelle à l'aide d'un examen optométrique. Une fois la correction déterminée, il conseille et guide le patient vers le produit qui lui conviendra le mieux, selon des critères esthétiques, techniques et financiers.",
    to: '/formation/nouvelle-filiere-paramedicale/',
    image: img('2022/09/opticien-lunetier-isages.png'),
  },
];

// Pages Licences / Masters : domaine > mention > spécialités
export const licences = [
  {
    domaine: 'Sciences économiques et de gestion',
    mentions: [
      {
        mention: 'Sciences de gestion',
        specialites: [
          'Gestion et administration des structures sanitaires et hospitalières',
          'Délégation médicale',
          'Suivi et évaluation des projets',
          'Gestion des ressources humaines',
          'Management des services de santé',
          'Planification des projets',
          'Marketing et stratégie de vente',
          'Gestion des collectivités locales',
          'Marketing et communication',
          'Gestion des projets et programmes',
          'Comptabilité, contrôle audit',
        ],
      },
    ],
  },
  {
    domaine: 'Sciences et technologie',
    mentions: [
      { mention: 'Génie biomédical', specialites: ['Imagerie médicale'] },
      { mention: 'Nutrition', specialites: ['Nutrition humaine et hygiène alimentaire'] },
      { mention: 'Statistique', specialites: ['Statistiques médicales'] },
    ],
  },
  {
    domaine: "Sciences juridiques, politiques et de l'administration",
    mentions: [
      {
        mention: "Sciences de l'administration",
        specialites: [
          'Assistant de direction médicale',
          'Assistant de direction (entreprises et administrations)',
          'Gestion des collectivités locales',
        ],
      },
    ],
  },
  {
    domaine: 'Sciences de la santé',
    mentions: [
      { mention: 'Pharmacie', specialites: ['Auxiliaire en pharmacie'] },
      { mention: 'Sciences paramédicales', specialites: ['Orthoptie', 'Optométrie', 'Optique-lunetterie', 'Kinésithérapie (nouvelle)'] },
    ],
  },
  {
    domaine: "Sciences de l'homme et de la société",
    mentions: [
      { mention: "Sciences de l'information et de la communication", specialites: ['Communication de santé'] },
    ],
  },
];

export const masters = [
  {
    domaine: 'Sciences économiques et de gestion',
    mentions: [
      {
        mention: 'Sciences paramédicales',
        specialites: [
          'Gestion et administration des structures sanitaires et hospitalières',
          'Suivi et évaluation des projets',
          'Gestion des ressources humaines',
          'Management des services de santé',
          'Planification des projets',
          'Projets de développement local',
          'Gestion des projets et programmes',
          'Comptabilité, contrôle audit',
        ],
      },
    ],
  },
  {
    domaine: 'Sciences et technologie',
    mentions: [
      { mention: 'Nutrition', specialites: ['Nutrition humaine et hygiène alimentaire'] },
      { mention: 'Génie biomédical', specialites: ['Imagerie médicale'] },
    ],
  },
  {
    domaine: "Sciences de l'homme et de la société",
    mentions: [
      { mention: "Sciences de l'information et de la communication", specialites: ['Communication de santé'] },
    ],
  },
  {
    domaine: 'Sciences de la santé',
    nouveau: true,
    mentions: [
      { mention: 'Sciences paramédicales', specialites: ['Optométrie'] },
      { mention: 'Sciences paramédicales', specialites: ['Infirmiers anesthésistes'] },
    ],
  },
];

export const anesthesie =
  "De l'inédit dans la formation supérieure au Togo. L'ISAGES ne cesse d'innover : pour la première fois en sciences médicales au Togo et dans tout l'espace francophone de l'enseignement supérieur, une formation en sciences infirmières, option Anesthésie-Réanimation, est désormais possible. En partenariat avec les centres de santé les plus connus de Lomé, entre autres la clinique BIASSA et la clinique Hôtel d'Élie, l'ISAGES fait de vous des professionnels de haute facture. Entrez avec une licence en sciences infirmières et sortez avec un Master option Anesthésie-Réanimation, en quatre semestres de formation.";

// Page Nouvelle filière paramédicale
export const paramedical = {
  definition:
    "L'imagerie médicale est une discipline scientifique et technique qui permet de créer des images de l'intérieur du corps humain. Son objectif principal est de visualiser les organes, les tissus et les structures internes sans avoir recours à une intervention chirurgicale.",
  objectifs: [
    "Maîtriser les techniques d'imagerie médicale (radiographie, scanner, IRM, échographie…) et les équipements associés.",
    'Acquérir une expertise en traitement et en analyse des images médicales.',
    'Développer des compétences en recherche et développement pour rester à jour sur les avancées du domaine.',
    "Comprendre et appliquer des compétences en gestion et en management d'équipe dans le secteur médical.",
    "Savoir former d'autres professionnels et communiquer de manière claire sur l'imagerie médicale.",
  ],
  competences: [
    "Maîtrise des outils et techniques de traitement d'images médicales (IRM, scanner, radiographie, échographie, etc.).",
    'Compréhension des principes physiques des rayonnements et des différentes technologies d’imagerie.',
    "Connaissance approfondie des dispositifs d'imagerie médicale, de l'anatomie et de la physiologie humaines.",
    "Utilisation des outils informatiques pour la gestion et l'analyse des données d'imagerie.",
    "Capacité à élaborer, piloter et évaluer des projets dans le domaine de l'imagerie médicale.",
    'Compétences en communication scientifique, rédaction de rapports et présentation de données.',
    'Capacité à animer, encadrer et manager une équipe de professionnels de la santé.',
    "Analyse critique des résultats d'examens et participation à l'élaboration de protocoles.",
    "Capacité à s'adapter aux évolutions technologiques et à résoudre les problèmes techniques.",
  ],
  debouches: [
    ['Secteur hospitalier', "Prise en charge des patients, interprétation d'images et collaboration avec les équipes médicales."],
    ['Recherche et développement', "Participation à l'élaboration de nouvelles techniques d'imagerie et à l'amélioration des dispositifs existants."],
    ['Enseignement et formation', 'Transmission des connaissances et des compétences aux futurs professionnels du domaine.'],
    ['Industrie et secteur privé', "Développement, commercialisation et maintenance d'équipements d'imagerie médicale."],
    ['Expertise et conseil', "Apport d'une expertise technique et scientifique dans le domaine."],
  ],
  programme:
    "Le programme de l'imagerie médicale est axé sur le système Licence-Master (LM) et étalé sur 6 semestres de cours, avec 180 crédits à valider. La pédagogie de l'ISAGES est axée sur la compétence et la qualification professionnelle de ses étudiants. Elle s'appuie sur l'expertise de ses enseignants de grades universitaires, sur l'intervention de professionnels expérimentés en prise directe avec les réalités du marché de l'emploi, et sur la qualité de ses équipements pédagogiques. La formation en imagerie médicale donne accès à de grandes ouvertures professionnelles en milieu médical et paramédical dans le monde.",
  atouts: [
    "ISAGES est en partenariat avec les universités publiques du Togo et de l'étranger.",
    'Les professeurs titulaires en imagerie médicale du Togo et de France assurent les cours de spécialité.',
    'Les cours théoriques sont assurés par un corps professionnel de santé expérimenté, praticiens hospitaliers comme universitaires (professeurs titulaires, maîtres de conférences en médecine, en pharmacie et en biologie).',
    'Une rigueur pédagogique.',
    "Un haut niveau de professionnalisation et un taux d'insertion professionnelle élevé.",
    "Un accès facile au marché de l'emploi local et régional.",
  ],
  admission: [
    'Baccalauréat deuxième partie, séries scientifiques de préférence (C, D…).',
    "Candidats justifiant du diplôme d'accès aux études universitaires.",
    "Candidats justifiant d'un diplôme togolais ou étranger admis en dispense ou en équivalence du baccalauréat, en application de la réglementation nationale.",
  ],
  semestres: [
    ['Semestres 1 et 2', "Établissement des bases théoriques (sciences médicales) et apprentissage des techniques d'imagerie d'examen."],
    ['Semestres 3 et 4', "Apprentissage des pathologies et application pratique des techniques d'imagerie."],
    ['Semestres 5 et 6', 'Autonomisation.'],
  ],
  stage: "Stages pratiques garantis dans les hôpitaux publics et privés, et dans les grandes cliniques d'imagerie de Lomé.",
};

// Page Imagerie médicale (Master)
export const imagerie = {
  domaine: 'Sciences et technologie',
  mention: 'Génie biomédical',
  objectifs:
    "Le présent parcours forme des professionnels capables de maîtriser les aspects techniques et scientifiques de l'imagerie médicale, ainsi que de contribuer au développement et à l'application de nouvelles technologies dans ce domaine. Les diplômés sont préparés à travailler dans des environnements variés, tels que les hôpitaux, les centres de recherche et de santé, et l'industrie technologique.",
  attentes: [
    {
      title: "Maîtrise des techniques d'imagerie médicale",
      items: [
        "Connaissances approfondies sur les principes physiques et biologiques des différentes techniques d'imagerie (radiographie, scanner, IRM, échographie…)",
        "Capacité à utiliser et à optimiser les équipements d'imagerie",
        'Compréhension des indications, limites et avantages de chaque technique',
        "Maîtrise des protocoles d'acquisition et de traitement des images",
      ],
    },
    {
      title: "Expertise en traitement et analyse d'images",
      items: [
        'Compétences en traitement numérique du signal et des images',
        "Méthodes d'analyse quantitative et qualitative des images",
        "Utilisation de logiciels spécialisés pour la reconstruction, l'amélioration et l'interprétation des images",
      ],
    },
    {
      title: 'Recherche et développement',
      items: [
        "Capacité à mener des projets de recherche dans le domaine de l'imagerie médicale",
        'Connaissance des avancées technologiques et des développements récents',
        "Participation à l'innovation et à l'amélioration des pratiques en imagerie",
      ],
    },
    {
      title: 'Gestion et management',
      items: [
        "Compréhension des aspects organisationnels et économiques de l'imagerie médicale",
        "Compétences en gestion de projets et en management d'équipes",
        'Connaissance des réglementations et des normes en vigueur',
      ],
    },
    {
      title: 'Formation et communication',
      items: [
        "Capacité à former et à encadrer d'autres professionnels de santé",
        'Compétences en communication scientifique et en vulgarisation',
        "Participation à la diffusion des connaissances et à la promotion de l'imagerie médicale",
      ],
    },
  ],
  resume:
    "En résumé, le master en imagerie médicale vise à former des experts polyvalents, capables de répondre aux défis actuels et futurs de ce domaine en constante évolution.",
  competencesIntro:
    "Le Master en imagerie médicale développe chez l'étudiant des compétences techniques avancées en traitement d'images, en physique des rayonnements et en connaissance des dispositifs médicaux. Les compétences transversales incluent la gestion de projet, la communication scientifique et le management d'équipe.",
  techniques: [
    ["Traitement d'images", "Maîtrise des outils et techniques de traitement d'images médicales (IRM, scanner, radiographie, échographie, etc.)."],
    ['Physique des rayonnements', "Compréhension des principes physiques des différents types d'imagerie (rayons X, résonance magnétique, ultrasons, etc.)."],
    ['Instrumentation médicale', "Connaissance des dispositifs d'imagerie médicale et de leur fonctionnement."],
    ['Anatomie et physiologie humaines', 'Connaissance approfondie de l’anatomie et du fonctionnement du corps humain pour une interprétation optimale des images.'],
    ['Informatique et traitement de données', "Maîtrise des outils informatiques pour la gestion, le traitement et l'analyse des données d'imagerie."],
  ],
  transversales: [
    ['Gestion de projet', "Capacité à élaborer, piloter et évaluer un projet dans le domaine de l'imagerie médicale."],
    ['Communication scientifique', 'Capacité à communiquer efficacement les résultats de recherche, à rédiger des rapports et à présenter des données.'],
    ["Management d'équipe", 'Capacité à animer, encadrer et manager une équipe de professionnels de la santé.'],
    ['Analyse et esprit critique', "Capacité à analyser de manière critique les résultats d'examens d'imagerie et à participer à l'élaboration de protocoles."],
    ['Adaptation et résolution de problèmes', "Capacité à s'adapter aux évolutions technologiques et à résoudre les problèmes liés à l'utilisation des dispositifs d'imagerie."],
  ],
  methode: ['60 % de pratique', '40 % de théorie', 'Un stage pratique obligatoire en structures spécialisées, offert par ISAGES'],
  diplomesRequis: [
    'Une licence en physique, biologie, chimie, sciences de la santé, ou tout diplôme équivalent',
    "Diplôme d'ingénieur / génie biomédical",
    "Diplôme d'État de manipulateur d'électroradiologie médicale",
  ],
  dossier: [
    'Une demande d’inscription adressée au Directeur général, précisant la filière choisie',
    'Un curriculum vitae',
    'Une copie légalisée du relevé de licence',
    "Une copie légalisée de l'attestation de licence ou de tout autre diplôme équivalent",
    "Une copie légalisée de l'acte de naissance",
    'Une copie légalisée du certificat de nationalité ou un duplicata',
    'Deux (02) photos passeport',
    "Une copie de la carte d'identité",
    "Une copie du reçu des frais d'étude de dossier",
  ],
};
