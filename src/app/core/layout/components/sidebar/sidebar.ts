import { BreakpointObserver } from '@angular/cdk/layout';
import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  Signal,
  signal,
  viewChildren,
} from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ArrowDown01Icon, Hexagon01Icon } from '@hugeicons/core-free-icons';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTree, MatTreeModule } from '@angular/material/tree';
import { isActive, Router, RouterLink } from '@angular/router';
import { NavGroup, NavItem } from '../../models/layout.model';
import { collectNavPaths } from '../../utils/nav.utils';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

@Component({
  imports: [
    HugeiconsIconComponent,
    MatDividerModule,
    MatListModule,
    MatTooltipModule,
    MatTreeModule,
    RouterLink,
  ],
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  host: { class: 'block h-full' },
})
export class Sidebar {
  private readonly router = inject(Router);
  private readonly breakpointObserver = inject(BreakpointObserver);

  readonly groups = input.required<NavGroup[]>();
  readonly footerGroups = input<NavGroup[]>([]);
  readonly rail = input(false);

  readonly itemSelected = output();
  readonly expandRequested = output();

  protected readonly brandIcon = Hexagon01Icon;
  protected readonly chevronIcon = ArrowDown01Icon;

  protected readonly sections = computed(() => [
    { groups: this.groups(), pinned: false },
    { groups: this.footerGroups(), pinned: true },
  ]);

  private readonly trees = viewChildren<MatTree<NavItem>>(MatTree);
  protected readonly childrenAccessor = (item: NavItem): NavItem[] => item.children ?? [];

  private readonly pendingBranch = signal<NavItem | null>(null);
  private readonly collapsingBranch = signal<NavItem | null>(null);
  private readonly collapsingRows = signal<ReadonlySet<NavItem>>(new Set());

  private readonly activeStates = computed(() => {
    const states = new Map<NavItem, Signal<boolean>>();
    const visit = (item: NavItem): void => {
      const paths = collectNavPaths(item).map((path) => isActive(path, this.router));
      states.set(
        item,
        computed(() => paths.some((state) => state())),
      );
      item.children?.forEach(visit);
    };
    [...this.groups(), ...this.footerGroups()].forEach((group) => group.items.forEach(visit));
    return states;
  });

  constructor() {
    effect(() => {
      const trees = this.trees();
      const pending = this.pendingBranch();
      for (const tree of trees) {
        for (const [item, active] of this.activeStates()) {
          if (item.children && active()) {
            tree.expand(item);
          }
        }
        if (pending) {
          tree.expand(pending);
        }
      }
      if (pending && trees.length) {
        this.pendingBranch.set(null);
      }
    });
  }

  protected openBranch(item: NavItem): void {
    this.pendingBranch.set(item);
    this.expandRequested.emit();
  }

  protected isActive(item: NavItem): boolean {
    return this.activeStates().get(item)?.() ?? false;
  }

  protected guides(level: number): number[] {
    return Array.from({ length: level }, (_, index) => index);
  }

  protected isOpen(tree: MatTree<NavItem>, item: NavItem): boolean {
    return tree.isExpanded(item) && this.collapsingBranch() !== item;
  }

  protected rowClass(item: NavItem, level: number): string {
    if (this.collapsingRows().has(item)) {
      return 'ease-standard-accelerate h-0 opacity-0 duration-200';
    }
    return level
      ? 'ease-standard-decelerate h-8 duration-250 starting:h-0 starting:opacity-0'
      : 'h-8';
  }

  protected toggleBranch(tree: MatTree<NavItem>, item: NavItem): void {
    if (this.collapsingBranch()) {
      return;
    }
    if (!tree.isExpanded(item)) {
      tree.expand(item);
      return;
    }
    if (this.breakpointObserver.isMatched(REDUCED_MOTION_QUERY)) {
      tree.collapse(item);
      return;
    }
    this.collapsingBranch.set(item);
    this.collapsingRows.set(new Set(this.visibleDescendants(tree, item)));
  }

  protected finishCollapse(tree: MatTree<NavItem>, item: NavItem, event: TransitionEvent): void {
    const branch = this.collapsingBranch();
    if (
      !branch ||
      !this.collapsingRows().has(item) ||
      event.target !== event.currentTarget ||
      event.propertyName !== 'height'
    ) {
      return;
    }
    tree.collapse(branch);
    this.collapsingBranch.set(null);
    this.collapsingRows.set(new Set());
  }

  protected activate(tree: MatTree<NavItem>, item: NavItem): void {
    if (item.children) {
      this.toggleBranch(tree, item);
    } else {
      void this.router.navigateByUrl(item.path);
      this.itemSelected.emit();
    }
  }

  private visibleDescendants(tree: MatTree<NavItem>, item: NavItem): NavItem[] {
    return (item.children ?? []).flatMap((child) =>
      tree.isExpanded(child) ? [child, ...this.visibleDescendants(tree, child)] : [child],
    );
  }
}
