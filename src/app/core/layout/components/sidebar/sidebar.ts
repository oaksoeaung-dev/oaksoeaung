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
import { MatRipple } from '@angular/material/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTree, MatTreeModule } from '@angular/material/tree';
import { isActive, Router, RouterLink } from '@angular/router';
import { NavGroup, NavItem } from '../../models/layout.model';
import { collectNavPaths } from '../../utils/nav.utils';

@Component({
  imports: [
    HugeiconsIconComponent,
    MatDividerModule,
    MatListModule,
    MatRipple,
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
  readonly #router = inject(Router);

  readonly groups = input.required<NavGroup[]>();
  readonly footerGroups = input<NavGroup[]>([]);
  readonly rail = input(false);

  readonly itemSelected = output();
  readonly expandRequested = output();

  protected readonly brandIcon = Hexagon01Icon;
  protected readonly chevronIcon = ArrowDown01Icon;
  protected readonly nestedRowClass =
    'motion-safe:transition-[height,opacity] starting:h-0 starting:opacity-0';
  protected readonly nestedRowEnter =
    'motion-safe:ease-standard-decelerate motion-safe:duration-250';
  protected readonly nestedRowLeave =
    'h-0! opacity-0 motion-safe:ease-standard-accelerate motion-safe:duration-200';

  protected readonly sections = computed(() => [
    { groups: this.groups(), pinned: false },
    { groups: this.footerGroups(), pinned: true },
  ]);

  private readonly trees = viewChildren<MatTree<NavItem>>(MatTree);
  protected readonly childrenAccessor = (item: NavItem): NavItem[] => item.children ?? [];

  readonly #pendingBranch = signal<NavItem | null>(null);

  readonly #activeStates = computed(() => {
    const states = new Map<NavItem, Signal<boolean>>();
    const visit = (item: NavItem): void => {
      const paths = collectNavPaths(item).map((path) => isActive(path, this.#router));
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
      const pending = this.#pendingBranch();
      for (const tree of trees) {
        for (const [item, active] of this.#activeStates()) {
          if (item.children && active()) {
            tree.expand(item);
          }
        }
        if (pending) {
          tree.expand(pending);
        }
      }
      if (pending && trees.length) {
        this.#pendingBranch.set(null);
      }
    });
  }

  protected openBranch(item: NavItem): void {
    this.#pendingBranch.set(item);
    this.expandRequested.emit();
  }

  protected isActive(item: NavItem): boolean {
    return this.#activeStates().get(item)?.() ?? false;
  }

  protected guides(level: number): number[] {
    return Array.from({ length: level }, (_, index) => index);
  }

  protected toggleBranch(tree: MatTree<NavItem>, item: NavItem): void {
    tree.toggle(item);
  }

  protected activate(tree: MatTree<NavItem>, item: NavItem): void {
    if (item.children) {
      this.toggleBranch(tree, item);
    } else {
      void this.#router.navigateByUrl(item.path);
      this.itemSelected.emit();
    }
  }
}
