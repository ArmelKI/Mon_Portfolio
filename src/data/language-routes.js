const sections = {
  projets: 'projects',
  parcours: 'journey',
  laboratoire: 'lab',
  bibliotheque: 'library',
  contact: 'contact',
  world: 'world',
  terrain: 'terrain',
  '404.html': '404.html',
};

const frenchSections = Object.fromEntries(Object.entries(sections).map(([fr, en]) => [en, fr]));

export function languageForPath(pathname) {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fr';
}

export function frenchPath(pathname) {
  if (languageForPath(pathname) === 'fr') return pathname;
  const [, , section = '', ...rest] = pathname.split('/');
  if (!section) return '/';
  if (!Object.hasOwn(frenchSections, section)) return pathname;
  return '/' + [frenchSections[section], ...rest].join('/');
}

export function localizeHref(href, language) {
  if (language !== 'en' || !href?.startsWith('/') || href.startsWith('//')) return href;
  const suffixAt = href.search(/[?#]/);
  const pathname = suffixAt < 0 ? href : href.slice(0, suffixAt);
  const suffix = suffixAt < 0 ? '' : href.slice(suffixAt);
  if ((pathname === '/demos/quick-menu-caisse/' || pathname === '/demos/mira-avis/') && !suffix) return pathname + '?lang=en';
  if (pathname === '/') return '/en/' + suffix;
  const [, section, ...rest] = pathname.split('/');
  if (!Object.hasOwn(sections, section)) return href;
  return '/en/' + [sections[section], ...rest].join('/') + suffix;
}
