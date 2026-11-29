// Site-side navigation for the docs shell: the catalog groups plus a Resources
// section for the guide pages. Composed here on purpose — catalog.ts stays
// component-only.

import { menuItems } from './catalog';
import type { MenuItem, MenuItemChild } from './catalog';
import type { BranchedMenuItem } from '../components/BranchedMenu';

export interface GuidePage {
  /** Route value shared by the sidebar, the search and App routing. */
  value: string;
  /** Real pathname behind the value. */
  path: string;
  label: string;
}

// The four pages rendered inside the docs shell but outside the component
// catalog. /docs is Introduction; the other three own their pathname.
export const guidePages: GuidePage[] = [
  { value: 'introduction', path: '/docs', label: 'Introduction' },
  { value: 'theming', path: '/theming', label: 'Theming' },
  { value: 'changelog', path: '/changelog', label: 'Changelog' },
  { value: 'license', path: '/license', label: 'License' },
];

const guidePathByValue = new Map(guidePages.map(({ value, path }) => [value, path]));

/** Sidebar/search route value -> pathname. Component values become /components/<value>. */
export const resolveRouteValue = (value: string): string =>
  guidePathByValue.get(value) ?? `/components/${value}`;

/** Pathname -> route value, for reading the route on boot and on popstate. */
export const routeValueByPath: Record<string, string> = Object.fromEntries(
  guidePages.map(({ path, value }) => [path, value]),
);

// Sidebar order: Introduction as a standalone leaf on top (it is the docs home),
// then Resources with the three guide pages, then the catalog groups unchanged.
export const docsNavItems: BranchedMenuItem[] = [
  { value: 'introduction', label: 'Introduction' },
  {
    label: 'Resources',
    children: guidePages
      .filter(({ value }) => value !== 'introduction')
      .map(({ value, label }) => ({ value, label })),
  },
  ...menuItems.filter((item) => item.value !== 'introduction'),
];

const groupItems = menuItems.filter(
  (item): item is MenuItem & { children: MenuItemChild[] } =>
    Array.isArray(item.children) && item.children.length > 0,
);

/** Catalog groups for the Introduction page: label, first component as the entry point, size. */
export const componentGroupLinks = groupItems.map((item) => ({
  label: item.label,
  href: `/components/${item.children[0].value}`,
  count: item.children.length,
}));

/** Total component count, derived so the prose can never drift from the catalog. */
export const componentCount = groupItems.reduce((sum, item) => sum + item.children.length, 0);
