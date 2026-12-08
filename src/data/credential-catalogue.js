import { certifications } from './certifications.js';
import { credentialTimestamp } from './credential-date.js';
import { credentialShelves, matchesCredentialShelf } from './credential-shelves.js';

const skillsFr = {
  1: ['IA générative', 'Grands modèles de langage', 'Conception de prompts'],
  2: ['Pandas', 'Matplotlib', 'Modélisation des données'],
  3: ['BigQuery', 'Cloud Storage', 'Mégadonnées'],
  4: ['Analyse sur tableur', 'SQL et PostgreSQL', 'Tableau'],
  5: ['Indicateurs de performance', 'Méthode OSEMN', 'Qualité des données'],
  6: ['Éthique des données', 'Analyse', 'Écosystèmes de données'],
  7: ['Écosystème des données', 'Cycle de vie des données', 'Bases de l’analyse'],
  8: ['Collecte de données web', 'Python', 'Extraction de données'],
  9: ['Bases de Python', 'Types de données', 'Listes'],
  10: ['Culture de l’IA', 'Éthique', 'Impact sociétal'],
  11: ['Modélisation prédictive', 'Génération de données', 'Analyse avancée'],
  12: ['Collecte de données web', 'Beautiful Soup', 'Analyse du HTML'],
  13: ['Traitement automatique du langage', 'Statistiques', 'Analyse de texte'],
  14: ['IA générative', 'Intégration Python', 'Programmation assistée'],
  15: ['Conception de prompts', 'Génération de texte', 'Génération d’images'],
  16: ['Recherche scientifique', 'ChatGPT', 'Analyse de données'],
  17: ['Bing Chat', 'Productivité', 'Assistant IA'],
  18: ['Cybersécurité', 'Gestion des risques', 'Conformité'],
  19: ['Réponse aux incidents', 'Éthique de la sécurité', 'Défense en profondeur'],
  20: ['Sécurité réseau', 'TCP/IP', 'VPN et pare-feu'],
  21: ['Sécurité cloud', 'Responsabilité partagée', 'Gestion des identités et des accès'],
  22: ['Gestion des risques', 'Mesures de sécurité', 'Menaces'],
  23: ['Tests d’intrusion', 'Burp Suite', 'Sécurité web'],
  24: ['Développement mobile', 'Android et iOS', 'Interfaces mobiles'],
  25: ['Développement mobile', 'Android et iOS', 'Interfaces mobiles'],
  26: ['Linux', 'Scripts Bash', 'Administration système'],
  27: ['Linux', 'SQL', 'Assistance technique'],
  28: ['Git', 'GitHub', 'Gestion de versions'],
  29: ['Excel', 'Modélisation', 'Valorisation'],
  30: ['Analyse des besoins', 'Modélisation de processus', 'Parties prenantes'],
  31: ['Gestion de projet', 'Découpage des tâches', 'Gestion des risques'],
  32: ['Méthodes agiles', 'Scrum', 'Sprints'],
  33: ['Stratégie produit', 'Lean Startup', 'Prototypage'],
  34: ['Entrepreneuriat', 'Modèle économique', 'Stratégie'],
  35: ['Innovation', 'TRIZ', 'Résolution de problèmes'],
};

const inEnglish = { 4: ['Spreadsheet analysis', 'SQL and PostgreSQL', 'Tableau'] };
const allPages = { 32: 2, 33: 2, 34: 2, 35: 2 };

export function credentialSkills(item, language) {
  return (language === 'fr' ? skillsFr[item.id] : inEnglish[item.id]) ?? item.skills;
}

export const credentialPages = id => allPages[id] ?? 1;
export const credentialYear = item => item.date.match(/\b\d{4}\b/)?.[0];
export const credentialYears = [...new Set(certifications.map(credentialYear).filter(Boolean))].sort().reverse();
export const credentialProviders = [...new Set(certifications.map(item => item.provider))].sort((a, b) => a.localeCompare(b, 'fr'));
export const initialCredentialFilters = { q: '', rayon: 'all', annee: 'all', organisme: 'all' };

export function credentialFilters(search) {
  const params = new URLSearchParams(search);
  return {
    q: (params.get('q') ?? '').slice(0, 100),
    rayon: credentialShelves.find(item => item.id === params.get('rayon'))?.id ?? 'all',
    annee: credentialYears.includes(params.get('annee')) ? params.get('annee') : 'all',
    organisme: credentialProviders.includes(params.get('organisme')) ? params.get('organisme') : 'all',
  };
}

const normalise = text => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
  .replace(/[^a-z0-9+#]+/g, ' ').trim();

export function findCredentials({ q, rayon, annee, organisme }) {
  const terms = normalise(q).split(' ').filter(Boolean);
  return certifications.filter(item => {
    if (!matchesCredentialShelf(item, rayon)
      || (annee !== 'all' && credentialYear(item) !== annee)
      || (organisme !== 'all' && item.provider !== organisme)) return false;
    const index = normalise([item.title, item.provider, ...credentialSkills(item, 'fr'), ...credentialSkills(item, 'en')].join(' '));
    return terms.every(term => index.includes(term));
  }).sort((first, second) => credentialTimestamp(second.date) - credentialTimestamp(first.date));
}
