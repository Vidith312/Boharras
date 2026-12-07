export type PageRoute = 'home' | 'catalogue' | 'ot-kit' | 'heritage' | 'contact';

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '#/',
  catalogue: '#/catalogue',
  'ot-kit': '#/ot-kit',
  heritage: '#/heritage',
  contact: '#/contact',
};

export function parseHashRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase().trim();
  if (cleaned === 'catalogue' || cleaned === 'surgical-line') return 'catalogue';
  if (cleaned === 'ot-kit' || cleaned === 'compare') return 'ot-kit';
  if (cleaned === 'heritage' || cleaned === 'story') return 'heritage';
  if (cleaned === 'contact' || cleaned === 'inquiry') return 'contact';
  return 'home';
}
