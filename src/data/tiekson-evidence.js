export const tieksonObservation = '2026-12-08';
export const tieksonPortions = [
  { id: 'small', name: { fr: 'Petite', en: 'Small' }, unitTotal: 500 },
  { id: 'medium', name: { fr: 'Moyenne', en: 'Medium' }, unitTotal: 700 },
  { id: 'large', name: { fr: 'Grande', en: 'Large' }, unitTotal: 1000 },
];
export const tieksonCooking = [
  { id: 'grilled', name: { fr: 'Grillé', en: 'Grilled' } },
  { id: 'fried', name: { fr: 'Frit', en: 'Fried' } },
];
export const tieksonQuote = (portion, quantity) => portion.unitTotal * quantity;
