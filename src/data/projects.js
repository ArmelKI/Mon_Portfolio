const l = (fr, en) => ({ fr, en });

export const projects = [
  {
    slug: 'fasopport', order: 1, tier: 'primary', privateDemo: true, status: l('Produit full-stack en développement avancé', 'Advanced full-stack product in development'), category: 'Software & IA',
    title: l('Fas’Opport — transformer une veille dispersée en décisions exploitables', 'Fas’Opport — turning scattered monitoring into actionable decisions'),
    summary: l('Une plateforme qui collecte plusieurs sources, structure les documents avec l’IA et rapproche entreprises, opportunités et candidats.', 'A platform that collects multiple sources, structures documents with AI and connects companies, opportunities and candidates.'),
    problem: l('Marchés publics, appels à candidatures et recrutements sont publiés dans des formats dispersés, difficiles à surveiller et à qualifier.', 'Public tenders, calls for applications and recruitment opportunities are published in scattered formats that are difficult to monitor and qualify.'),
    built: l('Espaces entreprise, candidat et administration, ingestion multi-source, extraction assistée par IA, matching explicable, alertes et supervision des traitements.', 'Company, candidate and administration spaces, multi-source ingestion, AI-assisted extraction, explainable matching, alerts and processing supervision.'),
    challenge: l('Orchestrer scheduler, files de traitement, scraping, parsing IA et règles métier sans masquer les raisons d’une correspondance.', 'Orchestrating scheduling, processing queues, scraping, AI parsing and business rules without hiding why a match was produced.'),
    result: l('Un produit full-stack où l’IA intervient dans une chaîne opérationnelle observable, au service d’une décision compréhensible.', 'A full-stack product where AI participates in an observable operational workflow and supports understandable decisions.'),
    limitations: l('Produit en développement avancé ; aucune adoption, mise en production ou performance commerciale n’est revendiquée.', 'Product in advanced development; no adoption, production use or commercial performance is claimed.'),
    stack: ['Laravel', 'Vue 3', 'TypeScript', 'PostgreSQL', 'Docker', 'LLM'], architecture: ['API Laravel', l('Workers spécialisés', 'Dedicated workers'), 'PostgreSQL', 'Frontend Vue 3'],
    media: { src: '/assets/images/projects/fasopport-home.webp', width: 1440, height: 1000, alt: l('Accueil réel de Fas’Opport présentant les parcours entreprise et candidat.', 'Real Fas’Opport home page showing company and candidate journeys.'), caption: l('Capture réelle du produit en développement.', 'Real capture of the product in development.') },
  },
  {
    slug: 'ankata', order: 2, tier: 'primary', privateDemo: true, status: l('Application Flutter · Démo de sélection', 'Flutter app · Trip selection demo'), category: 'Mobile & Backend',
    demoUrl: 'https://armelki.github.io/Mon_Portfolio/ankata/',
    demoLabel: l('Essayer le choix d’un trajet', 'Try selecting a trip'),
    title: l('Ankata — recherche et réservation de trajets en autocar', 'Ankata — coach trip search and booking'),
    summary: l('Une application Flutter reliée à une API Express/PostgreSQL pour rechercher un trajet, réserver, gérer son billet et interagir avec les compagnies.', 'A Flutter app connected to an Express/PostgreSQL API to search, book, manage a ticket and interact with transport companies.'),
    problem: l('Les parcours de recherche, réservation et suivi d’un trajet sont souvent dispersés. Ankata les réunit dans une expérience mobile cohérente.', 'Trip search, booking and tracking are often fragmented. Ankata brings them into one coherent mobile experience.'),
    built: l('Application multi-écrans, API métier, authentification JWT, persistance PostgreSQL, réservations, favoris, avis, profils, notifications et billets PDF/QR.', 'Multi-screen app, business API, JWT authentication, PostgreSQL persistence, bookings, favorites, reviews, profiles, notifications and PDF/QR tickets.'),
    challenge: l('Maintenir des états métier cohérents entre l’application, l’API et la base, avec validation, sécurité, journalisation, tests et CI.', 'Keeping business state consistent across the app, API and database, with validation, security, logging, tests and CI.'),
    result: l('Le parcours web vérifié couvre les deux sens entre Ouagadougou et Bobo-Dioulasso, la comparaison des départs, le choix d’une place et le récapitulatif.', 'The verified web demo covers both directions between Ouagadougou and Bobo-Dioulasso, departure comparison, seat selection and a summary.'),
    limitations: l('La démo utilise des trajets, tarifs et places fictifs. L’essai se termine au récapitulatif, avant l’émission d’un billet ou le paiement.', 'The demo uses fictional routes, fares and seats. The trial ends at the summary, before ticketing or payment.'),
    stack: ['Flutter', 'Dart', 'Riverpod', 'Node.js', 'Express', 'PostgreSQL'], architecture: ['Flutter + Riverpod', 'API REST Express', 'PostgreSQL', 'JWT + services'],
    repoUrl: 'https://github.com/ArmelKI/Ankata',
    cover: { src: '/assets/images/projects/ankata-apercu.webp', width: 960, height: 550, alt: l('Deux captures Flutter, comparaison des départs et choix d’un siège.', 'Two Flutter screenshots showing departure comparison and seat selection.') },
    media: { src: '/assets/images/projects/ankata-departs.webp', width: 430, height: 890, alt: l('Comparaison des départs fictifs entre Ouagadougou et Bobo-Dioulasso.', 'Comparing fictional departures between Ouagadougou and Bobo-Dioulasso.'), caption: l('Résultats dans le démonstrateur Flutter. Compagnies et tarifs fictifs.', 'Search results in the Flutter demo. Fictional carriers and fares.') },
    gallery: [
      { src: '/assets/images/projects/ankata-place.webp', width: 430, height: 890, alt: l('Plan de l’autocar de démonstration avec un siège sélectionné.', 'Demo coach seat map with a selected seat.'), caption: l('Choix d’une place parmi les places disponibles.', 'Selecting an available seat.') },
      { src: '/assets/images/projects/ankata-recapitulatif.webp', width: 430, height: 890, alt: l('Récapitulatif de l’essai avec le trajet et le siège choisis.', 'Demo summary with the selected trip and seat.') },
    ],
  },
  {
    slug: 'imex-horizon', order: 3, tier: 'primary', privateDemo: true, status: l('Plateforme full-stack privée en développement', 'Private full-stack platform in development'), category: 'Commerce & Logistique',
    title: l('IM-EX Horizon Business — relier catalogue, devis, commandes et logistique', 'IM-EX Horizon Business — connecting catalog, quotes, orders and logistics'),
    summary: l('Une plateforme bilingue d’import-export qui combine parcours public, achat ou demande de devis, espace client et back-office.', 'A bilingual import-export platform combining a public journey, purchase or quote requests, a customer space and a back office.'),
    problem: l('Dans un même panier, des articles ont un prix ferme et d’autres demandent de consulter un fournisseur. Le client doit pouvoir acheter les premiers et demander un devis pour les autres sans ressaisir sa sélection.', 'A single basket can contain fixed-price products and items that need supplier pricing. Customers should be able to buy the first group and request a quote for the rest without re-entering their selections.'),
    built: l('J’ai développé la recherche du catalogue, le panier qui sépare l’achat direct du devis, et le passage de la sélection au formulaire de sourcing.', 'I built catalogue search, the cart that separates direct purchases from quote requests, and the handoff from cart to the sourcing form.'),
    challenge: l('Recalculer les montants depuis la base, protéger la dernière unité disponible et intégrer recherche PostgreSQL, stock et calcul de fret.', 'Recomputing amounts from the database, protecting the last available unit and integrating PostgreSQL search, stock and freight calculations.'),
    result: l('Sur ordinateur et mobile, le devis reprend dix téléphones. Le sous-total des écouteurs évolue de 3 500 à 7 000 FCFA quand leur quantité passe de un à deux, avec les tarifs de recette.', 'On desktop and mobile, the quote carries over ten phones. The earbuds subtotal goes from 3,500 to 7,000 CFA francs when their quantity rises from one to two, at staging prices.'),
    limitations: l('La vidéo et les captures viennent de la recette locale. Le rejeu public reprend les produits et les prix de développement jusqu’au formulaire prérempli.', 'The video and screenshots come from local staging. The public replay uses the development products and prices through to the prefilled form.'),
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Better Auth', 'PDF'], architecture: ['Next.js App Router', 'Prisma + PostgreSQL', 'RBAC', l('Transactions métier', 'Business transactions')],
    media: { src: '/assets/images/projects/imex-horizon-panier.webp', width: 1440, height: 900, alt: l('Panier IM-EX avec un achat direct et une ligne sur devis.', 'IM-EX basket with a direct purchase and a line requiring a quote.'), caption: l('Le panier distingue les articles à prix ferme des articles sur devis. Tarifs de développement.', 'The basket separates fixed-price products from items requiring a quote. Development prices.') },
    gallery: [
      { src: '/assets/images/projects/imex-horizon-devis.webp', width: 1440, height: 900, alt: l('Formulaire de devis prérempli avec le nom du produit et la quantité.', 'Quote form prefilled with the product name and quantity.'), caption: l('Le devis reprend les cinq téléphones sélectionnés. Capture de la recette locale.', 'The quote carries over the five selected phones. Screenshot from local staging.') },
      { src: '/assets/images/projects/imex-horizon-devis-mobile.webp', width: 390, height: 844, alt: l('Formulaire IM-EX sur téléphone avec le type de demande, dix smartphones et la variante dans le détail.', 'IM-EX mobile form showing the request type, ten smartphones and the variant in the details.'), caption: l('Sur téléphone, le formulaire reprend les dix unités et la variante du panier.', 'On a phone, the form carries over the ten units and the variant from the basket.') },
    ],
    video: {
      src: '/assets/videos/imex-panier-mixte.webm',
      type: 'video/webm',
      summary: l('Recherche des écouteurs, panier mixte, modification des quantités et ouverture du devis prérempli. Parcours filmé dans la recette isolée.', 'Searching for earbuds, building a mixed basket, updating quantities and opening the prefilled quote request. Recorded in isolated staging.'),
    },
  },
  {
    slug: 'axiane-cabinets', order: 4, tier: 'primary', privateDemo: true, status: l('Plateforme modulaire · En recette', 'Modular platform · Staging'), category: 'Logiciel métier',
    demoUrl: '/demos/axiane-care-soins/',
    demoLabel: l('Essayer la visite guidée', 'Try the French walkthrough'),
    video: {
      src: '/assets/videos/axiane-care-parcours-soins.mp4',
      summary: l('Parcours guidé de la version stable sur données fictives. On suit le rendez-vous, l’arrivée au guichet, la consultation, les examens, la caisse et la remise d’un document.', 'Guided walkthrough of the stable release with fictional data, from booking and check-in through consultation, lab work, checkout and document handover.'),
    },
    title: l('AXIANE Care — relier les métiers du soin', 'AXIANE Care — connecting care teams'),
    summary: l('Une plateforme de santé conçue au Burkina Faso, avec des espaces distincts pour l’accueil, les praticiens, la direction et les partenaires de soins.', 'A health platform designed in Burkina Faso, with dedicated workspaces for reception, practitioners, managers and care partners.'),
    problem: l('Au fil d’une visite, l’accueil, le praticien, le laboratoire, la pharmacie et la caisse doivent reprendre les informations utiles à leur intervention.', 'Throughout a visit, reception, the practitioner, the lab, the pharmacy and the cashier each need the information relevant to their work.'),
    built: l('Sites d’établissement, agenda et file d’attente, dossiers de consultation, demandes d’examens, délivrance par lot, caisse et suivi patient.', 'Facility websites, scheduling and queues, consultation records, exam requests, batch-based dispensing, checkout and patient follow-up.'),
    challenge: l('Relier les étapes entre sites et métiers en cloisonnant les dossiers par organisation et en réglant les accès par rôle.', 'Connecting sites and teams through shared workflows while keeping records isolated by organisation and permissions scoped by role.'),
    result: l('La recette navigateur a déroulé les six étapes de la visite guidée sur ordinateur et mobile. Les captures montrent aussi les consoles praticien, laboratoire et pharmacie.', 'Browser testing covered all six steps of the guided visit on desktop and mobile. The screenshots also show the practitioner, lab and pharmacy consoles.'),
    limitations: l('La visite guidée et sa vidéo utilisent des données fictives. La visite s’exécute dans le navigateur. Les écrans professionnels proviennent de la recette du produit. Le pilote reste à valider.', 'The French walkthrough and its recording use fictional data. The walkthrough runs in the browser. The professional workspaces were captured in staging. Pilot validation is pending.'),
    stack: ['Next.js', 'TypeScript', 'Django REST', 'PostgreSQL', 'TOTP'], architecture: [l('Next.js multi-tenant', 'Multi-tenant Next.js'), 'API Django REST', 'PostgreSQL', 'RBAC & TOTP'],
    media: { src: '/assets/images/projects/axiane-care-consultation.webp', width: 1200, height: 750, alt: l('Console praticien avec compte rendu et historique d’un patient fictif.', 'Practitioner workspace with a consultation report and history for a fictional patient.'), caption: l('Capture de la console praticien en recette. Données fictives.', 'Practitioner workspace captured in staging. Fictional data.') },
    gallery: [
      { src: '/assets/images/projects/axiane-care-laboratoire.webp', width: 1200, height: 750, alt: l('Console laboratoire avec une demande d’examen fictive.', 'Lab workspace with a fictional exam request.'), caption: l('Réception d’une demande côté laboratoire.', 'Receiving an exam request in the lab workspace.') },
      { src: '/assets/images/projects/axiane-care-pharmacie.webp', width: 1200, height: 750, alt: l('Console pharmacie avec suivi de délivrance par lot.', 'Pharmacy workspace with batch-based dispensing tracking.'), caption: l('Délivrance d’une ordonnance et traçabilité du lot.', 'Dispensing a prescription and tracking the batch.') },
    ],
  },
  {
    slug: 'axiane-academy', order: 5, tier: 'primary', privateDemo: true, status: l('Plateforme e-learning fonctionnelle — environnement de recette', 'Functional e-learning platform — staging environment'), category: 'EdTech & IA',
    demoUrl: 'https://recette.academy.axianeagency.com/',
    demoLabel: l('Ouvrir AXIANE Academy', 'Open AXIANE Academy'),
    title: l('AXIANE Academy — choisir sa formation en connaissance de cause', 'AXIANE Academy — making an informed course choice'),
    summary: l('Chercher une formation, comparer le temps et le matériel requis, puis consulter le programme et le travail à rendre avant de s’inscrire.', 'Find a course, compare the time and equipment it requires, then check the syllabus and what you will submit before enrolling.'),
    problem: l('Former en ligne implique de relier contenu, progression, évaluation, attestations et administration dans un même système.', 'Online learning requires content, progress, assessment, certificates and administration to work as one system.'),
    built: l('Espaces public, apprenant, formateur, entreprise et administration, lecteur de cours, quiz, devoirs, attestations, paiements et marketplace.', 'Public, learner, trainer, company and administration spaces, course player, quizzes, assignments, certificates, payments and a marketplace.'),
    challenge: l('Garder des filtres partageables et une recherche qui supporte les fautes. Les pages publiques utilisent une requête dédiée qui réduit les données chargées.', 'Keep filters shareable and search tolerant of typos. Public pages use a dedicated query that fetches less data.'),
    result: l('Le comparateur public met côte à côte la durée, le matériel et les travaux demandés. Chaque résultat renvoie au programme détaillé de la formation.', 'The public comparison places time, equipment and coursework side by side. Each result links to the full syllabus.'),
    limitations: l('Le catalogue, le comparateur et les programmes sont publics en recette. Les espaces apprenant et formateur nécessitent un compte.', 'The catalogue, comparison and syllabuses are public in staging. Learner and instructor workspaces require an account.'),
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Auth.js', 'Mistral'], architecture: ['Next.js App Router', 'Prisma + PostgreSQL', l('Auth.js multi-rôles', 'Multi-role Auth.js'), l('Services IA encadrés', 'Constrained AI services')],
    media: { src: '/assets/images/projects/axiane-academy-catalog.webp', width: 1440, height: 1000, alt: l('Catalogue réel d’AXIANE Academy avec filtres et parcours de formation.', 'Real AXIANE Academy catalog with filters and learning paths.'), caption: l('Capture du catalogue d’AXIANE Academy.', 'AXIANE Academy catalog capture.') },
    gallery: [
      { src: '/assets/images/projects/axiane-academy-python.webp', width: 1440, height: 1000, alt: l('Fiche de la formation Python avec le programme, les exercices et les modalités d’inscription.', 'Python course page with the programme, exercises and enrolment details.'), caption: l('Fiche publique d’une formation, capturée sur l’environnement de recette.', 'Public course page captured in the staging environment.') },
      { src: '/assets/images/projects/axiane-academy-comparaison.webp', width: 1160, height: 908, alt: l('Comparateur public montrant côte à côte les formations Python et ChatGPT.', 'Public comparison showing the Python and ChatGPT courses side by side.'), caption: l('Le comparateur confronte les mêmes critères pour les deux formations.', 'The comparison applies the same criteria to both courses.') },
    ],
  },
  {
    slug: 'axinafa-ai', order: 6, tier: 'primary', status: l('Projet de concours fonctionnel', 'Functional competition project'), category: 'AI/Data Product',
    title: l('AxiNafa AI — rendre une activité financière lisible', 'AxiNafa AI — making financial activity understandable'),
    summary: l('Un carnet financier mobile-first qui transforme des opérations simples en tendances, score explicable et dossier PDF de financement.', 'A mobile-first financial notebook that turns simple transactions into trends, an explainable score and a financing PDF.'),
    problem: l('Un micro-commerçant peut avoir une activité réelle sans historique structuré facile à présenter.', 'A micro-merchant can run a real business without an easy-to-present structured history.'),
    built: l('Saisie texte et vocale, catégorisation, indicateurs, visualisations, score détaillé, objectif de financement, visite guidée et génération PDF.', 'Text and voice input, categorization, indicators, visualizations, detailed score, financing goal, guided tour and PDF generation.'),
    challenge: l('Proposer une aide compréhensible sans service externe : règles déterministes et facteurs du score exposés.', 'Providing understandable help without an external service: deterministic rules with exposed score factors.'),
    result: l('Un prototype navigable qui transforme des saisies quotidiennes en synthèse visuelle et document exportable.', 'A navigable prototype that turns daily entries into a visual summary and exportable document.'),
    limitations: l('Données locales et catégorisation à règles ; OCR, Mobile Money et LLM ne sont pas actifs.', 'Local data and rule-based categorization; OCR, Mobile Money and LLMs are not active.'),
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Recharts', 'jsPDF'], architecture: ['Next.js', l('Règles déterministes', 'Deterministic rules'), 'LocalStorage', 'Recharts + jsPDF'],
    repoUrl: 'https://github.com/ArmelKI/AxiNafa-AI', demoUrl: 'https://axinafa-ai.vercel.app/dashboard',
    video: {
      src: '/assets/videos/axinafa-parcours.mp4',
      summary: l('Une dépense fictive est catégorisée par règles. Le tableau de bord se met à jour, les facteurs du pré-score sont visibles et un dossier PDF est exporté.', 'A fictional expense is categorized with rules. The dashboard updates, the preliminary score factors are visible, and the sample PDF is exported.'),
    },
    media: { src: '/assets/images/axinafa-app.png', width: 1440, height: 1000, alt: l('Dashboard AxiNafa avec données fictives et score explicable.', 'AxiNafa dashboard with fictional data and an explainable score.') },
    gallery: [
      { src: '/assets/images/projects/axinafa-saisie.webp', width: 860, height: 1860, alt: l('Une vente fictive de jus saisie sur mobile et catégorisée avant enregistrement.', 'A fictional juice sale entered on mobile and categorised before saving.') },
      { src: '/assets/images/projects/axinafa-score.webp', width: 860, height: 1860, alt: l('Le pré-score et les facteurs qui expliquent sa valeur, sur données fictives.', 'The preliminary score and the factors behind it, using fictional data.') },
    ],
  },
];

export const notableProjects = [
  {
    slug: 'tondtenga', title: 'Tondtenga', privateDemo: true,
    status: l('Application citoyenne Flutter · Recette isolée', 'Flutter civic reporting app · Isolated test run'),
    description: l('Un parcours mobile pour signaler un incident de service public et reprendre l’envoi à la suite d’une coupure de réseau.', 'A mobile workflow for reporting public service issues and resuming submission after a network interruption.'),
    challenge: l('Conserver la saisie et son identifiant dans Hive, distinguer les échecs réseau des refus de validation et enregistrer la référence renvoyée par le serveur.', 'Keep the report and its ID in Hive, distinguish network failures from validation rejections, and record the server’s acknowledgement reference.'),
    limitations: l('Les captures montrent les écrans Flutter rendus en recette. Le service de synchronisation a été testé avec un serveur HTTP local et des signalements fictifs.', 'The screenshots show Flutter screens rendered in a test harness. The sync service was tested against a local HTTP server with fictional reports.'),
    stack: ['Flutter', 'Dart', 'Hive', 'Dio'],
    architecture: [l('Saisie Flutter', 'Flutter form'), l('File Hive persistante', 'Persistent Hive queue'), l('Service de reprise et validation', 'Retry and validation service'), l('API de signalement', 'Reporting API')],
    media: { src: '/assets/images/projects/tondtenga-file.webp', width: 780, height: 1688, alt: l('Écran Flutter avec un signalement en attente et un signalement à corriger.', 'Flutter screen with a pending report and another that needs correction.'), caption: l('Deux signalements fictifs restent visibles dans la file.', 'Two fictional reports remain visible in the queue.') },
    gallery: [
      { src: '/assets/images/projects/tondtenga-correction.webp', width: 780, height: 1688, alt: l('Écran Flutter qui reprend la catégorie Voirie et routes déjà sélectionnée.', 'Flutter form reopened with the roadworks category already selected.'), caption: l('La correction rouvre le formulaire avec la sélection conservée.', 'The correction reopens the form with the saved selection.') },
      { src: '/assets/images/projects/tondtenga-file-vide.webp', width: 780, height: 1688, alt: l('File d’attente Flutter vide après l’envoi des signalements fictifs.', 'Empty Flutter queue after sending the fictional reports.'), caption: l('La file se vide après les réponses positives de recette.', 'The queue empties after the test transport acknowledges both reports.') },
    ],
  },
  {
    slug: 'walipark', title: 'WaliPark Tycoon', recordedProof: 'walipark',
    status: l('Projet académique en équipe', 'Academic team project'),
    description: l('Un parc simulé en Java. L’enclos décide s’il peut accueillir un animal. Le parc gère le paiement et la console affiche l’état obtenu.', 'A park simulation in Java. The enclosure decides whether it can admit an animal. The park handles payment and the console shows the resulting state.'),
    challenge: l('Faire respecter la capacité au même endroit que la création de l’animal. La vue consulte un état en lecture, obtenu par un cas d’usage distinct de l’achat.', 'Enforce capacity where the animal is created. The view reads a snapshot from a separate use case rather than from the purchase operation.'),
    limitations: l('Le rejeu utilise des sorties du domaine et de la console Java, avec un bus témoin. Il porte sur l’admission et la trésorerie dans six scénarios fictifs.', 'The replay uses output from the Java domain and console, with a test event bus. It covers admission and cash balance in six fictional scenarios.'),
    stack: ['Java 21', 'JUnit 5', 'Gradle'],
    architecture: [l('Demande d’achat', 'Purchase request'), l('Achat et trésorerie du parc', 'Purchase and park balance'), l('Contrôle et création dans l’enclos', 'Validation and creation in the enclosure'), l('État lu par la console', 'State read by the console')],
    sampleExport: { href: '/assets/proofs/walipark-console.txt', label: l('Lire les relevés', 'Read the recorded output') },
    media: { src: '/assets/images/projects/walipark-console.webp', width: 1052, height: 452, alt: l('Sortie de la console Java avec un wallaby admis et un deuxième achat refusé.', 'Java console output with one wallaby admitted and a second purchase declined.'), caption: l('Deux états de la recette Java. Le rejet du deuxième achat laisse un animal dans l’enclos et 280 crédits en caisse.', 'Two states from the Java test run. The second rejection leaves one animal in the enclosure and 280 credits in cash.') },
  },
  {
    slug: 'sql67', title: l('Compilateur SQL67', 'SQL67 compiler'), recordedProof: 'sql67',
    status: l('Projet académique en équipe', 'Academic team project'),
    description: l('Un compilateur qui transforme des requêtes SQL en programmes C autonomes, exécutés ensuite sur des fichiers CSV.', 'A compiler that turns SQL queries into standalone C programs that run on CSV files.'),
    built: l('J’ai travaillé sur le tri, la pagination, les conversions numériques et la couverture des cas limites du premier fragment.', 'I worked on sorting, pagination, numeric conversions and edge-case coverage for the first language fragment.'),
    result: l('Trois requêtes ont été compilées et exécutées sur un jeu de données fictif. La fiche montre les sorties produites par les binaires C.', 'Three queries were compiled and executed against a fictional dataset. This case study shows the outputs produced by the C binaries.'),
    stack: ['Python', 'C99', 'Make', 'CSV'],
    architecture: [l('Analyse de la requête', 'Query parsing'), l('Génération de C', 'C generation'), l('Compilation native', 'Native compilation'), l('Lecture CSV et résultats', 'CSV input and results')],
    cover: { src: '/assets/images/projects/sql67-execution.webp', width: 1282, height: 454, alt: l('Comparaison d’une requête paginée et de sa sortie enregistrée par le compilateur SQL67.', 'A paginated query and its recorded SQL67 compiler output.') },
  },
  {
    slug: 'advent-of-code', title: 'Advent of Code',
    status: l('Exercices d’algorithmique', 'Algorithm exercises'),
    description: l('Des exercices en Python, dont un problème de connectivité résolu en triant les distances puis en fusionnant des groupes.', 'Python exercises, including a connectivity problem solved by sorting distances and merging groups.'),
    challenge: l('Identifier la liaison qui réunit les derniers groupes. Une structure Union-Find permet de détecter les groupes déjà connectés.', 'Identify the connection that joins the last groups. A union-find data structure identifies groups that are already connected.'),
    result: l('La visualisation du Lab reprend le même principe, pas à pas, sur dix points fictifs en deux dimensions.', 'The Lab visualisation shows the same method step by step on ten fictional two-dimensional points.'),
    demoUrl: '/laboratoire/#connexions',
    demoLabel: l('Relier les stations', 'Connect the stations'),
    stack: ['Python', 'Union-Find', 'Kruskal'],
    cover: { src: '/assets/images/projects/aoc-connexions.webp', width: 724, height: 423, alt: l('L’algorithme a relié les dix points fictifs dans le Lab.', 'The algorithm has connected all ten fictional points in the Lab.') },
  },
  {
    slug: 'school-reporting', title: 'AXIANE School Reporting', privateDemo: true, status: l('Logiciel métier · Recette fictive', 'Business software · Fictional staging data'),
    description: l('Une application Django pour transmettre les rapports de rentrée et consolider les données agrégées à l’échelle provinciale.', 'A Django application for submitting school reports and consolidating aggregate data at provincial level.'),
    challenge: l('Le tableau et l’export partagent la règle de périmètre et de validation. Django verrouille le rapport pendant un changement de statut, puis journalise la décision.', 'The dashboard and workbook share the same scope and approval rule. Django locks the report while changing its status, then records the decision.'),
    limitations: l('Les deux classeurs ont été générés sur une base isolée d’établissements fictifs. La vidéo montre la relecture et l’export dans Django.', 'Both workbooks were generated on an isolated database of fictional schools. The video shows report review and export in Django.'),
    stack: ['Django', 'Python', 'PostgreSQL', 'OpenPyXL'],
    architecture: ['Session Django', l('Rapports par établissement', 'School-level reports'), l('Validation provinciale', 'Provincial review'), l('Consolidation et export XLSX', 'Aggregation and XLSX export')],
    media: { src: '/assets/images/projects/school-reporting-province.webp', width: 1440, height: 960, alt: l('Tableau de pilotage provincial avec des établissements fictifs.', 'Provincial dashboard with fictional schools.'), caption: l('Vue de la recette locale. Établissements et chiffres fictifs.', 'Local staging view. Fictional schools and figures.') },
    gallery: [
      { src: '/assets/images/projects/school-reporting-mobile.webp', width: 429, height: 915, alt: l('Sommaire du rapport sur un téléphone.', 'School report overview on a phone.') },
      { src: '/assets/images/projects/school-reporting-tablet.webp', width: 820, height: 1180, alt: l('Sommaire du rapport sur une tablette.', 'School report overview on a tablet.') },
      { src: '/assets/images/projects/school-reporting-correction.webp', width: 1440, height: 960, alt: l('Tableau de pilotage après la réouverture du rapport fictif, avec une correction en attente et aucun rapport validé.', 'Provincial dashboard after the fictional report was reopened, showing a correction pending and no approved reports.'), caption: l('Même province fictive après renvoi du rapport en correction.', 'The same fictional province after the report was sent back for correction.') },
    ],
    video: { src: '/assets/videos/school-reporting-province.mp4', summary: l('Vue provinciale, filtre de validation, ouverture en relecture et export de la synthèse Excel sur base fictive.', 'Provincial dashboard, approval filter, reviewing a report and exporting the fictional Excel summary.') },
    sampleExport: {
      href: '/assets/preuves/synthese-provinciale-fictive.xlsx',
      label: l('Télécharger un export fictif (XLSX)', 'Download a fictional export (XLSX)'),
    },
  },
  {
    slug: 'tns-prospector', title: l('Prospection TNS', 'TNS Prospector'), status: l('Projet académique · Démo publique', 'Academic project · Public demo'),
    demoUrl: 'https://armel-tns-prospector-demo.onrender.com/demo',
    demoLabel: l('Essayer le Kanban', 'Try the Kanban board'),
    description: l('Une application d’équipe pour gérer clients, projets, intervenants, interactions, jalons, export CSV et carte des prospects.', 'A team application managing clients, projects, contributors, interactions, milestones, CSV export and a prospect map.'),
    result: l('La branche de recette passe 51 tests sous SQLite. Sur la démo publique, un navigateur a créé et déplacé un jalon daté. Un deuxième navigateur a modifié un autre jalon sur mobile et a retrouvé le scénario initial après réinitialisation.', 'The test branch passes 51 tests using SQLite. In the public demo, one browser created and moved a dated milestone. A second browser changed a different milestone on mobile and restored the original scenario by resetting.'),
    limitations: l('La démo ouvre le tableau de bord, les dossiers fictifs et le Kanban. Les changements de jalons restent dans la session et expirent après 30 minutes d’inactivité ou au redémarrage du service.', 'The demo opens the dashboard, fictional records and the Kanban board. Milestone changes stay in the session and expire after 30 minutes of inactivity or a service restart.'),
    highlights: l(['Gestion commerciale', 'Kanban & jalons', 'Changement de statut au clavier ou au toucher'], ['Business management', 'Kanban & milestones', 'Keyboard and touch status updates']), stack: ['Flask', 'PostgreSQL', 'Docker Compose', 'SQLAlchemy'],
    media: { src: '/assets/images/projects/tns-prospector-kanban.webp', width: 1440, height: 900, alt: l('Vue Kanban du Portail des ateliers dans Prospection TNS, avec trois colonnes de suivi.', 'The workshop portal Kanban board in TNS Prospector, with three status columns.'), caption: l('Capture de la démo en ligne, après le déplacement d’un jalon dans la colonne Actuel.', 'Screenshot of the public demo after a milestone is moved to In progress.') },
    gallery: [
      { src: '/assets/images/projects/tns-prospector-tableau.webp', width: 1440, height: 900, alt: l('Tableau de bord avec échéances et derniers contacts fictifs.', 'Dashboard showing upcoming milestones and recent fictional contacts.') },
      { src: '/assets/images/projects/tns-prospector-mobile.webp', width: 390, height: 1750, alt: l('Le tableau Kanban sur mobile après le passage d’un jalon au statut Terminé.', 'Mobile Kanban board after a milestone is moved to Done.') },
    ],
    video: { src: '/assets/videos/tns-prospector-kanban.mp4', summary: l('Du tableau de bord au Kanban, création d’un jalon daté puis passage à la colonne Actuel. La page est ensuite rechargée pour vérifier l’enregistrement.', 'From the dashboard to the Kanban board, a dated milestone is created and moved to In progress. The page then reloads to verify that the change was saved.') },
  },
  {
    slug: 'civilisation', title: l('Les Incivilisés', 'The Uncivilized'), status: l('Jeu académique collaboratif terminé', 'Completed collaborative academic game'),
    demoUrl: 'https://armelki.github.io/Mon_Portfolio/incivilises/',
    demoLabel: l('Jouer dans le navigateur', 'Play in your browser'),
    description: l('Jeu de stratégie au tour par tour en C, jouable en CLI et SDL2. Mon périmètre couvre l’IA, les barbares, le Makefile et des extensions.', 'A turn-based strategy game in C, playable in CLI and SDL2. My scope covers AI, barbarians, the Makefile and extensions.'),
    highlights: l(['IA & pathfinding BFS', 'Moteur partagé CLI / SDL2', 'Démo WebAssembly'], ['AI & BFS pathfinding', 'Shared CLI / SDL2 engine', 'WebAssembly demo']), stack: ['C11', 'SDL2', 'ncurses', 'Makefile', 'WebAssembly'], url: 'https://github.com/ArmelKI/PPII-Civilisation',
    limitations: l('La version web charge le moteur C/SDL2. Les sauvegardes restent dans l’onglet. Sur petit écran, on peut agrandir le plateau.', 'The browser runs the C/SDL2 engine. Save files stay in the current tab. The board can be enlarged on small screens.'),
    media: { src: '/assets/images/projects/incivilises-plateau.webp', width: 1280, height: 901, alt: l('Une partie des Incivilisés au deuxième tour dans la démo WebAssembly.', 'The Uncivilized running in the browser on turn two.'), caption: l('Capture d’une partie démarrée dans le navigateur, au deuxième tour.', 'A browser game captured after advancing to the second turn.') },
    gallery: [
      { src: '/assets/images/projects/incivilises-tour-390.webp', width: 390, height: 844, alt: l('La version web sur téléphone avec les commandes tactiles.', 'The web version on a phone with touch controls.') },
      { src: '/assets/images/projects/civilisation-assets.webp', width: 1136, height: 304, alt: l('Planche de sprites utilisée dans le jeu.', 'The sprite sheet used in the game.') },
    ],
  },
  {
    slug: 'glow-soft', title: 'Glow Soft Beauty', status: l('Boutique e-commerce bilingue — démo publique', 'Bilingual e-commerce store — public demo'),
    demoUrl: 'https://glow-soft.vercel.app/',
    description: l('Une boutique de cosmétiques en français et en anglais, avec un catalogue, des fiches produit et un panier. La boutique utilise des données de démonstration.', 'A cosmetics storefront in French and English with a catalog, product pages and a cart. The store uses demonstration data.'),
    highlights: l(['Catalogue bilingue', 'Fiches produit et panier', 'Parcours mobile'], ['Bilingual catalog', 'Product pages and cart', 'Mobile journey']), stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    media: { src: '/assets/images/projects/glow-soft-boutique.webp', width: 1440, height: 900, alt: l('Catalogue Glow Soft Beauty sur la boutique accessible en ligne.', 'Glow Soft Beauty catalogue on the live storefront.'), caption: l('Capture du catalogue en ligne sur ordinateur.', 'Screenshot of the online catalogue on desktop.') },
    gallery: [
      { src: '/assets/images/projects/glow-soft-boutique-tablette.webp', width: 820, height: 1180, alt: l('Le catalogue sur tablette.', 'The catalogue on a tablet.') },
      { src: '/assets/images/projects/glow-soft-panier-mobile.webp', width: 390, height: 844, alt: l('Le panier sur mobile avec un soin ajouté pendant la recette.', 'The mobile cart with a skincare product added during testing.') },
    ],
  },
  {
    slug: 'le-tiekson', title: 'Le Tiekson', status: l('Site de restaurant en ligne', 'Live restaurant website'),
    demoUrl: 'https://letiekson.com/carte',
    demoLabel: l('Ouvrir la carte', 'Open the menu'),
    description: l('Le site d’un restaurant à Bobo-Dioulasso relie une carte filtrable, la personnalisation des plats et l’espace de fidélité.', 'A restaurant website in Bobo-Dioulasso connects a filterable menu, dish customization and a loyalty area.'),
    highlights: l(['Carte filtrable', 'Choix des portions et accompagnements', 'Espace fidélité'], ['Filterable menu', 'Portion and side choices', 'Loyalty area']), stack: ['React', 'TypeScript', 'Vite'],
    media: { src: '/assets/images/projects/le-tiekson-carte.webp', width: 1440, height: 1000, alt: l('Carte du Tiekson avec recherche, filtres et plats du restaurant.', 'Le Tiekson menu with search, filters and restaurant dishes.'), caption: l('Capture du site public du restaurant.', 'Screenshot of the restaurant’s public website.') },
  },
  {
    slug: 'faso-pratique', title: 'Faso Pratique', privateDemo: true, status: l('Annuaire de proximité — démonstration 0.1.0', 'Local directory — demo 0.1.0'),
    demoUrl: 'https://armelki.github.io/Mon_Portfolio/faso-pratique/',
    demoLabel: l('Essayer l’annuaire', 'Try the directory'),
    problem: l('Trouver une information locale, savoir d’où elle vient et pouvoir la relire lorsque la connexion se coupe.', 'Find local information, see where it comes from and read it again when the connection drops.'),
    challenge: l('Chaque fiche relie ses informations à une source et une date de revue. Les guides choisis sont copiés sur l’appareil avec une échéance de 24 heures au maximum.', 'Each listing connects its information to a source and a review date. Selected guides are copied to the device and expire within 24 hours.'),
    result: l('51 tests Django ont été exécutés sur une base de recette isolée. Le parcours de recherche, la lecture hors connexion et la suppression de la copie ont été rejoués dans Chromium.', '51 Django tests ran against an isolated staging database. Search, offline reading and removal of the local copy were tested in Chromium.'),
    limitations: l('La vitrine publique exporte six fiches et deux guides fictifs. Elle filtre dans le navigateur. Les comptes lecteurs, la validation éditoriale et les recours se testent dans la recette Django.', 'The public showcase exports six fictional listings and two guides. It filters in the browser. Reader accounts, editorial approval and appeals are available in the Django staging environment.'),
    architecture: [l('Sources et revue dans Django', 'Sources and editorial review in Django'), l('Projection des fiches dans PostgreSQL', 'Public listing projection in PostgreSQL'), l('Export de consultation', 'Read-only export'), l('Copies sur l’appareil avec IndexedDB', 'On-device copies in IndexedDB')],
    description: l('Un annuaire AXIANE pour trouver des services près de chez soi et enregistrer des guides hors ligne. Le studio permet de relire et valider les fiches avant publication.', 'An AXIANE directory for finding nearby services and saving guides offline. Its editorial studio supports reviewing and approving listings before publication.'),
    highlights: l(['Recherche de proximité', 'Guides hors ligne', 'Validation éditoriale'], ['Local search', 'Offline guides', 'Editorial review']), stack: ['Django', 'PostgreSQL', 'PWA'],
    media: { src: '/assets/images/projects/faso-pratique-home.webp', width: 1120, height: 720, alt: l('Accueil de Faso Pratique dans la ville de Bobo-Dioulasso.', 'Faso Pratique home page for Bobo-Dioulasso.'), caption: l('Capture de la démonstration locale avec des lieux fictifs.', 'Screenshot of the local demonstration with fictional places.') },
    gallery: [
      { src: '/assets/images/projects/faso-pratique-guide-1440.webp', width: 1440, height: 1126, alt: l('Guide de préparation à une visite d’atelier, sur ordinateur.', 'Guide to preparing a workshop visit, on desktop.') },
      { src: '/assets/images/projects/faso-pratique-guide-390.webp', width: 390, height: 1652, alt: l('Le même guide et sa sauvegarde hors ligne sur téléphone.', 'The same guide and its offline save action on a phone.') },
    ],
    video: { src: '/assets/videos/faso-pratique-parcours.mp4', summary: l('Recherche d’un réparateur à Bobo-Dioulasso, puis enregistrement d’un guide pour le consulter hors ligne.', 'Searching for a repair shop in Bobo-Dioulasso and saving a guide for offline access.') },
  },
  {
    slug: 'rentwise-africa', title: 'Rentwise Africa', privateDemo: true, status: l('Gestion locative · Bac à sable', 'Property management · Sandbox'),
    demoUrl: 'https://armelki.github.io/Mon_Portfolio/rentwise/#/rapports-demo',
    demoLabel: l('Ouvrir les rapports dans Rentwise', 'Open the Rentwise reports'),
    summary: l('Une démo de gestion locative qui permet de comparer le résultat et la trésorerie d’un portefeuille fictif, mois par mois.', 'A property management sandbox for comparing profit and cash flow month by month using a fictional portfolio.'),
    limitations: l('Le bac à sable donne accès au tableau de bord, aux propriétés et aux rapports en lecture. Les chiffres sont fictifs et l’essai démarre sans compte personnel.', 'The sandbox lets you browse the dashboard, properties and reports. All figures are fictional and the trial starts without a personal account.'),
    architecture: [l('Données d’exemple dans le navigateur', 'In-browser sample data'), l('Vues React et filtres', 'React views and filters'), l('Rapports Recharts', 'Recharts reports')],
    description: l('Une interface SaaS configurable pour suivre biens, unités, locataires, loyers, contrats, maintenance et rapports.', 'A configurable SaaS interface for tracking properties, units, tenants, rent, contracts, maintenance and reports.'),
    highlights: l(['Dashboard métier', 'Configuration white-label', 'Données locales de démonstration'], ['Business dashboard', 'White-label configuration', 'Local demonstration data']), stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts'],
    media: { src: '/assets/images/projects/rentwise-dashboard.webp', width: 1440, height: 857, alt: l('Tableau de bord Rentwise Africa avec données locales de démonstration.', 'Rentwise Africa dashboard with local demonstration data.'), caption: l('Capture de la démo locale — données fictives.', 'Local demo capture — fictional data.') },
    gallery: [
      { src: '/assets/images/projects/rentwise-resultat.webp', width: 739, height: 398, alt: l('Graphique des revenus et dépenses de Rentwise, avec le résultat de mars dans l’infobulle.', 'Rentwise revenue and expenses chart with March profit in the tooltip.'), caption: l('Dans l’onglet Pertes & Profits, mars affiche 11 900 € de résultat fictif.', 'The Profit & Loss tab shows €11,900 in fictional profit for March.') },
      { src: '/assets/images/projects/rentwise-tresorerie-mobile.webp', width: 358, height: 448, alt: l('Graphique de trésorerie sur mobile, avec 15 400 € d’entrées et 8 200 € de sorties en mars.', 'Mobile cash flow chart showing €15,400 in inflows and €8,200 in outflows in March.'), caption: l('Sur mobile, l’infobulle de mars indique les entrées et les sorties et permet de retrouver le flux net.', 'On mobile, the March tooltip lists inflows and outflows so visitors can work out net cash flow.') },
    ],
    video: { src: '/assets/videos/rentwise-parcours.mp4', summary: l('Le parcours filmé passe par le tableau de bord, les propriétés puis le rapport financier avec les données fictives.', 'The recording visits the dashboard, properties and financial report with fictional figures.') },
  },
];

export const explorations = [
  {
    slug: 'quick-menu-africa', title: 'Quick Menu Africa', status: l('Interface SaaS pour restaurateurs', 'SaaS interface for restaurant owners'),
    description: l('Une suite d’interface pour restaurateurs : menu QR, commandes, caisse, stock, clients, promotions et analytics.', 'An interface suite for restaurant owners: QR menu, orders, POS, inventory, customers, promotions and analytics.'),
    result: l('Dans l’interface de caisse, un plat et une boisson donnent un ticket fictif de 5 000 FCFA. La vente reste dans l’historique du navigateur après rechargement.', 'In the POS interface, an item and a drink produce a fictional CFA 5,000 receipt. The sale remains in the browser history after reloading.'),
    limitations: l('La vidéo montre le mode de démonstration local. Le choix du mode de paiement enregistre une vente fictive dans le navigateur.', 'The video shows the local demonstration mode. Choosing a payment method records a fictional sale in the browser.'),
    highlights: l(['Menu QR & commande', 'Caisse & stock', 'Couche API typée'], ['QR menu & ordering', 'POS & inventory', 'Typed API layer']), stack: ['React', 'TypeScript', 'Vite', 'React Query', 'Recharts'], url: 'https://github.com/ArmelKI/quick-menu-africa',
    media: { src: '/assets/images/projects/quick-menu-dashboard.webp', width: 1440, height: 900, alt: l('Tableau de bord Quick Menu Africa avec données de démonstration.', 'Quick Menu Africa dashboard with demonstration data.') },
    gallery: [
      { src: '/assets/images/projects/quick-menu-caisse.webp', width: 1440, height: 900, alt: l('Caisse Quick Menu avec une vente fictive de poulet braisé et de bissap.', 'The Quick Menu point of sale with a fictional order for grilled chicken and bissap.') },
      { src: '/assets/images/projects/quick-menu-ticket.webp', width: 1440, height: 900, alt: l('Ticket fictif de 5 000 FCFA généré après la confirmation.', 'Fictional CFA 5,000 receipt generated after confirmation.') },
    ],
    video: { src: '/assets/videos/quick-menu-caisse.mp4', summary: l('Deux articles sont ajoutés au ticket. La confirmation fictive en espèces affiche le reçu et met à jour le total des ventes.', 'Two items are added to the ticket. Confirming a fictional cash sale displays the receipt and updates sales totals.') },
  },
  {
    slug: 'sweet-site-studio', title: 'Sweet Site Studio', status: l('Expérience commerce interactive', 'Interactive commerce experience'),
    description: l('Une expérience de commande pour pâtisserie, du catalogue au checkout, avec un back-office local.', 'A bakery ordering experience from catalog to checkout, with a local back office.'),
    highlights: l(['Catalogue & panier', 'Gâteaux sur mesure', 'Back-office local'], ['Catalog & cart', 'Custom cakes', 'Local back office']), stack: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'], url: 'https://github.com/ArmelKI/sweet-site-studio',
    media: { src: '/assets/images/projects/sweet-site-home.webp', width: 1440, height: 1000, alt: l('Accueil de Sweet Site Studio exécuté depuis le dépôt public.', 'Sweet Site Studio home screen run from the public repository.') },
  },
  {
    slug: 'salon-shine', title: 'Salon Shine', status: l('Réservation · Démo publique', 'Booking · Public demo'),
    demoUrl: 'https://armelki.github.io/Mon_Portfolio/salon-shine/#/rdv',
    demoLabel: l('Essayer la réservation', 'Try booking'),
    description: l('Une expérience de salon qui relie services, galerie, avant/après, prise de rendez-vous et administration.', 'A salon experience connecting services, gallery, before/after, booking and administration.'),
    highlights: l(['Services & galerie', 'Rendez-vous', 'Espace administration'], ['Services & gallery', 'Booking', 'Admin area']), stack: ['React', 'TypeScript', 'Tailwind', 'Motion'], url: 'https://github.com/ArmelKI/salon-shine',
    limitations: l('La démo reproduit la sélection du service, du jour, de l’heure et la confirmation locale d’un créneau fictif. Elle désactive les envois WhatsApp et l’administration.', 'The sandbox includes service selection, a date and time, and local confirmation for a fictional appointment. WhatsApp messages and administration are disabled.'),
    media: { src: '/assets/images/projects/salon-shine-home.webp', width: 1440, height: 1000, alt: l('Accueil de Salon Shine exécuté depuis le dépôt public.', 'Salon Shine home screen run from the public repository.') },
    gallery: [
      { src: '/assets/images/projects/salon-shine-reservation.webp', width: 1440, height: 1000, alt: l('Confirmation d’un créneau fictif après le choix du service et de l’heure.', 'Confirmation of a fictional appointment after choosing the service and time.') },
      { src: '/assets/images/projects/salon-shine-reservation-mobile.webp', width: 390, height: 844, alt: l('Récapitulatif du créneau fictif sur mobile.', 'Fictional booking summary on mobile.') },
    ],
  },
  {
    slug: 'grill-go', title: 'Grill Go', status: l('Commande restauration · Démo publique', 'Restaurant ordering · Public demo'),
    demoUrl: 'https://armelki.github.io/Mon_Portfolio/grill-go/#/commander',
    demoLabel: l('Essayer la commande', 'Try the order flow'),
    description: l('Un parcours de commande restauration avec menu, panier, livraison, QR menu, WhatsApp et espace d’administration.', 'A restaurant ordering flow with menu, cart, delivery, QR menu, WhatsApp and an administration area.'),
    highlights: l(['Menu & commande', 'Livraison', 'QR menu & WhatsApp'], ['Menu & ordering', 'Delivery', 'QR menu & WhatsApp']), stack: ['React', 'TypeScript', 'Tailwind', 'WhatsApp'], url: 'https://github.com/ArmelKI/grill-go',
    limitations: l('La démo exécute le panier, le calcul du prix et le choix d’une zone. La confirmation reste dans le navigateur, sur un profil fictif.', 'The demo runs the cart, totals and delivery zone selection. Confirmation stays in the browser under a fictional customer profile.'),
    media: { src: '/assets/images/projects/grill-go-home.webp', width: 1440, height: 1000, alt: l('Accueil de Grill Go exécuté depuis le dépôt public.', 'Grill Go home screen run from the public repository.') },
    gallery: [
      { src: '/assets/images/projects/grill-go-commande-1440.webp', width: 1440, height: 950, alt: l('Récapitulatif d’une commande fictive, frais de livraison compris.', 'A fictional order summary including delivery fees.') },
      { src: '/assets/images/projects/grill-go-commande-390.webp', width: 390, height: 844, alt: l('Confirmation de la commande de démonstration sur téléphone.', 'The fictional order confirmed on a phone.') },
    ],
  },
  {
    slug: 'vetements-bf', title: 'Vêtements BF', status: l('Boutique éditoriale interactive', 'Interactive editorial storefront'),
    description: l('Une boutique éditoriale avec collections, fiches produit, panier, favoris, lookbook et administration locale.', 'An editorial storefront with collections, product pages, cart, favorites, lookbook and local administration.'),
    highlights: l(['Collections & lookbook', 'Panier & favoris', 'Espace administration'], ['Collections & lookbook', 'Cart & favorites', 'Admin area']), stack: ['React', 'TypeScript', 'Tailwind', 'Commerce UX'], url: 'https://github.com/ArmelKI/v-tementsbf-boutique',
    media: { src: '/assets/images/projects/vetements-bf-home.webp', width: 1440, height: 857, alt: l('Accueil de Vêtements BF exécuté depuis le dépôt public.', 'Vêtements BF home screen run from the public repository.') },
  },
  {
    slug: 'delices-de-mira', title: 'Les Délices de Mira', privateDemo: true, status: l('Application e-commerce avec administration — démo sur demande', 'E-commerce application with administration — demo on request'),
    description: l('Une expérience de pâtisserie qui relie catalogue filtrable, panier, commande WhatsApp et espace d’administration.', 'A bakery experience connecting a filterable catalog, cart, WhatsApp ordering and an administration space.'),
    highlights: l(['Catalogue & filtres', 'Panier & WhatsApp', 'Administration & export CSV'], ['Catalog & filters', 'Cart & WhatsApp', 'Administration & CSV export']), stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    media: { src: '/assets/images/projects/delices-mira-home.webp', width: 1440, height: 900, alt: l('Accueil des Délices de Mira exécuté localement.', 'Les Délices de Mira home screen run locally.') },
  },
  {
    slug: 'pycompressor', title: 'PyCompressor', status: l('Outil desktop fonctionnel', 'Functional desktop tool'),
    description: l('Un utilitaire desktop pour compresser images et PDF sans bloquer l’interface pendant le traitement.', 'A desktop utility that compresses images and PDFs without blocking the interface during processing.'),
    highlights: l(['Fichiers multiples', 'Qualité réglable', 'Traitement asynchrone'], ['Multiple files', 'Adjustable quality', 'Async processing']), stack: ['Python', 'CustomTkinter', 'Pillow', 'pypdf'], url: 'https://github.com/ArmelKI/PyCompressor/tree/codex/pycompressor-images-fines',
    architecture: [l('Sélection dans CustomTkinter', 'File selection in CustomTkinter'), l('Compression avec Pillow ou pypdf', 'Compression with Pillow or pypdf'), l('Résultats transmis par une file', 'Results delivered through a queue'), l('Mesure des fichiers de sortie', 'Output file size measurement')],
    challenge: l('Le traitement d’image borne la hauteur redimensionnée à un pixel minimum. L’interface ne lit plus les widgets depuis le fil de compression et conserve les erreurs partielles pour réessai.', 'Image resizing preserves a minimum height of one pixel. The compression thread does not read UI widgets, and partial failures remain available for retry.'),
    limitations: l('Le comparateur rejoue trois sorties JPEG du moteur Python sur une mire synthétique. Tu peux zoomer et télécharger les fichiers. Le traitement par lot et la compression PDF se font dans l’application de bureau.', 'The comparison uses three JPEG outputs from the Python engine on a synthetic test chart. You can zoom and download the files. Batch processing and PDF compression run in the desktop app.'),
    result: l('Un JPEG et un PDF de synthèse ont été traités dans l’application. Sur ce lot, la taille totale a baissé de 70,6 % avec le réglage de qualité à 80, sans redimensionnement.', 'The app processed a synthetic JPEG and PDF. This batch was 70.6% smaller at quality 80, with resizing disabled.'),
    media: { src: '/assets/images/projects/pycompressor-resultat.webp', width: 840, height: 640, alt: l('PyCompressor affiche les deux fichiers compressés et l’espace économisé.', 'PyCompressor displays both compressed files and the space saved.'), caption: l('Capture réelle de l’application à la fin du traitement, sur deux fichiers de synthèse.', 'Actual application screenshot after processing two synthetic files.') },
    gallery: [
      { src: '/assets/images/projects/pycompressor-selection.webp', width: 840, height: 640, alt: l('Un JPEG et un PDF sont sélectionnés avant la compression.', 'A JPEG and a PDF are selected before compression.') },
    ],
  },
];

export const privateProjects = [];

export const getText = (value, language) => typeof value === 'string' ? value : value?.[language] ?? value?.fr ?? '';

export const validateProjects = (items = projects) => {
  const errors = [];
  if (items.length !== 6) errors.push('Exactly six detailed projects are required.');
  items.forEach((project, index) => {
    if (project.order !== index + 1) errors.push(`Invalid order for ${project.slug}.`);
    if (!project.privateDemo && !project.repoUrl?.startsWith('https://')) errors.push(`Invalid repository URL for ${project.slug}.`);
    if (project.demoUrl && !project.demoUrl.startsWith('https://') && !/^\/demos\/[a-z0-9-]+\/$/u.test(project.demoUrl)) {
      errors.push(`Invalid demo URL for ${project.slug}.`);
    }
  });
  return errors;
};
