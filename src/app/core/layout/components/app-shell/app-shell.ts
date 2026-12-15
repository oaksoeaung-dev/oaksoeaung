import { BreakpointObserver } from '@angular/cdk/layout';
import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { SidebarLeftIcon } from '@hugeicons/core-free-icons';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTooltipModule } from '@angular/material/tooltip';
import { map } from 'rxjs';
import { NavGroup } from '../../models/layout.model';
import { ThemeCustomizer } from '../../../theme/components/theme-customizer/theme-customizer';
import { ThemeSwitcher } from '../../../theme/components/theme-switcher/theme-switcher';
import { Sidebar } from '../sidebar/sidebar';

const WIDE_QUERY = '(min-width: 52.5rem)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

@Component({
  imports: [
    HugeiconsIconComponent,
    MatButtonModule,
    MatSidenavModule,
    MatTooltipModule,
    NgTemplateOutlet,
    Sidebar,
    ThemeCustomizer,
    ThemeSwitcher,
  ],
  selector: 'app-shell',
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
  host: {
    class: 'block h-full',
    '(document:keydown.control.b)': 'onShortcut($event)',
    '(document:keydown.meta.b)': 'onShortcut($event)',
  },
})
export class AppShell {
  readonly #breakpointObserver = inject(BreakpointObserver);

  readonly groups = input.required<NavGroup[]>();
  readonly footerGroups = input<NavGroup[]>([]);

  protected readonly toggleIcon = SidebarLeftIcon;

  protected readonly isWide = toSignal(
    this.#breakpointObserver.observe(WIDE_QUERY).pipe(map((state) => state.matches)),
    { initialValue: this.#breakpointObserver.isMatched(WIDE_QUERY) },
  );
  protected readonly collapsed = signal(false);
  protected readonly mobileOpen = linkedSignal({ source: this.isWide, computation: () => false });
  protected readonly rail = computed(() => this.isWide() && this.collapsed());
  protected readonly railContent = linkedSignal(
    () => this.rail() && this.#breakpointObserver.isMatched(REDUCED_MOTION_QUERY),
  );

  protected toggleSidebar(): void {
    if (this.isWide()) {
      this.collapsed.update((value) => !value);
    } else {
      this.mobileOpen.update((value) => !value);
    }
  }

  protected showRailContent(event: TransitionEvent): void {
    if (event.target === event.currentTarget && event.propertyName === 'width' && this.rail()) {
      this.railContent.set(true);
    }
  }

  protected onShortcut(event: Event): void {
    event.preventDefault();
    this.toggleSidebar();
  }
}
