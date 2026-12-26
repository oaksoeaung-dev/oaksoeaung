import {
  afterNextRender,
  afterRenderEffect,
  Component,
  inject,
  Injector,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { MatRipple } from '@angular/material/core';
import { MatTooltip } from '@angular/material/tooltip';
import {
  MatNestedTreeNode,
  MatTree,
  MatTreeNodeDef,
  MatTreeNodeOutlet,
} from '@angular/material/tree';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ArrowDown01Icon } from '@hugeicons/core-free-icons';
import { NavItem } from '../../models/layout.model';

@Component({
  host: {
    '[class.is-animated]': 'animated()',
    '[class.is-collapsed]': 'collapsed()',
  },
  imports: [
    HugeiconsIconComponent,
    MatNestedTreeNode,
    MatRipple,
    MatTooltip,
    MatTree,
    MatTreeNodeDef,
    MatTreeNodeOutlet,
  ],
  selector: 'app-sidebar-nav',
  styleUrl: './sidebar-nav.scss',
  templateUrl: './sidebar-nav.html',
})
export class SidebarNav {
  readonly items = input.required<NavItem[]>();
  readonly label = input.required<string>();
  readonly collapsed = input(false);
  readonly activeUrl = input('');

  readonly activated = output<NavItem>();
  readonly expandSidebar = output<void>();

  protected readonly chevronIcon = ArrowDown01Icon;
  protected readonly animated = signal(false);

  private readonly tree = viewChild.required<MatTree<NavItem>>(MatTree);

  constructor() {
    const injector = inject(Injector);

    afterNextRender(() => {
      this.#expandInitial(this.items());
      afterNextRender(() => this.animated.set(true), { injector });
    });

    afterRenderEffect(() => {
      this.#expandActive(this.items(), this.activeUrl());
    });
  }

  protected readonly childrenAccessor = (item: NavItem): NavItem[] => item.children ?? [];

  protected readonly hasChildren = (_index: number, item: NavItem): boolean =>
    !!item.children?.length;

  protected isActive(item: NavItem): boolean {
    return this.#matches(item, this.activeUrl());
  }

  protected hasActive(item: NavItem): boolean {
    return (item.children ?? []).some((child) => this.isActive(child) || this.hasActive(child));
  }

  protected onParentActivate(item: NavItem): void {
    if (this.collapsed()) {
      this.expandSidebar.emit();
      this.tree().expand(item);
      return;
    }
    this.tree().toggle(item);
  }

  #matches(item: NavItem, url: string): boolean {
    return !!item.path && (url === item.path || url.startsWith(`${item.path}/`));
  }

  #expandActive(items: NavItem[], url: string): boolean {
    let found = false;
    for (const item of items) {
      const below = item.children ? this.#expandActive(item.children, url) : false;
      if (below) {
        this.tree().expand(item);
      }
      found ||= below || this.#matches(item, url);
    }
    return found;
  }

  #expandInitial(items: NavItem[]): void {
    for (const item of items) {
      if (item.expanded) {
        this.tree().expand(item);
      }
      if (item.children) {
        this.#expandInitial(item.children);
      }
    }
  }
}
