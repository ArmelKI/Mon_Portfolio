const text = (fr, en) => ({ fr, en });
const link = (href, fr, en) => ({ href, label: text(fr, en) });

export const chapterHref = (id) => `/parcours/#${id}`;

// Location links are optional. A new chapter needs an ID and localized content.
export const journeyChapters = [
  {
    id: 'racines', places: ['bobo'], title: text('Mes racines', 'My roots'),
    summary: text('De l’internat à Toussiana au lycée scientifique de Bobo.', 'From boarding school in Toussiana to the science lycée in Bobo.'),
    story: text(
      'J’ai fait mes années de collège à l’internat de Toussiana. J’y ai été délégué de promotion et je me suis engagé dans le scoutisme, le secourisme et la Jeunesse lasallienne. Au Lycée scientifique régional de Bobo, les mathématiques et la physique ont ensuite pris une place centrale dans mes études.',
      'I spent my lower secondary school years at a boarding school in Toussiana, where I represented my year group and took part in scouting, first aid and Lasallian Youth. At the regional science lycée in Bobo, mathematics and physics then became central to my education.',
    ),
    links: [link('/world/bobo/', 'Visiter Bobo-Dioulasso', 'Visit Bobo-Dioulasso'), link('/projets/faso-pratique/', 'Découvrir Faso Pratique', 'Explore Faso Pratique')],
  },
  {
    id: 'mathematiques', places: ['chiba'], title: text('Les mathématiques', 'Mathematics'),
    summary: text('De la résolution de problèmes aux olympiades de Chiba.', 'From problem solving to the Olympiad in Chiba.'),
    story: text(
      'En juillet 2023, j’ai représenté le Burkina Faso à l’Olympiade internationale de mathématiques à Chiba, au Japon. Deux ans plus tard, à Bobo, j’ai remporté le premier prix des Olympiades de culture générale et de mathématiques du MJRA.',
      'In July 2023, I represented Burkina Faso at the International Mathematical Olympiad in Chiba, Japan. Two years later, in Bobo, I won first prize in the MJRA General Knowledge and Mathematics Olympiad.',
    ),
    links: [link('https://www.imo-official.org/results/individual/country/BFA/', 'Consulter le registre officiel de l’IMO', 'See the official IMO record'), link('https://www.linkedin.com/in/armel-stephane-novak-ki/recent-activity/all/', 'Retrouver mon annonce du prix MJRA', 'Find my post about the MJRA award'), link('/laboratoire/#enigme', 'Résoudre une intégrale', 'Solve an integral')],
  },
  {
    id: 'engagement', places: ['bobo'], title: text('Mon engagement', 'Community and leadership'),
    summary: text('Le Club de génie logiciel et les campagnes de prévention.', 'The Software Engineering Club and community prevention campaigns.'),
    story: text(
      'À Houndé, j’ai accompagné des familles lors des campagnes saisonnières de prévention du paludisme, de 2019 à 2026. À Bobo, j’ai présidé le Club de génie logiciel en prépa puis rejoint l’équipe d’organisation du forum 10 000 Codeurs du 28 juin 2025, où des jeunes pouvaient découvrir les métiers du numérique. En 2026, avec Abdoul Rafic Nignan, j’ai réalisé « 120 secondes chrono », une vidéo sur les usages responsables du numérique.',
      'From 2019 to 2026, I worked with families in Houndé during seasonal malaria prevention campaigns. In Bobo, I chaired the Software Engineering Club while in preparatory classes and joined the organising team for the 10,000 Coders forum on 28 June 2025, where young people could explore careers in tech. In 2026, Abdoul Rafic Nignan and I made “120 secondes chrono”, a short video about using technology responsibly.',
    ),
    links: [link('https://www.linkedin.com/posts/armel-st%C3%A9phane-novak-ki-40a780275_leadership-softwareengineering-innovation-activity-7294729340783583233-2wBP', 'Lire mon annonce au club', 'Read my club announcement'), link('https://10000codeurs.com/bobo-dioulasso/', 'Voir le programme du forum à Bobo', 'See the Bobo forum programme'), link('https://fr.linkedin.com/posts/armel-stephane-novak-ki_cette-vid%C3%A9o-m%C3%A9rite-d%C3%AAtre-mont%C3%A9e-%C3%A0-toute-activity-7528153333547839488-exbb', 'Retrouver « 120 secondes chrono »', 'Find “120 secondes chrono”')],
  },
  {
    id: 'etudes', places: ['bobo', 'nancy'], title: text('Mon parcours académique', 'My education'),
    summary: text('Du lycée scientifique à la prépa puis à Télécom Nancy.', 'From science lycée through preparatory classes to Télécom Nancy.'),
    story: text(
      'J’ai obtenu mon BEPC avec la mention Très Bien à Toussiana, puis mon bac C avec la mention Bien au Lycée scientifique régional de Bobo, où j’ai été major de promotion. J’ai poursuivi en MPSI puis en MP à la CPGE MENAPLN Bobo. J’ai intégré Télécom Nancy en 2025 et je prépare mon diplôme d’ingénieur, prévu en 2028.',
      'I completed my lower secondary certificate with high honours in Toussiana, then earned my scientific baccalaureate with honours and placed first in my graduating class at the regional science lycée in Bobo. I took the MPSI and MP preparatory tracks at CPGE MENAPLN Bobo, then joined Télécom Nancy in 2025. I expect to graduate in 2028.',
    ),
    links: [link('/projets/civilisation/', 'Voir un projet d’équipe', 'See a team project')],
  },
  {
    id: 'travail-et-recherche', places: ['nancy', 'schiltigheim'], title: text('Travail et recherche', 'Work and research'),
    summary: text('Coordination de projets, IA appliquée et systèmes multi-agents.', 'Project coordination, applied AI and multi-agent systems.'),
    story: text(
      'J’ai commencé à piloter des projets numériques chez Télécom Nancy Services en 2025. À l’été 2026, chez WP AI Consulting à Ouagadougou, j’ai travaillé sur le prétraitement de données géologiques et la prédiction de la teneur de minerais. Depuis août 2026, je poursuis mon cursus en alternance chez Sopra Steria Next, dans l’équipe AI & Smart Ops. En parallèle, j’explore l’orchestration de systèmes multi-agents.',
      'I began managing digital projects at Télécom Nancy Services in 2025. In summer 2026 at WP AI Consulting in Ouagadougou, I worked on preparing geological data and predicting ore grades. Since August 2026, I have continued my degree through an apprenticeship on the AI & Smart Ops team at Sopra Steria Next. Alongside that work, I explore multi-agent orchestration.',
    ),
    links: [link('/projets/tns-prospector/', 'Voir le projet collectif de prospection', 'Explore the team prospecting project'), link('/laboratoire/#agents', 'Tester la coordination d’agents', 'Try agent coordination')],
  },
  {
    id: 'entreprises', places: ['bobo'], title: text('Mes entreprises', 'My ventures'),
    summary: text('AXIANE et Le Tiekson, des produits ancrés dans des usages concrets.', 'AXIANE and Le Tiekson, products grounded in everyday use.'),
    story: text(
      'J’ai piloté des projets numériques chez AXIANE Agency, dont des produits pour la formation et la santé. Avec KIA Consulting, que j’ai créé, j’ai accompagné des étudiants africains dans leurs démarches d’études à l’international. À Bobo-Dioulasso, Le Tiekson m’a donné un autre terrain de travail, avec une carte et un parcours de commande liés à la vie d’un restaurant.',
      'I led digital projects at AXIANE Agency, including products for education and healthcare. Through KIA Consulting, which I founded, I helped African students with the process of studying abroad. Le Tiekson in Bobo-Dioulasso gave me another setting to work in, with a menu and ordering flow shaped by day-to-day restaurant operations.',
    ),
    links: [link('/projets/axiane-academy/', 'Voir AXIANE Academy', 'Explore AXIANE Academy'), link('/projets/axiane-cabinets/', 'Découvrir AXIANE Care', 'Explore AXIANE Care'), link('/projets/le-tiekson/', 'Découvrir Le Tiekson', 'Explore Le Tiekson')],
  },
  {
    id: 'bibliotheque', places: [], title: text('Ma bibliothèque', 'My library'),
    summary: text('Les formations et ressources qui accompagnent ma pratique.', 'Courses and resources that inform my work.'),
    story: text(
      'Je garde ici les formations et les certifications que je peux relier à ma pratique. Certaines m’ont donné des bases pour analyser des données, d’autres pour développer une application mobile ou cadrer un projet. La bibliothèque donne accès aux justificatifs et aux liens de vérification disponibles.',
      'I keep courses and credentials here when I can connect them to my work. Some gave me foundations in data analysis, others in mobile development or project management. The library links to supporting documents and verification pages where available.',
    ),
    links: [link('/parcours/#certifications', 'Ouvrir les certifications', 'Browse the credentials')],
  },
  {
    id: 'hors-du-code', places: ['chiba'], title: text('En dehors du code', 'Away from the keyboard'),
    summary: text('Le football au lycée, le scoutisme et un voyage au Japon.', 'School football, scouting and a trip to Japan.'),
    story: text(
      'Au lycée de Bobo, j’étais gardien de l’équipe de football. Le scoutisme et le secourisme avaient déjà fait partie de mes années d’internat à Toussiana. Plus tard, le voyage à Chiba avec l’équipe nationale de mathématiques m’a donné l’occasion de découvrir le Japon.',
      'At school in Bobo, I played goalkeeper on the football team. Scouting and first aid had been part of my boarding school years in Toussiana. Later, travelling with the national mathematics team to Chiba gave me a chance to discover Japan.',
    ),
    links: [link('/parcours/#chiba', 'Retrouver l’étape de Chiba', 'Revisit the Chiba milestone')],
  },
  {
    id: 'horizon', places: [], title: text('Mon horizon', 'My horizon'),
    summary: text('Approfondir la recherche et construire des services utiles au Burkina Faso.', 'Deepening my research and building useful services for Burkina Faso.'),
    story: text(
      'Je veux approfondir les systèmes de décision et la coordination entre agents. Je veux aussi éprouver ces idées dans des services utiles au Burkina Faso et en Afrique. L’entrepreneuriat m’intéresse parce qu’il oblige à penser à l’usage, mais aussi à la manière dont un produit est maintenu après sa première version.',
      'I want to deepen my understanding of decision systems and coordination between agents, and put those ideas to work in useful services for Burkina Faso and Africa. Entrepreneurship interests me because it makes me think about how a product is used and how it is maintained after its first release.',
    ),
    links: [link('/laboratoire/', 'Voir les expériences', 'Explore experiments'), link('/contact/', 'Me contacter', 'Get in touch')],
  },
];

export const journeyFilters = {
  all: text("Tout le parcours", "Full timeline"),
  formation: text("Formation", "Education"),
  experiences: text("Expériences", "Experience"),
  distinctions: text("Distinctions", "Honours"),
  engagement: text("Engagement", "Community work"),
  entrepreneuriat: text("Entrepreneuriat", "Entrepreneurship"),
};

export const journeyTimeline = [
  {
    id: "toussiana",
    place: "Toussiana",
    chapter: "racines",
    tags: ["formation", "engagement", "distinctions"],
    period: text(
      "Sept. 2016 – juil. 2020",
      "Sep 2016 – Jul 2020",
    ),
    title: text(
      "Les fondations",
      "The foundations",
    ),
    summary: text(
      "Quatre années en internat, entre apprentissage, responsabilités et vie collective.",
      "Four years at boarding school, combining learning, responsibility and community life.",
    ),
    detail: text(
      "J’ai passé quatre ans à l’internat de garçons de Toussiana, au Lycée Privé Moderne de Toussiana. Délégué de promotion de 2016 à 2019, j’ai aussi pratiqué le scoutisme et le secourisme et participé à la Jeunesse lasallienne. En 2020, j’ai obtenu mon BEPC avec 17/20 et la mention Très Bien.",
      "I spent four years at the boys’ boarding school of Lycée Privé Moderne de Toussiana. I represented my year group from 2016 to 2019 and took part in scouting, first aid and Lasallian Youth. In 2020, I earned my lower secondary school diploma (BEPC) with a score of 17/20 and the highest distinction.",
    ),
  },
  {
    id: "hounde-prevention",
    place: "Houndé",
    chapter: "engagement",
    tags: ["engagement"],
    period: text(
      "2019–2026 · par saison",
      "2019–2026 · seasonal",
    ),
    title: text(
      "Au contact des familles",
      "Working with communities",
    ),
    summary: text(
      "Sept ans d’engagement saisonnier dans la prévention du paludisme.",
      "Seven years of seasonal work in malaria prevention.",
    ),
    detail: text(
      "De 2019 à 2026, j’ai participé à plusieurs campagnes de chimioprévention du paludisme saisonnier à Houndé. Mon travail consistait notamment à accompagner les familles et à les sensibiliser à la prévention, à la gestion des médicaments et à l’hygiène.",
      "From 2019 to 2026, I took part in several seasonal malaria chemoprevention campaigns in Houndé. My role included supporting families and raising awareness of prevention, medication management and hygiene.",
    ),
  },
  {
    id: "lycee-scientifique",
    place: "Bobo-Dioulasso",
    chapter: "etudes",
    tags: ["formation", "distinctions", "engagement"],
    period: text(
      "2020–2023",
      "2020–2023",
    ),
    title: text(
      "Le goût des sciences et des responsabilités",
      "Science and responsibility",
    ),
    summary: text(
      "Mathématiques, physique, vie associative et compétitions scientifiques.",
      "Mathematics, physics, student leadership and scientific competitions.",
    ),
    detail: text(
      "Au Lycée Scientifique Régional de Bobo, j’ai approfondi les mathématiques et la physique tout en m’investissant dans la vie de l’établissement. J’ai été délégué, trésorier puis président du bureau des élèves, membre du club de sciences et gardien de l’équipe de football. J’ai terminé ce cycle major de promotion au baccalauréat C, avec 15,42/20 et la mention Bien. J’ai aussi été finaliste de l’Atlas Fellowship et délégué à la Mock COP.",
      "At the Lycée Scientifique Régional de Bobo, I deepened my knowledge of mathematics and physics while taking an active part in school life. I served as a student representative, then treasurer and president of the student association, joined the science club and played goalkeeper for the school football team. I completed this stage as the top graduate in my cohort, with 15.42/20 and a distinction in the scientific baccalaureate. I was also an Atlas Fellowship finalist and a Mock COP delegate.",
    ),
  },
  {
    id: "hounde-telecel",
    place: "Houndé",
    chapter: "engagement",
    tags: ["experiences"],
    period: text(
      "Août–sept. 2021",
      "Aug–Sep 2021",
    ),
    title: text(
      "Une première expérience commerciale",
      "An early commercial experience",
    ),
    summary: text(
      "Deux mois au contact des clients et des opérations commerciales.",
      "Two months working with customers and commercial operations.",
    ),
    detail: text(
      "Chez Telecel Faso, j’ai assuré l’accueil et l’orientation des clients, présenté les offres promotionnelles et participé au suivi quotidien des ventes et des stocks. Cette expérience constitue l’un de mes premiers contacts avec les réalités opérationnelles d’une entreprise.",
      "At Telecel Faso, I welcomed and guided customers, presented promotional offers and helped track sales and inventory on a daily basis. It was one of my earliest encounters with the operational realities of a business.",
    ),
  },
  {
    id: "imo-2023",
    place: "Chiba",
    chapter: "mathematiques",
    tags: ["distinctions"],
    period: text(
      "Juillet 2023",
      "July 2023",
    ),
    title: text(
      "Les mathématiques au-delà des frontières",
      "Mathematics beyond borders",
    ),
    summary: text(
      "Représenter le Burkina Faso aux Olympiades internationales de mathématiques.",
      "Representing Burkina Faso at the International Mathematical Olympiad.",
    ),
    detail: text(
      "En juillet 2023, j’ai représenté le Burkina Faso aux Olympiades internationales de mathématiques à Chiba, au Japon. Après une préparation intensive à la résolution de problèmes complexes, j’ai découvert un environnement international exigeant, où la rigueur, la persévérance et le travail d’équipe occupaient une place centrale.",
      "In July 2023, I represented Burkina Faso at the International Mathematical Olympiad in Chiba, Japan. After intensive preparation in complex problem-solving, I experienced a demanding international environment in which rigour, perseverance and teamwork were central.",
    ),
    links: [
      link("https://www.imo-official.org/results/individual/year/2023/", "Registre officiel de l’IMO", "Official IMO record"),
      link("/laboratoire/#enigme", "Essayer une énigme au Lab", "Try a puzzle in the Lab"),
    ],
  },
  {
    id: "cpge",
    place: "Bobo-Dioulasso",
    chapter: "etudes",
    tags: ["formation", "distinctions"],
    period: text(
      "2023–2024",
      "2023–2024",
    ),
    title: text(
      "Apprendre à raisonner",
      "Learning to reason",
    ),
    summary: text(
      "Première année de classes préparatoires scientifiques.",
      "First year of intensive scientific preparatory studies.",
    ),
    detail: text(
      "Après le baccalauréat, j’ai intégré les classes préparatoires MPSI à Bobo-Dioulasso. J’y ai approfondi la modélisation mathématique, la physique, la programmation en Python et C, les structures de données et l’architecture des ordinateurs. En parallèle, j’ai commencé à élargir mes connaissances grâce aux formations en ligne. J’ai bénéficié du soutien de la Fondation Orange Burkina et d’une bourse nationale, et suivi des cours sur Udemy, Coursera et DataCamp.",
      "After completing secondary school, I entered the MPSI preparatory programme in Bobo-Dioulasso. I deepened my knowledge of mathematical modelling, physics, Python and C programming, data structures and computer architecture. Alongside my studies, I began broadening my knowledge through online courses. I received support from the Orange Foundation Burkina and a national scholarship, and took courses through Udemy, Coursera and DataCamp.",
    ),
    links: [
      link("#certifications", "Voir la bibliothèque", "Browse the library"),
    ],
  },
  {
    id: "club-genie-logiciel",
    place: "Bobo-Dioulasso",
    chapter: "engagement",
    tags: ["engagement"],
    period: text(
      "Pendant la prépa",
      "During preparatory classes",
    ),
    title: text(
      "Faire grandir une communauté technique",
      "Building a technical community",
    ),
    summary: text(
      "Fédérer des étudiants autour du génie logiciel et de projets concrets.",
      "Bringing students together around software engineering and practical projects.",
    ),
    detail: text(
      "Élu président du Club de Génie Logiciel, j’ai eu pour mission de fédérer les étudiants intéressés par le développement, d’organiser des ateliers techniques et de promouvoir les bonnes pratiques. Mes responsabilités couvraient également la coordination de projets, les relations avec les partenaires et l’animation de la communauté.",
      "Elected president of the Software Engineering Club, I was responsible for bringing together students interested in development, organising technical workshops and promoting good practices. My responsibilities also covered project coordination, partner relations and community activities.",
    ),
    links: [
      link("https://www.linkedin.com/posts/armel-st%C3%A9phane-novak-ki-40a780275_leadership-softwareengineering-innovation-activity-7294729340783583233-2wBP", "Lire mon annonce au club", "Read my club announcement"),
    ],
  },
  {
    id: "cpge-mp",
    place: "Bobo-Dioulasso",
    chapter: "etudes",
    tags: ["formation", "engagement"],
    period: text(
      "2024–2025",
      "2024–2025",
    ),
    title: text(
      "De la théorie aux premiers systèmes",
      "From theory to early systems",
    ),
    summary: text(
      "Deuxième année de prépa, avec une place croissante pour l’informatique.",
      "Second preparatory year, with a growing focus on computing.",
    ),
    detail: text(
      "En deuxième année de prépa, entre les cours de maths et de physique, j’ai essayé d’entraîner mes premiers réseaux antagonistes génératifs (GAN) dans des notebooks. J’ai aussi approfondi la programmation orientée objet et les bases de données, et assuré les relations extérieures pour les 72H des CPGE à Bobo-Dioulasso.",
      "In my second preparatory year, between mathematics and physics classes, I tried training my first generative adversarial networks (GANs) in notebooks. I also studied object-oriented programming and databases, and handled external relations for the 72H des CPGE event in Bobo-Dioulasso.",
    ),
  },
  {
    id: "telecom-nancy",
    place: "Nancy",
    chapter: "etudes",
    tags: ["formation"],
    period: text(
      "Depuis sept. 2025",
      "Since Sep 2025",
    ),
    title: text(
      "Devenir ingénieur",
      "Becoming an engineer",
    ),
    summary: text(
      "Une formation qui relie les sciences, le logiciel et les systèmes intelligents.",
      "An engineering education connecting science, software and intelligent systems.",
    ),
    detail: text(
      "En septembre 2025, j’ai intégré Télécom Nancy pour poursuivre mes études d’ingénieur en informatique. Après une première année sous statut étudiant, je poursuis le cursus en apprentissage depuis 2026, en alternant formation académique et expérience en entreprise. La première année correspond à la FISE (2025–2026), suivie de la FISA. L’obtention de mon diplôme est prévue pour 2028.",
      "In September 2025, I joined Télécom Nancy to pursue a computer science engineering degree. After a first year as a full-time student, I continued through an apprenticeship programme in 2026, combining academic training with industry experience. I followed the full-time student track (FISE) in 2025–2026, then moved to the apprenticeship track (FISA). I expect to graduate in 2028.",
    ),
    links: [
      link("/projets/civilisation/", "Découvrir Les Incivilisés", "Explore The Uncivilized"),
      link("https://fr.linkedin.com/posts/armel-stephane-novak-ki_telecomnancy-universit%C3%A9delorraine-ing%C3%A9nierie-activity-7371310005402095617-0PB", "Mon annonce d’entrée à Télécom Nancy", "My Télécom Nancy announcement"),
    ],
  },
  {
    id: "telecom-nancy-services",
    place: "Vandœuvre-lès-Nancy",
    chapter: "travail-et-recherche",
    tags: ["experiences"],
    period: text(
      "Début en sept. 2025",
      "Started Sep 2025",
    ),
    title: text(
      "Coordonner pour construire",
      "Coordinating to build",
    ),
    summary: text(
      "Relier les besoins, les équipes techniques et les livrables.",
      "Connecting needs, technical teams and deliverables.",
    ),
    detail: text(
      "J’ai commencé à piloter des initiatives numériques pour l’école et ses partenaires en septembre 2025. Mon rôle comprenait la planification, la coordination des équipes et le suivi des délais, des budgets et des livrables.",
      "I began managing digital initiatives for the school and its partners in September 2025. My role involved planning, coordinating teams, and tracking deadlines, budgets and deliverables.",
    ),
    links: [
      link("/projets/tns-prospector/", "Voir le projet collectif de prospection", "Explore the team prospecting project"),
    ],
  },
  {
    id: "axiane-kia",
    place: null,
    chapter: "entreprises",
    tags: ["experiences", "entrepreneuriat"],
    period: text(
      "Sept. 2025 – sept. 2026",
      "Sep 2025 – Sep 2026",
    ),
    title: text(
      "Piloter des projets chez AXIANE Agency",
      "Leading projects at AXIANE Agency",
    ),
    summary: text(
      "Développement de logiciels, coordination d’équipe et entrepreneuriat technologique.",
      "Software development, team coordination and technology entrepreneurship.",
    ),
    detail: text(
      "Avec AXIANE Agency, j’ai participé à la direction et au développement d’une agence spécialisée dans les solutions numériques. Cette expérience associe le développement logiciel, les projets d’IA et de data, la coordination d’une équipe et l’accompagnement de la transformation numérique.",
      "With AXIANE Agency, I contributed to leading and developing an agency focused on digital solutions. The experience combines software development, AI and data projects, team coordination and support for digital transformation.",
    ),
    links: [
      link("/projets/axiane-academy/", "Découvrir AXIANE Academy", "Explore AXIANE Academy"),
      link("/projets/axiane-cabinets/", "Découvrir AXIANE Care", "Explore AXIANE Care"),
    ],
  },
  {
    id: "kia-consulting",
    place: null,
    chapter: "entreprises",
    tags: ["entrepreneuriat"],
    period: text(
      "Sept. 2025 – sept. 2026",
      "Sep 2025 – Sep 2026",
    ),
    title: text(
      "Fonder KIA Consulting",
      "Founding KIA Consulting",
    ),
    summary: text(
      "Conseil académique et orientation internationale.",
      "Academic advising and international education guidance.",
    ),
    detail: text(
      "J’ai créé KIA Consulting pour accompagner des étudiants africains dans leurs démarches d’études supérieures à l’étranger : choix d’établissement, préparation de dossiers et mise en relation avec des structures d’accueil et d’anciens étudiants.",
      "I founded KIA Consulting to support African students pursuing higher education abroad: choosing institutions, preparing applications and connecting with host organisations and former students.",
    ),
  },
  {
    id: "wp-ai",
    place: "Ouagadougou",
    chapter: "travail-et-recherche",
    tags: ["experiences"],
    period: text(
      "Juillet–août 2026",
      "July–August 2026",
    ),
    title: text(
      "Le machine learning sur des données minières",
      "Machine learning with mining data",
    ),
    summary: text(
      "Le machine learning appliqué aux données géologiques et minières.",
      "Machine learning applied to geological and mining data.",
    ),
    detail: text(
      "Lors de mon stage chez WP AI Consulting, j’ai travaillé sur l’application de techniques d’intelligence artificielle et de machine learning à des données géologiques et minières, avec un intérêt particulier pour la prédiction de la qualité et de la teneur des minerais. Mes travaux incluaient l’exploration et le prétraitement des données, l’application de méthodes de ML et l’analyse des résultats.",
      "During my internship at WP AI Consulting, I worked on applying AI and machine learning techniques to geological and mining data, with a focus on mineral quality and grade prediction. My work included data exploration and preprocessing, applying ML methods and analysing model results.",
    ),
  },
  {
    id: "sopra-smart-ops",
    place: "Schiltigheim",
    chapter: "travail-et-recherche",
    tags: ["experiences"],
    period: text(
      "Depuis août 2026",
      "Since August 2026",
    ),
    title: text(
      "Explorer les systèmes intelligents",
      "Exploring intelligent systems",
    ),
    summary: text(
      "IA appliquée, efficacité opérationnelle et ingénierie.",
      "Applied AI, operational efficiency and engineering.",
    ),
    detail: text(
      "Depuis août 2026, je poursuis ma formation d’ingénieur en apprentissage au sein de la practice AI for Business de Sopra Steria Next, dans l’équipe AI & Smart Ops. Je m’intéresse notamment à l’IA appliquée, à l’amélioration des opérations et aux systèmes multi-agents.",
      "Since August 2026, I have continued my engineering studies as an apprentice in Sopra Steria Next’s AI for Business practice, within the AI & Smart Ops team. My interests include applied AI, operational improvement and multi-agent systems.",
    ),
    links: [
      link("https://fr.linkedin.com/posts/armel-stephane-novak-ki_ai4b-soprasterianext-artificialintelligence-activity-7507753716595257345-j5sQ", "Mon annonce d’arrivée chez Sopra Steria Next", "My Sopra Steria Next announcement"),
    ],
  },
  {
    id: "suite",
    place: null,
    chapter: "horizon",
    tags: [],
    period: text(
      "Horizon 2028 et au-delà",
      "Towards 2028 and beyond",
    ),
    title: text(
      "Le meilleur reste à construire",
      "The next chapter is still being written",
    ),
    summary: text(
      "Poursuivre mes explorations scientifiques et construire des produits utiles.",
      "Continue exploring science and build useful products.",
    ),
    detail: text(
      "Je souhaite continuer à approfondir l’intelligence artificielle et l’ingénierie logicielle, entreprendre et contribuer au développement technologique du Burkina Faso et de l’Afrique. Mon objectif est de transformer des idées en systèmes robustes, utiles et accessibles.",
      "I want to deepen my understanding of artificial intelligence and software engineering, pursue entrepreneurship and contribute to technological development in Burkina Faso and across Africa. My goal is to turn ideas into robust, useful and accessible systems.",
    ),
    links: [
      link("/laboratoire/", "Voir les expériences", "Explore the experiments"),
    ],
  },
];

export const journeyProfile = {
  motto: text(
    "Comprendre le monde. Construire la suite.",
    "Understand the world. Build what comes next.",
  ),
  role: text(
    "Élève-ingénieur en informatique · Apprenti IA & Smart Ops · Entrepreneur",
    "Computer science engineering student · AI & Smart Ops apprentice · Entrepreneur",
  ),
  short: text(
    "Élève-ingénieur à Télécom Nancy, apprenti en IA chez Sopra Steria Next et entrepreneur burkinabè. Je développe des logiciels et explore les systèmes intelligents, avec une ambition particulière pour le Burkina Faso et l’Afrique.",
    "Computer science engineering student at Télécom Nancy, AI apprentice at Sopra Steria Next and Burkinabè entrepreneur. I build software and explore intelligent systems, with a particular ambition for Burkina Faso and Africa.",
  ),
  long: text(
    "J’ai grandi au Burkina Faso. À l’internat de Toussiana, puis au Lycée Scientifique Régional de Bobo, j’ai associé études, vie collective, sport et responsabilités. Les mathématiques m’ont conduit jusqu’à Chiba en 2023 pour représenter mon pays aux Olympiades internationales. En parallèle, mes expériences à Houndé, dans la prévention du paludisme et le commerce, m’ont placé au contact de réalités quotidiennes. Les classes préparatoires à Bobo m’ont ensuite amené à approfondir l’informatique et à m’investir dans le Club de Génie Logiciel. Depuis mon arrivée à Télécom Nancy en 2025, je poursuis cette trajectoire à travers les projets logiciels, la gestion de projet et l’IA. Après un stage appliqué aux données minières chez WP AI Consulting, je poursuis ma formation en apprentissage chez Sopra Steria Next. Mes initiatives entrepreneuriales prolongent cette démarche : identifier des problèmes, concevoir des solutions et les confronter à leurs usages. Je souhaite continuer à apprendre, à entreprendre et à contribuer au développement technologique de mon pays et du continent.",
    "I grew up in Burkina Faso. At boarding school in Toussiana and later at the Lycée Scientifique Régional de Bobo, I combined studies, community life, sport and responsibilities. Mathematics took me to Chiba in 2023 to represent my country at the International Mathematical Olympiad. Alongside school, my experiences in malaria prevention and sales in Houndé brought me closer to everyday needs. My preparatory studies in Bobo then led me deeper into computing and into the Software Engineering Club. Since joining Télécom Nancy in 2025, I have continued along this path through software projects, project management and AI. After an internship applying AI to mining data at WP AI Consulting, I continued my education as an apprentice at Sopra Steria Next. My entrepreneurial initiatives extend this approach: identify problems, design solutions and test them against real needs. I want to keep learning, building businesses and contributing to technological development in my country and across the continent.",
  ),
};
