// Règles du prototype public AxiNafa, lib/categorize.ts, adaptées à une saisie sans serveur.
export const operationLabels = {
  sale: ['Vente', 'Sale'], stock: ['Achat de stock', 'Stock purchase'], transport: ['Transport', 'Transport'],
  debt: ['Dette client', 'Customer debt'], other: ['Autre', 'Other'], income: ['Entrée', 'Income'],
  expense: ['Sortie', 'Expense'], potential: ['Entrée potentielle', 'Potential income'],
};

export const axinafaRules = [
  { id: 'sale', flow: 'income', keywords: 'vente|vendu|vendre|vendue|recette|client paye|encaisse|encaissement|jus|gain|entree|vend' },
  { id: 'stock', flow: 'expense', keywords: 'achat|achete|acheter|stock|marchandise|appro|approvisionnement|fournisseur|matiere|ingredient|sucre|fruit|bouteille|glace' },
  { id: 'transport', flow: 'expense', keywords: 'transport|taxi|moto|carburant|essence|deplacement|livraison|bus|trajet' },
  { id: 'debt', flow: 'potential', keywords: 'dette|credit|doit|avance|creance|rembourse|remboursement|a payer plus tard|credit client' },
  { id: 'other', flow: 'expense', keywords: 'divers|autre|frais|depense|charge' },
];

export function classifyOperation(description) {
  const normalized = description.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/\s+/g, ' ').trim();
  const scored = axinafaRules.map(rule => ({
    id: rule.id,
    flow: rule.flow,
    matched: rule.keywords.split('|').filter(word => normalized.includes(word)),
  }));
  return scored.reduce((best, candidate) => candidate.matched.length > best.matched.length ? candidate : best);
}
