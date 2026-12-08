import { collectionOrder } from './atelier.js';
import { explorations, getText, notableProjects, projects } from './projects.js';
import { frenchPath, languageForPath, localizeHref } from './language-routes.js';

const words = (fr, en) => ({ fr, en });

export const publicNames = {
  'axiane-cabinets': 'AXIANE Care',
  fasopport: 'Fas’Opport',
  'axinafa-ai': 'AxiNafa',
  'faso-pratique': 'Faso Pratique',
  'axiane-academy': 'AXIANE Academy',
  'le-tiekson': 'Le Tiekson',
};

export const collected = [...projects, ...notableProjects, ...explorations];
export const boboVisitHref = '/world/bobo/?vue=visite';
export const projectHref = (slug) => '/projets/' + slug + '/';
export const projectName = (project, language) => publicNames[project.slug] ?? getText(project.title, language).split(' — ')[0];
export const orderedProjects = collectionOrder.map((slug) => collected.find((project) => project.slug === slug));

export const editorial = {
  flagship: {
    title: words('Projets phares', 'Flagship projects'),
    slugs: ['axiane-cabinets', 'le-tiekson', 'fasopport', 'faso-pratique', 'axinafa-ai', 'civilisation', 'ankata'],
  },
  products: { title: words('Logiciels métier', 'Business software'), slugs: ['axiane-academy', 'school-reporting', 'rentwise-africa'] },
  engineering: { title: words('Ingénierie & données', 'Engineering & data'), slugs: ['sql67', 'pycompressor', 'advent-of-code', 'netflix-catalogue'] },
  academic: { title: words('Projets d’équipe', 'Team projects'), slugs: ['tns-prospector', 'walipark', 'mototigui'] },
  web: { title: words('Applications web & mobiles', 'Web & mobile apps'), slugs: ['tondtenga', 'glow-soft', 'tieris-fashion', 'salon-shine'] },
  archives: { title: words('Archives', 'Archives'), slugs: ['imex-horizon', 'quick-menu-africa', 'grill-go', 'vetements-bf', 'delices-de-mira', 'sweet-site-studio'] },
};

export const themes = {
  data: { title: words('IA & données', 'AI & data'), slugs: ['fasopport', 'axinafa-ai', 'axiane-academy', 'netflix-catalogue'] },
  collaborative: { title: words('Académiques & collaboratifs', 'Academic & team projects'), slugs: ['civilisation', 'tns-prospector', 'sql67', 'walipark', 'mototigui'] },
  experiments: { title: words('Expérimentations', 'Experiments'), slugs: ['civilisation', 'axinafa-ai', 'pycompressor', 'quick-menu-africa', 'advent-of-code'] },
};

export const journal = [
  {
    id: 'bobo',
    title: 'Bobo-Dioulasso',
    region: words('Burkina Faso', 'Burkina Faso'),
    chapter: words('Apprendre sur le terrain', 'Learning in the field'),
    description: words(
      'Mes classes préparatoires en mathématiques, le club de génie logiciel et les campagnes de prévention du paludisme ont façonné mon rapport au terrain.',
      'Preparatory mathematics classes, the software engineering club and malaria prevention campaigns shaped the way I engage with communities.',
    ),
    story: words(
      'À la CPGE MENAPLN Bobo, j’ai poursuivi mes études scientifiques et animé des ateliers au sein du club de génie logiciel. Mon engagement communautaire m’a aussi amené à travailler directement auprès des familles.',
      'At CPGE MENAPLN Bobo, I continued my science studies and ran workshops through the software engineering club. Community work also brought me into direct contact with families.',
    ),
    proof: { href: projectHref('faso-pratique'), label: words('Découvrir Faso Pratique', 'Explore Faso Pratique') },
  },
  {
    id: 'chiba',
    title: 'Chiba',
    region: words('Japon · 2023', 'Japan · 2023'),
    chapter: words('Penser par la preuve', 'Thinking through proof'),
    description: words('J’ai représenté le Burkina Faso à l’Olympiade internationale de mathématiques en 2023.', 'I represented Burkina Faso at the International Mathematical Olympiad in 2023.'),
    story: words('J’aime le moment où un raisonnement devient assez clair pour être expliqué et vérifié. Je retrouve ce plaisir quand je teste un algorithme, un parcours utilisateur ou les hypothèses derrière une décision.', 'I enjoy the point at which a line of reasoning becomes clear enough to explain and verify. I find the same satisfaction in testing an algorithm, a user journey or the assumptions behind a decision.'),
    proof: { href: 'https://www.imo-official.org/results/individual/year/2023/', label: words('Consulter le registre officiel de l’IMO', 'See the official IMO record') },
  },
  {
    id: 'nancy',
    title: 'Nancy',
    region: words('France · Depuis 2025', 'France · Since 2025'),
    chapter: words('Construire en équipe', 'Building as a team'),
    description: words('À Télécom Nancy, je relie les mathématiques, le génie logiciel et l’IA à des projets d’équipe.', 'At Télécom Nancy, I connect mathematics, software engineering and AI through team projects.'),
    story: words('Le moteur des Incivilisés m’a confronté aux règles d’un jeu au tour par tour, au calcul de chemins et à l’intégration du travail de plusieurs personnes. Chez Télécom Nancy Services, j’ai aussi travaillé sur la coordination de projets.', 'The Uncivilized game engine brought together turn-based rules, pathfinding and the work of several contributors. At Télécom Nancy Services, I also worked on coordinating projects.'),
    proof: { href: projectHref('civilisation'), label: words('Voir Les Incivilisés', 'See The Uncivilized') },
  },
  {
    id: 'schiltigheim',
    title: 'Schiltigheim',
    region: words('France · Depuis 2026', 'France · Since 2026'),
    chapter: words('Appliquer l’IA aux opérations', 'Applying AI to operations'),
    description: words('Je poursuis mon cycle ingénieur en alternance chez Sopra Steria Next, au sein de l’équipe AI & Smart Ops.', 'I am continuing my engineering degree through an apprenticeship with the AI & Smart Ops team at Sopra Steria Next.'),
    story: words('L’IA appliquée et l’efficacité des opérations sont au cœur de mon alternance. En parallèle, je continue d’explorer les choix d’architecture, l’automatisation et le rôle de l’utilisateur dans les systèmes que je développe.', 'Applied AI and operational efficiency are central to my apprenticeship. Alongside it, I continue to explore architectural choices, automation and the role of the user in the systems I build.'),
    proof: { href: '/laboratoire/', label: words('Entrer dans le laboratoire', 'Enter the lab') },
  },
];

export const directNav = [
  { href: '/', label: words('Accueil', 'Home') },
  { href: '/projets/', label: words('Projets', 'Projects') },
  { href: '/parcours/', label: words('Parcours', 'Journey') },
  { href: '/laboratoire/', label: words('Armel’s Lab', 'Armel’s Lab'), shortLabel: words('Lab', 'Lab') },
  { href: '/bibliotheque/', label: words('Bibliothèque', 'Library'), shortLabel: words('Biblio', 'Library') },
  { href: '/contact/', label: words('Contact', 'Contact') },
];

const pageNames = {
  home: words('Accueil', 'Home'), projects: words('Projets', 'Projects'), journey: words('Parcours', 'Journey'),
  library: words('Bibliothèque', 'Library'), lab: words('Armel’s Lab', 'Armel’s Lab'), contact: words('Contact', 'Contact'),
  missing: words('Un détour', 'A detour'),
};

export function pageTitle(page, language) {
  return (page.kind === 'project' ? projectName(page.project, language) : pageNames[page.kind][language]) + ' — Armel KI';
}

export function getPage(pathname, hash) {
  const page = getFrenchPage(frenchPath(pathname), hash);
  return page.redirect ? { ...page, redirect: localizeHref(page.redirect, languageForPath(pathname)) } : page;
}

function getFrenchPage(pathname, hash) {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const places = { bobo: 'lycee-scientifique', chiba: 'imo-2023', nancy: 'telecom-nancy', schiltigheim: 'sopra-smart-ops' };
  const place = hash.slice(1);
  const stop = Object.hasOwn(places, place) ? places[place] : null;
  if (cleanPath === '/world/bobo') return { kind: 'journey', redirect: '/parcours/#escale-lycee-scientifique' };
  if (cleanPath === '/world' || cleanPath === '/terrain') return { kind: 'journey', redirect: stop ? '/parcours/#escale-' + stop : '/parcours/#voyage' };
  if (cleanPath === '/contact') return { kind: 'contact' };
  if (cleanPath === '/projets') return { kind: 'projects' };
  if (cleanPath === '/parcours') return { kind: 'journey' };
  if (cleanPath === '/bibliotheque') return { kind: 'library' };
  if (cleanPath === '/laboratoire') return { kind: 'lab' };
  if (cleanPath.startsWith('/projets/')) {
    const project = collected.find(item => cleanPath === '/projets/' + item.slug);
    return project ? { kind: 'project', project } : { kind: 'missing' };
  }
  if (cleanPath !== '/') return { kind: 'missing' };
  const id = hash.slice(1);
  const former = collected.find(item => id === item.slug);
  if (former) return { kind: 'project', project: former, redirect: projectHref(former.slug) };
  if (id === 'projets') return { kind: 'projects', redirect: '/projets/' };
  if (['parcours', 'certifications', 'a-propos', 'expertise', 'contact'].includes(id)) {
    return { kind: 'journey', redirect: '/parcours/' + (id !== 'parcours' ? hash : '') };
  }
  if (id === 'atelier' || id.startsWith('atelier-')) return { kind: 'lab', redirect: '/laboratoire/' + (id === 'atelier' ? '' : hash) };
  if (stop) return { kind: 'journey', redirect: '/parcours/#escale-' + stop };
  return { kind: 'home' };
}
