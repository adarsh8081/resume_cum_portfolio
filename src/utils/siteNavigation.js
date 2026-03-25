export const DEFAULT_SITE_NAV_LINKS = [
  { id: 'nav-home', label: 'Home', href: '/' },
  { id: 'nav-skills', label: 'Capabilities', href: '/capabilities' },
  { id: 'nav-experience', label: 'Timeline', href: '/experience' },
  { id: 'nav-projects', label: 'Projects', href: '/projects' },
  { id: 'nav-proof', label: 'Proof', href: '/proof' },
  { id: 'nav-media', label: 'Media', href: '/media' },
  { id: 'nav-contact', label: 'Contact', href: '/contact' },
];

const SECTION_ROUTE_MAP = {
  '#hero': '/',
  '#skills': '/capabilities',
  '#experience': '/experience',
  '#projects': '/projects',
  '#gallery': '/proof',
  '#proof': '/proof',
  '#media': '/media',
  '#contact': '/contact',
};

export function normalizeSiteHref(value) {
  const href = (value || '').trim();
  if (!href) return '/';
  if (SECTION_ROUTE_MAP[href]) return SECTION_ROUTE_MAP[href];
  return href;
}

export function isExternalHref(href) {
  return /^(mailto:|tel:|https?:\/\/|\/\/)/i.test(href);
}

export function isActiveRoute(pathname, href) {
  const target = normalizeSiteHref(href);

  if (!target.startsWith('/')) return false;
  if (target === '/') return pathname === '/';
  return pathname === target || pathname.startsWith(`${target}/`);
}
