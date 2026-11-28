import { NavItem } from '../models/layout.model';

export function collectNavPaths(item: NavItem): string[] {
  return item.children ? item.children.flatMap(collectNavPaths) : [item.path];
}
