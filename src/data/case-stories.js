const copy = (fr, en) => ({ fr, en });

export const repairGuideUrl = 'https://armelki.github.io/Mon_Portfolio/faso-pratique/guides/5d279d71-9c2d-5bf3-98bb-b19d6a855da6/';
export const academyComparisonUrl = 'https://recette.academy.axianeagency.com/formations/comparer?a=initiation-python&b=decouvrir-chatgpt-30-min#comparaison';

export const caseStories = {
  mototigui: {
    title: copy('Une vente, deux postes de travail', 'One sale, two workspaces'),
    contribution: copy('J’ai intégré les écrans Flutter et le backend Spring Boot construits en équipe. J’ai relié l’identification, le catalogue, les ventes et les encaissements à l’API, puis vérifié leur persistance dans PostgreSQL.', 'I integrated the team’s Flutter screens and Spring Boot backend. I connected sign-in, the catalogue, sales and payments to the API, then verified that they persist in PostgreSQL.'),
    steps: [
      [copy('Réserver depuis le devis', 'Reserve from the quote'), copy('Le vendeur ouvre un devis. Le passage à la réservation met à jour la disponibilité de la moto dans le catalogue.', 'The seller opens a quote. Moving to Reservation changes the motorcycle’s availability in the catalogue.')],
      [copy('Retrouver le reste en caisse', 'See the balance at the till'), copy('La caisse recharge le dossier depuis l’API. Les versements de 120 000 et 360 000 FCFA portent le solde de 480 000 FCFA à zéro. Le véhicule reste réservé à ce stade.', 'The till loads the record from the API. Payments of CFA 120,000 and CFA 360,000 clear the CFA 480,000 balance. The motorcycle remains reserved at this stage.')],
      [copy('Passer à la livraison', 'Move to delivery'), copy('Le vendeur passe par les documents puis ouvre la livraison. Le stock passe à « Vendu ». La date, les clés et l’état des lieux se renseignent ensuite sur la fiche.', 'The seller goes through Documents and then opens Delivery. Stock moves to “Sold.” The date, keys and inspection are recorded separately on the sale.')],
    ],
  },
  'advent-of-code': {
    title: copy('Compter les paires, fusionner les groupes', 'Count pairs, merge groups'),
    contribution: copy('J’ai écrit les deux solutions Python du jour 8. Elles trient les distances au carré et utilisent Union-Find pour maintenir les circuits. La première s’arrête après un nombre de paires examinées. La seconde retrouve la liaison qui réunit les deux derniers circuits.', 'I wrote both Python solutions for day eight. They sort squared distances and use union-find to track circuits. The first stops after a fixed number of pairs have been checked. The second finds the connection that merges the last two circuits.'),
    steps: [
      [copy('Trier les paires', 'Sort the pairs'), copy('Le carré de la distance suffit à classer les paires du plus proche au plus éloigné.', 'Squared distances are enough to order pairs from nearest to farthest.')],
      [copy('Reconnaître la boucle', 'Recognise a cycle'), copy('À la troisième paire, A et B ont déjà le même représentant. Le nombre de paires examinées augmente. Le nombre de groupes reste à quatre.', 'At the third pair, A and B already have the same representative. The number of pairs checked increases. The group count stays at four.')],
      [copy('Identifier la dernière fusion', 'Find the last merge'), copy('B–D relie les deux derniers circuits de cet exemple. La deuxième solution multiplie leurs abscisses, 138 et 300.', 'B–D joins the last two circuits in this example. The second solution multiplies their x-coordinates, 138 and 300.')],
    ],
    results: [
      { value: 3, label: copy('Produit des tailles après trois paires', 'Group-size product after three pairs') },
      { value: 9, label: copy('Produit des tailles après six paires', 'Group-size product after six pairs') },
      { value: 41400, label: copy('Produit des abscisses de la dernière liaison', 'X-coordinate product for the final connection') },
    ],
  },
  'delices-de-mira': {
    title: copy('Ce qui devient public', 'What becomes public'),
    contribution: copy('J’ai développé seul Les Délices de Mira, de la vitrine et du catalogue à la prise de commande et au back-office. J’ai relié l’ensemble à Supabase et créé les outils de gestion des produits, des commandes, de la FAQ et des avis.', 'I built Les Délices de Mira on my own, from the storefront and catalogue to ordering and the admin interface. I integrated Supabase and built the tools for managing products, orders, FAQs and reviews.'),
    steps: [
      [copy('Recevoir un avis', 'Receive a review'), copy('La vitrine recueille une note et un commentaire. L’avis arrive dans la liste en attente.', 'The storefront takes a rating and comment. The review enters the pending queue.')],
      [copy('Décider de sa publication', 'Decide when to publish'), copy('L’administrateur approuve l’avis. La vitrine affiche jusqu’à neuf avis approuvés, du plus récent au plus ancien.', 'The admin approves the review. The storefront shows up to nine approved reviews, newest first.')],
      [copy('Répondre et revenir sur la réponse', 'Reply and revise'), copy('La pâtisserie peut répondre, modifier son texte ou retirer la réponse. Le commentaire initial reste publié.', 'The bakery can reply, edit its text or remove the reply. The original review remains public.')],
    ],
  },
  'salon-shine': {
    title: copy('Réserver jusqu’à l’heure de fin', 'Book through to the end time'),
    contribution: copy('La vitrine a commencé avec Lovable. J’ai isolé la réservation publique, puis ajouté le calcul des débuts possibles selon la durée du service et les heures d’ouverture du salon fictif.', 'The storefront started with Lovable. I isolated the public booking flow, then added start times calculated from service duration and the fictional salon’s opening hours.'),
    steps: [
      [copy('Choisir la prestation', 'Choose the service'), copy('Une coupe de 30 minutes peut démarrer à 17 h 30 le dimanche. Le même horaire ferait finir un tressage de quatre heures à 21 h 30.', 'A 30-minute haircut can start at 17:30 on Sunday. The same start time would put the end of a four-hour braiding appointment at 21:30.')],
      [copy('Calculer la fin', 'Calculate the end time'), copy('Le dimanche, le salon fictif ferme à 18 h. Le dernier départ pour le tressage est 14 h. Le lundi, sa fermeture à 20 h rend possible un départ à 16 h.', 'The fictional salon closes at 18:00 on Sunday. The last start for braiding is 14:00. On Monday, the 20:00 close makes a 16:00 start possible.')],
      [copy('Revenir sur le choix', 'Revise the booking'), copy('Modifier le jour fait choisir une heure dans la nouvelle liste. Le récapitulatif conserve la prestation et affiche le début et la fin.', 'Changing the day asks you to choose a time from the updated list. The summary keeps the service and shows both the start and end.')],
    ],
  },
  'glow-soft': {
    title: copy('Deux langues, le même panier', 'Two languages, the same basket'),
    contribution: copy('J’ai développé la boutique Next.js à partir des maquettes, du catalogue à la préparation de la commande WhatsApp. Le panier et la langue choisie sont conservés dans le navigateur.', 'I built the Next.js storefront from the design mockups, from browsing the catalogue to preparing a WhatsApp order. The basket and chosen language are stored in the browser.'),
    steps: [
      [copy('Retrouver le même produit', 'Find the same product'), copy('Le lien de la fiche contient la même référence dans les deux langues. Les textes bilingues et le format du montant changent dans l’interface.', 'The product detail link uses the same reference in both languages. The interface switches its copy and the way it formats amounts.')],
      [copy('Conserver la quantité', 'Keep the quantity'), copy('Le panier conserve une référence et une quantité par ligne. Revenir en français ou recharger la page ne change pas les articles.', 'The basket saves a reference and a quantity per line. Returning to French or refreshing the page leaves the items in place.')],
      [copy('Recalculer avant la commande', 'Recalculate before ordering'), copy('Sur la version publique testée, les frais passent de 1 500 FCFA à zéro dès 25 000 FCFA de sous-total. Le message WhatsApp reprend les lignes et les montants calculés.', 'On the tested public version, delivery drops from CFA 1,500 to zero once the subtotal reaches CFA 25,000. The WhatsApp draft uses the item lines and the calculated amounts.')],
    ],
  },
  'quick-menu-africa': {
    title: copy('Du comptoir à l’historique', 'From the counter to the sales history'),
    contribution: copy('Ce prototype a commencé avec Lovable. La version présentée isole sa caisse et permet de refaire le trajet complet, des articles au ticket rouvert.', 'This prototype started with Lovable. The version shown here isolates its point of sale and lets you replay the full flow, from adding items to reopening the receipt.'),
    steps: [
      [copy('Composer la vente', 'Build the order'), copy('Un article ajouté deux fois reste sur la même ligne. Sa quantité fait évoluer le total.', 'Adding an item twice keeps it on one line. Changing its quantity updates the total.')],
      [copy('Confirmer au comptoir', 'Confirm at the counter'), copy('Le choix du mode de paiement crée un ticket fictif. Fermer cette étape avant de choisir conserve le panier.', 'Choosing a payment method creates a fictional receipt. Closing the dialog before choosing one keeps the cart.')],
      [copy('Retrouver le ticket', 'Find the receipt'), copy('Un rechargement de l’onglet garde l’historique. On peut rouvrir un ticket, l’imprimer ou vider les ventes de démo.', 'Reloading the tab preserves the history. You can reopen or print a receipt, or clear the demo sales.')],
    ],
  },
  'netflix-catalogue': {
    title: copy('Une règle change la lecture', 'One rule changes the reading'),
    notebook: 'https://github.com/ArmelKI/Netflix_data_Analysis_V2/blob/codex/catalogue-reproductible/notebooks/netflix_analysis.ipynb',
    contribution: copy('J’ai repris mon premier notebook d’exploration pour séparer le nettoyage, les comparaisons et les graphiques. Cette version rend explicite le poids d’un titre et exporte les résultats pour qu’ils soient reproductibles.', 'I revisited my first exploratory notebook to separate cleaning, comparisons and charts. This version makes the weight of each title explicit and exports reproducible results.'),
    steps: [
      [copy('Dater la source', 'Date the source'), copy('Le fichier contient 8 807 titres et s’arrête en septembre 2021. Les titres sans pays renseigné restent dans le bilan des données manquantes.', 'The file contains 8,807 titles and ends in September 2021. Titles with no country listed are tracked in the missing-data count.')],
      [copy('Partager une attribution', 'Split a credit'), copy('Un titre avec deux pays pèse deux mentions ou un point partagé en deux. Le notebook calcule les parts avec des fractions exactes.', 'A title with two countries creates two mentions or splits one credit in half. The notebook calculates shares using exact fractions.')],
      [copy('Comparer les classements', 'Compare the rankings'), copy('Avec le partage, le Japon passe devant la France pour l’ensemble du fichier. Changer de format permet de retrouver les écarts entre films et séries.', 'When each credit is split, Japan moves ahead of France across the full snapshot. Filtering by format exposes differences between films and TV shows.')],
    ],
  },
  sql67: {
    title: copy('Trier avant de découper', 'Sort before slicing'),
    contribution: copy('Dans le premier fragment du projet d’équipe, j’ai travaillé sur le tri, la pagination et la conversion des valeurs numériques. J’ai écrit des régressions autour des identifiants, de la comparaison des nombres et des limites du langage.', 'For the first fragment of the team project, I worked on sorting, pagination and numeric conversion. I wrote regression tests around identifiers, numeric comparison and language boundaries.'),
    steps: [
      [copy('Analyser SQL', 'Parse SQL'), copy('Le parseur Python identifie la table, les colonnes, l’ordre et la fenêtre demandée.', 'The Python parser identifies the table, columns, ordering and requested window.')],
      [copy('Générer du C', 'Generate C'), copy('Le générateur décrit les colonnes, la clé de tri et les bornes. GCC produit le binaire qui lit le fichier CSV.', 'The generator describes the columns, sort key and bounds. GCC produces the binary that reads the CSV file.')],
      [copy('Appliquer la fenêtre', 'Apply the window'), copy('Le programme trie avant de sauter et de retenir les lignes. Une limite hors plage change la sortie en diagnostic avec un code de retour.', 'The program sorts before skipping and keeping rows. An out-of-range limit produces a diagnostic and an exit code.')],
    ],
  },
  walipark: {
    title: copy('Qui a le droit de créer un animal ?', 'Who gets to create an animal?'),
    contribution: copy('Dans le projet d’équipe, j’ai ajouté les contrôles à la construction d’Animal et confié la création à Enclos. J’ai écrit les tests et documenté la décision d’architecture.', 'On the team project, I added validation to Animal and made Enclos responsible for creating animals. I wrote tests and documented the design decision.'),
    steps: [
      [copy('Le parc connaît le prix', 'The park knows the price'), copy('Il vérifie le solde avant la demande. Le débit suit l’admission réussie.', 'It checks the balance before sending the request. The charge happens after successful admission.')],
      [copy('L’enclos connaît ses places', 'The enclosure knows its capacity'), copy('Il refuse l’accueil s’il est plein. Sinon, il crée l’animal et le place sur sa case d’origine.', 'It declines admission when full. Otherwise, it creates the animal and places it at the enclosure’s origin.')],
      [copy('L’animal vérifie ses données', 'The animal validates its data'), copy('Il faut un nom renseigné, une espèce et une position pour construire l’objet.', 'An animal needs a non-blank name, a species and a position.')],
    ],
  },
  ankata: {
    title: copy('Du choix du départ au billet', 'From choosing a departure to getting a ticket'),
    contribution: copy('J’ai conçu et développé Ankata, de l’application Flutter à l’API Express et à la base PostgreSQL. J’ai construit l’authentification, la recherche de trajets, le choix des places et le parcours de réservation, puis automatisé leurs tests.', 'I designed and built Ankata, from the Flutter app to the Express API and PostgreSQL database. I built authentication, trip search, seat selection and booking, and automated their tests.'),
    steps: [
      [copy('Comparer les départs', 'Compare departures'), copy('L’itinéraire et la date servent à trouver les départs, leurs tarifs et leur disponibilité.', 'The route and date determine which departures, fares and availability are shown.')],
      [copy('Choisir une place', 'Choose a seat'), copy('Le plan de l’autocar écarte les places occupées avant le récapitulatif.', 'The coach map marks occupied seats as unavailable before the summary.')],
      [copy('Retrouver sa réservation', 'Find your booking'), copy('Dans l’application complète, la réservation passe par l’API et le billet dispose d’un QR code.', 'In the full application, the booking goes through the API and the ticket has a QR code.')],
    ],
  },
  'tns-prospector': {
    title: copy('Après le rendez-vous client', 'After the client meeting'),
    contribution: copy('Dans ce projet d’équipe, j’ai travaillé sur la création des projets, les fiches de détail et le Kanban, notamment ses contrôles de création et de déplacement des jalons.', 'On this team project I worked on project creation, detail pages and the Kanban board, including its controls for adding and moving milestones.'),
    steps: [
      [copy('Rattacher au dossier', 'Link it to the project'), copy('Une échéance appartient à un projet client.', 'A milestone belongs to a client project.')],
      [copy('Déplacer le jalon', 'Move the milestone'), copy('Le tableau transmet le nouveau statut au serveur.', 'The board sends the new status to the server.')],
      [copy('Recharger pour vérifier', 'Reload to verify'), copy('Dans la démo, la modification subsiste dans la même session.', 'In the demo, the move survives a reload in the same session.')],
    ],
  },
  'axinafa-ai': {
    title: copy('Ce qui entre dans le pré-score', 'What goes into the preliminary score'),
    contribution: copy('J’ai développé le prototype du carnet, de la catégorisation des opérations jusqu’au pré-score détaillé et à l’export PDF.', 'I built the financial notebook prototype, from transaction classification to the detailed preliminary score and PDF export.'),
    factors: [
      { weight: 45, label: copy('Régularité', 'Consistency'), detail: copy('Variation des ventes entre les jours actifs.', 'Variation in sales across active days.') },
      { weight: 20, label: copy('Ancienneté', 'Time in business'), detail: copy('Durée d’activité déclarée.', 'Reported time in business.') },
      { weight: 35, label: copy('Volume', 'Sales volume'), detail: copy('Chiffre d’affaires sur la période.', 'Total revenue over the period.') },
    ],
  },
  'axiane-cabinets': {
    title: copy('Le même passage, plusieurs équipes', 'One visit, several teams'),
    contribution: copy('J’ai développé le socle multi-cabinet, de la création d’un espace et de ses accès à la gestion des rendez-vous et des passages patients. J’ai relié à ces passages les demandes d’examens, les ordonnances et la caisse.', 'I built the multi-practice foundation, from setting up a practice and its access controls to managing appointments and patient visits. I connected lab requests, prescriptions and checkout to each visit.'),
    steps: [
      [copy('Accueil', 'Reception'), copy('Le patient est attendu ou se présente au guichet. Son passage sert de référence pour la suite.', 'The patient has an appointment or arrives at reception. Their visit provides a reference for the next steps.')],
      [copy('Prise en charge', 'Care'), copy('La consultation peut transmettre une demande au laboratoire ou une ordonnance à la pharmacie.', 'The consultation can send a lab request or a prescription to the pharmacy.')],
      [copy('Clôture', 'Checkout'), copy('La visite guidée suit aussi la caisse puis la remise d’un document.', 'The walkthrough also follows checkout and document handover.')],
    ],
  },
  'axiane-academy': {
    title: copy('Ce que la fiche doit dire avant l’inscription', 'What a course page should tell you before you enrol'),
    contribution: copy('J’ai développé la plateforme d’apprentissage, du catalogue à la salle de classe, avec progression, quiz et attestations. J’ai aussi construit les outils de gestion des formations, des modules et des leçons côté administration.', 'I built the learning platform from the course catalogue to the classroom, including progress tracking, quizzes and certificates. I also built the admin tools for managing courses, modules and lessons.'),
    steps: [
      [copy('Retrouver sa recherche', 'Return to your search'), copy('Les critères sont dans l’URL. Un lien partagé ouvre la même recherche, même avec JavaScript désactivé.', 'The URL stores the filters. A shared link opens the same search, even with JavaScript disabled.')],
      [copy('Comparer sur les mêmes critères', 'Compare using the same criteria'), copy('Le comparateur présente la durée, le matériel, les prérequis et les livrables dans le même ordre pour chaque formation.', 'The comparison shows duration, equipment, prerequisites and deliverables in the same order for each course.')],
      [copy('Vérifier le travail demandé', 'Check the work involved'), copy('Dans le cours Python, le programme public détaille les modules et le travail à rendre. On peut les consulter sans compte.', 'The public Python course outline lists the modules and what students submit. Anyone can read it without an account.')],
    ],
  },
  'school-reporting': {
    title: copy('Des chiffres que la province peut expliquer', 'Figures the province can explain'),
    contribution: copy('J’ai développé cette application Django de collecte scolaire, depuis les modèles et les formulaires des établissements jusqu’à la validation provinciale et l’export Excel. J’ai aussi construit le retour en correction et la consolidation par commune.', 'I built this Django school reporting application, from the data models and school forms to provincial approval and Excel export. I also built the revision workflow and municipality-level aggregation.'),
    steps: [
      [copy('Enregistrer par établissement', 'Record figures by school'), copy('L’établissement saisit ses effectifs et ses classes par niveau. La province suit les rapports attendus pour la campagne.', 'Each school enters its enrolment and class counts by grade. The province tracks which reports it expects for the campaign.')],
      [copy('Faire relire puis valider', 'Review and approve'), copy('Le gestionnaire valide le rapport dans son périmètre. Une réouverture motivée est enregistrée dans l’historique et rend la saisie à l’établissement.', 'An authorised manager approves the report. Reopening it records a reason in the history and returns it to the school for editing.')],
      [copy('Consolider et exporter', 'Aggregate and export'), copy('La synthèse et les sous-totaux par commune utilisent les rapports validés. Le classeur garde les autres rapports dans un onglet de suivi séparé.', 'The summary and municipal subtotals use approved reports. The workbook lists pending reports in a separate tracking sheet.')],
    ],
  },
  'imex-horizon': {
    title: copy('Du catalogue au formulaire prérempli', 'From catalogue to prefilled form'),
    contribution: copy('J’ai développé le site bilingue, l’espace client et le back-office. J’ai conçu le parcours qui distingue les articles achetables de ceux qui exigent un devis et fait passer ces derniers du catalogue au formulaire de sourcing.', 'I built the bilingual website, customer portal and back office. I designed the flow that distinguishes items available for purchase from those that require a quote and takes the latter from the catalogue to the sourcing form.'),
    steps: [
      [copy('Trouver le produit', 'Find the product'), copy('La recherche mène à la fiche du produit. Le catalogue indique un prix ferme ou une estimation selon le mode de vente.', 'Search leads to the product page. The catalogue shows a fixed price or an estimate according to how the item is sold.')],
      [copy('Séparer les montants', 'Separate the amounts'), copy('Le montant à régler regroupe les lignes à prix ferme. Les lignes sur devis ont leur propre estimation et le transport se calcule selon la destination.', 'The amount to pay includes the fixed-price lines. Items requiring a quote have their own estimate, and shipping is calculated for the destination.')],
      [copy('Reporter la sélection', 'Carry the selection over'), copy('Le formulaire reprend le type de demande, le nom du produit et la quantité. L’équipe chargée du sourcing retrouve les lignes à chiffrer.', 'The form carries over the request type, product name and quantity. The sourcing team can see which items to price.')],
    ],
  },
  'rentwise-africa': {
    title: copy('Rendre les rapports consultables', 'Make the reports easy to explore'),
    contribution: copy('J’ai préparé le bac à sable public avec un portefeuille fictif, une entrée directe vers les rapports et un tableau mensuel lisible au clavier et sur écran tactile.', 'I prepared the public sandbox with a fictional portfolio, a direct entry to the reports, and a monthly table that works with a keyboard or touch screen.'),
    steps: [
      [copy('Entrer dans un portefeuille fictif', 'Open a fictional portfolio'), copy('Un clic ouvre une session d’essai dans le navigateur. Le tableau de bord, les propriétés et le rapport sont en consultation.', 'One click opens a demo session in the browser. The dashboard, properties and report are available to browse.')],
      [copy('Comparer les deux rapports', 'Compare both reports'), copy('L’onglet Pertes & Profits présente le résultat. L’onglet Flux de Trésorerie suit les entrées et les sorties. Le tableau affiche les deux valeurs mensuelles sur une même ligne.', 'The Profit & Loss tab shows profit. The Cash Flow tab tracks money in and out. The table puts both monthly figures in the same row.')],
      [copy('Retrouver les montants de départ', 'Trace the figures back'), copy('L’ouverture reprend les séries de la démo et détaille les deux soustractions. Le résultat et le flux net mesurent deux choses différentes. Les chiffres d’exemple n’expliquent pas l’origine de leur écart.', 'The opening uses the demo series and shows both calculations. Profit and net cash flow measure different things. The sample figures do not explain what caused the gap.')],
    ],
  },
  tondtenga: {
    title: copy('Conserver la saisie jusqu’à sa prise en charge', 'Keep the report until it can be handled'),
    contribution: copy('J’ai travaillé sur le parcours mobile de signalement et la file hors ligne. Cette recette vérifie aussi la séparation entre reprise automatique et correction manuelle.', 'I worked on the mobile reporting flow and the offline queue. This test run also verifies the separation between automatic retry and manual correction.'),
    steps: [
      [copy('Conserver sur le téléphone', 'Keep it on the phone'), copy('Après un échec réseau, le signalement reste dans la file Hive. La recette ferme et rouvre le stockage avant de relancer le service.', 'After a network failure, the report stays in the Hive queue. The test closes and reopens storage before running the service again.')],
      [copy('Relancer le bon envoi', 'Retry the right report'), copy('La file garde les incidents réseau pour un prochain passage. Un refus de validation reste visible et sort des réessais automatiques.', 'The queue keeps network failures for a later retry. A validation rejection remains visible and is skipped during automatic retries.')],
      [copy('Reprendre la saisie', 'Resume editing'), copy('L’écran Flutter rouvre le parcours avec les champs conservés. Le service peut renvoyer le signalement corrigé en gardant son identifiant local.', 'The Flutter screen reopens the form with its saved fields. The service can resend the corrected report with the same local ID.')],
    ],
  },
  'le-tiekson': {
    title: copy('Du choix de cuisson au panier', 'From the cooking choice to the basket'),
    contribution: copy('J’ai développé la vitrine, le catalogue, le panier et la gestion des commandes. Pour le poisson, j’ai aussi relié le choix de cuisson au contrôle côté serveur et à la commande reçue par le restaurant.', 'I built the storefront, catalogue, basket and order management. For fish dishes, I also connected the cooking preference to server-side validation and the order received by the restaurant.'),
    steps: [
      [copy('Trouver le plat', 'Find the dish'), copy('La carte regroupe les plats et les boissons. La recherche d’attiéké au poisson filtre la liste même si on saisit le nom sans accents.', 'The menu groups food and drinks. Searching for attiéké with fish filters the list even when the name is typed without accents.')],
      [copy('Choisir la cuisson et la portion', 'Choose the cooking method and portion'), copy('Le prix unitaire suit la portion. Pour ce plat, l’ajout au panier est disponible une fois la cuisson choisie.', 'The unit price follows the portion size. For this dish, the basket button is enabled once a cooking method is selected.')],
      [copy('Vérifier le montant et conserver le choix', 'Check the amount and keep the selection'), copy('Le devis de l’API confirme le prix. Au panier, le libellé garde la portion et la cuisson, et le sous-total tient compte du nombre d’assiettes.', 'The API quote confirms the price. The basket keeps the portion and cooking method in the line description and multiplies the price by the number of plates.')],
    ],
  },
  'tieris-fashion': {
    title: copy('Du motif à la demande de prix', 'From the pattern to the price enquiry'),
    contribution: copy('J’ai développé la vitrine de l’atelier, le catalogue photographique et le passage de la référence produit dans la demande de prix.', 'I built the workshop website, the photographic catalogue and the handoff of the product reference to the price enquiry.'),
    steps: [
      [copy('Voir la matière', 'See the fabric'), copy('Le catalogue présente 64 photos fournies par l’atelier. Les visiteurs peuvent examiner plus facilement les couleurs et les motifs avant de faire leur choix.', 'The catalogue shows 64 photos supplied by the workshop. Visitors can look closely at the colours and patterns before choosing.')],
      [copy('Garder le bon tissu', 'Keep track of the right fabric'), copy('Chaque photo reçoit une référence, comme TF-01. Le même identifiant reste visible dans la demande de prix.', 'Each photo gets a reference such as TF-01. The same code appears in the price enquiry.')],
      [copy('Laisser l’atelier confirmer', 'Let the workshop confirm'), copy('Le site prépare le message WhatsApp. L’atelier peut ensuite confirmer le prix et le métrage disponible.', 'The website prepares the WhatsApp message. The workshop can then confirm the price and the length available.')],
    ],
  },
  pycompressor: {
    title: copy('Compresser un lot sans bloquer la fenêtre', 'Compress a batch while keeping the window responsive'),
    contribution: copy('J’ai développé l’utilitaire et repris le traitement par lot. Les fichiers de sortie existent avant que l’interface affiche le résultat, et les fichiers en échec restent disponibles pour un nouvel essai.', 'I built the utility and revised the batch workflow. The output files exist before the interface reports a result, and failed files stay available for another attempt.'),
    steps: [
      [copy('Choisir les fichiers', 'Select files'), copy('Un même lot peut contenir des images et des PDF. Les noms de sortie sont réservés pour préserver les fichiers déjà présents.', 'A batch can contain both images and PDFs. Output names are reserved to protect existing files.')],
      [copy('Traiter le lot', 'Process the batch'), copy('Le traitement tourne en arrière-plan. Une file transmet les résultats au fil de l’interface, qui peut continuer à afficher la progression.', 'Processing runs in the background. A queue delivers results to the UI thread, which can keep displaying progress.')],
      [copy('Contrôler les sorties', 'Check the outputs'), copy('Le bilan affiche la taille mesurée des fichiers créés. Les captures montrent la recette native sur un JPEG et un PDF de synthèse.', 'The summary displays the measured sizes of the new files. The screenshots show the desktop test run on a synthetic JPEG and PDF.')],
    ],
  },
  fasopport: {
    title: copy('De l’avis publié au score', 'From a published tender to a score'),
    contribution: copy('J’ai développé le backend Laravel et le frontend Vue, de la collecte d’offres aux espaces candidat et entreprise. J’ai construit le pipeline d’ingestion et rendu le score de rapprochement explicable critère par critère.', 'I built the Laravel backend and Vue frontend, from collecting opportunities to the candidate and employer workspaces. I built the ingestion pipeline and made the matching score explainable criterion by criterion.'),
    steps: [
      [copy('Collecter', 'Collect'), copy('Plusieurs sources alimentent le produit en avis. Les documents passent par une chaîne d’extraction et de structuration.', 'Several sources feed notices into the product. Documents go through extraction and structuring.')],
      [copy('Rapprocher', 'Match'), copy('Un profil exprime des préférences. Le moteur compare notamment son secteur, sa région et ses mots-clés avec ceux de l’avis.', 'A profile captures preferences. The engine compares fields such as sector, region and keywords against the notice.')],
      [copy('Ouvrir le détail', 'Inspect the breakdown'), copy('Les contributions restent visibles pour expliquer pourquoi un avis monte ou descend dans les résultats.', 'Individual contributions stay visible to explain why an opportunity ranks higher or lower.')],
    ],
  },
  'faso-pratique': {
    title: copy('Avant de perdre la connexion', 'Before the connection drops'),
    contribution: copy('J’ai travaillé sur les fiches sourcées, la lecture hors connexion et l’export public de démonstration.', 'I worked on source-backed listings, offline reading and the public demonstration export.'),
    steps: [
      [copy('Trouver un atelier', 'Find a repair shop'), copy('Recherche « réparateur téléphone » à Bobo-Dioulasso et ouvre la fiche fictive de l’Atelier Déclic Mobile.', 'Search for “réparateur téléphone” in Bobo-Dioulasso and open the fictional Atelier Déclic Mobile listing.')],
      [copy('Regarder la source', 'Check the source'), copy('La fiche sépare la description des sources et des dates. Le lecteur voit quand l’information a été revue.', 'The listing separates its description from sources and dates. Readers can see when the information was reviewed.')],
      [copy('Garder le guide', 'Save the guide'), copy('Enregistre le guide sur l’appareil. La lecture hors ligne réutilise cette copie jusqu’à son expiration, dans un délai maximal de 24 heures.', 'Save the guide on your device. Offline reading uses that copy until it expires, after no more than 24 hours.')],
    ],
  },
  civilisation: {
    title: copy('Contourner l’eau, une case à la fois', 'Getting around water one tile at a time'),
    contribution: copy('Dans ce projet d’équipe, j’ai travaillé sur l’IA, le déplacement des barbares par recherche en largeur et la compilation. J’ai ensuite porté le jeu SDL2 dans le navigateur.', 'In this team project I worked on AI, barbarian movement using breadth-first search, and the build. I later ported the SDL2 game to the browser.'),
    steps: [
      [copy('Avancer d’un tour', 'Advance a turn'), copy('Lance une partie, puis passe au tour suivant avec N au clavier ou le bouton sur téléphone.', 'Start a game, then advance a turn with N on the keyboard or the button on a phone.')],
      [copy('Explorer les cases accessibles', 'Explore reachable tiles'), copy('Le déplacement des barbares s’appuie sur une recherche en largeur. Les tests vérifient notamment qu’une unité contourne un obstacle d’eau.', 'Barbarian movement uses breadth-first search. Tests include checking that a unit goes around a water obstacle.')],
      [copy('Changer les obstacles dans le Lab', 'Change the obstacles in the Lab'), copy('Le plateau du Lab reprend cette idée sur une grille simplifiée et ajoute A* pour comparer les cases explorées.', 'The Lab applies the idea on a simplified board and adds A* to compare the tiles each search explores.')],
    ],
  },
};

export const caseStoryFor = slug => Object.hasOwn(caseStories, slug) ? caseStories[slug] : undefined;
