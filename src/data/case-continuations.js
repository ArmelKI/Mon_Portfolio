const link = (href, fr, en, noteFr, noteEn) => ({
  href, label: { fr, en }, detail: { fr: noteFr, en: noteEn },
});

export const caseContinuations = {
  ankata: [
    link('/projets/mototigui/#dossier-vente', 'Suivre une vente dans Flutter', 'Follow a sale in Flutter',
      'Dans MotoTigui, le vendeur et le caissier partagent un dossier du devis à la livraison.',
      'In MotoTigui, the seller and cashier share a record from quote to delivery.'),
    link('/bibliotheque/?attestation=24#attestation-24', 'Ouvrir mon attestation de développement mobile', 'Open my mobile development certificate',
      'Retrouve la formation Meta et le justificatif dans la bibliothèque.',
      'Find the Meta course and its certificate in the library.'),
  ],
  mototigui: [
    link('/projets/ankata/', 'Choisir une place dans Ankata', 'Choose a seat in Ankata',
      'Un autre parcours Flutter, avec une place à choisir avant la confirmation.',
      'Another Flutter workflow, where you choose a seat before confirming.'),
  ],
  'tns-prospector': [
    link('/parcours/#escale-telecom-nancy', 'Revenir à mon arrivée à Télécom Nancy', 'Go back to my arrival at Télécom Nancy',
      'La formation d’ingénieur et mes premiers projets d’équipe à Nancy.',
      'My engineering programme and first team projects in Nancy.'),
    link('/bibliotheque/?attestation=31#attestation-31', 'Ouvrir mon attestation de gestion de projet', 'Open my project management certificate',
      'Le parcours classique du MOOC et son justificatif.',
      'The core project management course and its certificate.'),
  ],
  'axinafa-ai': [
    link('/projets/rentwise-africa/#lecture-mensuelle', 'Comparer résultat et trésorerie', 'Compare profit and cash flow',
      'Passe du carnet de ventes au rapport mensuel de Rentwise.',
      'Go from the sales journal to Rentwise’s monthly report.'),
  ],
  civilisation: [
    link('/laboratoire/#atelier-civilisation', 'Comparer deux recherches de chemin', 'Compare two pathfinding searches',
      'Déplace un obstacle et compare ce que BFS et A* explorent sur un même plateau.',
      'Move an obstacle and compare what BFS and A* explore on the same board.'),
  ],
  sql67: [
    link('/projets/netflix-catalogue/#comptage-pays', 'Comparer deux règles de comptage', 'Compare two counting rules',
      'Le notebook Netflix montre comment la règle choisie change le classement des pays.',
      'The Netflix notebook shows how the counting rule changes the country rankings.'),
    link('/bibliotheque/?attestation=4#attestation-4', 'Ouvrir mon attestation d’analyse SQL', 'Open my SQL data analysis certificate',
      'Le cours sur les tableurs et SQL, avec son justificatif.',
      'The course on spreadsheets and SQL, with its certificate.'),
  ],
  'netflix-catalogue': [
    link('/bibliotheque/?attestation=2#attestation-2', 'Ouvrir mon attestation Python Data Analytics', 'Open my Python Data Analytics certificate',
      'Retrouve l’attestation de Meta et le lien de vérification.',
      'Find the Meta certificate and its verification link.'),
  ],
  'faso-pratique': [
    link('/parcours/#escale-lycee-scientifique', 'Retrouver Bobo-Dioulasso dans mon parcours', 'Find Bobo-Dioulasso in my journey',
      'Le lycée scientifique, mes années à Bobo et le départ pour les Olympiades.',
      'Science high school, my years in Bobo and the journey to the Olympiad.'),
  ],
};
