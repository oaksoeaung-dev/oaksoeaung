import { BreadcrumbItem, NavGroup, NavItem } from '../models/layout.model';

function matches(item: NavItem, url: string): boolean {
  return !!item.path && (url === item.path || url.startsWith(`${item.path}/`));
}

function findTrail(items: NavItem[], url: string): NavItem[] | null {
  for (const item of items) {
    const below = item.children ? findTrail(item.children, url) : null;
    if (below) {
      return [item, ...below];
    }
    if (matches(item, url)) {
      return [item];
    }
  }
  return null;
}

function toBreadcrumb(item: NavItem): BreadcrumbItem {
  return { label: item.label, path: item.path };
}

function withPage(trail: NavItem[], url: string, pageTitle?: string): BreadcrumbItem[] {
  const items = trail.map(toBreadcrumb);
  return pageTitle && trail.at(-1)?.path !== url ? [...items, { label: pageTitle }] : items;
}

export function breadcrumbsFor(
  url: string,
  groups: NavGroup[],
  ungrouped: NavItem[],
  pageTitle?: string,
): BreadcrumbItem[] {
  for (const group of groups) {
    const trail = findTrail(group.items, url);
    if (trail) {
      return [{ label: group.label }, ...withPage(trail, url, pageTitle)];
    }
  }
  return withPage(findTrail(ungrouped, url) ?? [], url, pageTitle);
}
