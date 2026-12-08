export const credentialShelves = [
  { id: 'data-ai', categories: ['data', 'ai'], label: { fr: 'Data & IA', en: 'Data & AI' }, color: '#b5a2ff' },
  { id: 'dev', categories: ['dev', 'mobile'], label: { fr: 'Développement', en: 'Development' }, color: '#8de4d6' },
  { id: 'cyber-cloud', categories: ['cyber', 'cloud'], label: { fr: 'Cyber & cloud', en: 'Cyber & cloud' }, color: '#f8bf8c' },
  { id: 'management', categories: ['management', 'finance'], label: { fr: 'Gestion', en: 'Management' }, color: '#f5a9c5' },
];

export function matchesCredentialShelf(item, shelf) {
  return shelf === 'all' || Boolean(credentialShelves.find(entry => entry.id === shelf)?.categories.includes(item.category));
}

const practice = (href, name, fr, en) => ({ href, name, detail: { fr, en } });
const ankata = practice('/projets/ankata/', 'Ankata', 'Une recherche de trajets, un choix de place et un récapitulatif dans Flutter.', 'Trip search, seat selection and a review screen in Flutter.');
const prospection = practice('/projets/tns-prospector/#jalon', 'Prospection TNS', 'Un jalon à déplacer dans le dossier d’un projet fictif.', 'Move a milestone in a fictional project.');
export const credentialPractice = {
  2: practice('/projets/netflix-catalogue/#comptage-pays', 'Catalogue Netflix', 'Comparer deux méthodes de comptage à partir d’un notebook d’analyse Python.', 'Compare two counting methods from a Python analysis notebook.'),
  4: practice('/projets/sql67/#execution', 'SQL67', 'Suivre une requête SQL à travers les étapes de traduction du compilateur.', 'Follow a SQL query through the compiler’s translation stages.'),
  9: practice('/projets/pycompressor/#comparateur', 'PyCompressor', 'Comparer les sorties JPEG d’un utilitaire écrit en Python.', 'Compare JPEG outputs from a utility written in Python.'),
  24: ankata,
  25: ankata,
  29: practice('/projets/rentwise-africa/#lecture-mensuelle', 'Rentwise Africa', 'Comparer le résultat et les flux de trésorerie sur six mois fictifs.', 'Compare profit and cash flow over six months of fictional data.'),
  30: prospection,
  31: prospection,
};
