export const credentialShelves = [
  { id: 'data-ai', categories: ['data', 'ai'], label: { fr: 'Data & IA', en: 'Data & AI' }, color: '#b5a2ff', related: '/laboratoire/' },
  { id: 'dev', categories: ['dev', 'mobile'], label: { fr: 'Développement', en: 'Development' }, color: '#8de4d6', related: '/projets/?filtre=engineering#dossiers' },
  { id: 'cyber-cloud', categories: ['cyber', 'cloud'], label: { fr: 'Cyber & cloud', en: 'Cyber & cloud' }, color: '#f8bf8c', related: '/projets/axiane-cabinets/' },
  { id: 'management', categories: ['management', 'finance'], label: { fr: 'Gestion', en: 'Management' }, color: '#f5a9c5', related: '/projets/tns-prospector/' },
];

export function matchesCredentialShelf(item, shelf) {
  return shelf === 'all' || Boolean(credentialShelves.find(entry => entry.id === shelf)?.categories.includes(item.category));
}
