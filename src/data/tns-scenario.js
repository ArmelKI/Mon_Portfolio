// Fictional dossiers and milestone labels from seed_scenario in the private demo.
export const tnsStatuses = {
  upcoming: { fr: 'À venir', en: 'Upcoming' },
  active: { fr: 'En cours', en: 'In progress' },
  done: { fr: 'Terminé', en: 'Done' },
};

export const tnsDossiers = {
  horizon: { client: 'Atelier Horizon', project: { fr: 'Portail des ateliers', en: 'Workshop portal' } },
  delta: { client: 'Collectif Delta', project: { fr: 'Annuaire des formations', en: 'Training directory' } },
  lumen: { client: 'Maison Lumen', project: { fr: 'Suivi des inscriptions', en: 'Enrolment tracking' } },
};

export const initialMilestones = [
  { id: 'framing', dossier: 'horizon', status: 'done', date: '2026-11-29', title: { fr: 'Atelier de cadrage', en: 'Scoping workshop' } },
  { id: 'content', dossier: 'horizon', status: 'done', date: '2026-12-06', title: { fr: 'Inventaire des contenus', en: 'Content inventory' } },
  { id: 'design', dossier: 'horizon', status: 'active', date: '2026-12-12', title: { fr: 'Maquette du parcours', en: 'Journey wireframe' } },
  { id: 'approval', dossier: 'horizon', status: 'active', date: '2026-12-16', title: { fr: 'Validation des contenus', en: 'Approve content' } },
  { id: 'pilot', dossier: 'horizon', status: 'upcoming', date: '2027-01-06', title: { fr: 'Mise en ligne pilote', en: 'Pilot launch' } },
];

export function readMilestones(snapshot) {
  if (!snapshot) return initialMilestones;
  try {
    const records = JSON.parse(snapshot);
    if (Array.isArray(records) && records.every(record =>
      typeof record?.id === 'string' && Object.hasOwn(tnsDossiers, record.dossier) && Object.hasOwn(tnsStatuses, record.status) &&
      typeof record.title?.fr === 'string' && typeof record.title.en === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(record.date) && Number.isFinite(Date.parse(record.date))
    )) return records;
  } catch { /* Start from the published fictional scenario if local storage is unavailable or malformed. */ }
  return initialMilestones;
}
