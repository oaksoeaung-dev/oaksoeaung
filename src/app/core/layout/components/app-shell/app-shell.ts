import { BreakpointObserver } from '@angular/cdk/layout';
import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { MatIconButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { MatTooltip } from '@angular/material/tooltip';
import { NavigationEnd, NavigationStart, Router, RouterLink } from '@angular/router';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { SidebarLeftIcon } from '@hugeicons/core-free-icons';
import { filter, map } from 'rxjs';
import { BREAKPOINT_QUERIES } from '../../../../shared/utils/breakpoints.utils';
import { DIALOG_WIDTHS } from '../../../../shared/utils/dialog.utils';
import { Toaster } from '../../../notifications/toaster';
import { ThemeStore } from '../../../theme/store/theme-store';
import { NavItem } from '../../models/layout.model';
import { ACCOUNT, ACCOUNT_ITEMS, NAV_GROUPS } from '../../nav-items';
import { PageTitle } from '../../page-title';
import { SidebarStore } from '../../store/sidebar-store';
import { breadcrumbsFor } from '../../utils/breadcrumb.utils';
import { LoadingBar } from '../../../../shared/components/loading-bar/loading-bar';
import { LoadingStore } from '../../store/loading-store';
import { Breadcrumb } from '../breadcrumb/breadcrumb';
import { SidebarNav } from '../sidebar-nav/sidebar-nav';
import { UserMenu } from '../user-menu/user-menu';

@Component({
  host: {
    '[class.is-collapsed]': 'collapsed()',
    '[class.is-modal]': 'modal()',
    '(document:keydown)': 'onKeydown($event)',
  },
  imports: [
    Breadcrumb,
    HugeiconsIconComponent,
    LoadingBar,
    MatIconButton,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
    MatTooltip,
    RouterLink,
    SidebarNav,
    UserMenu,
  ],
  selector: 'app-shell',
  styleUrl: './app-shell.scss',
  templateUrl: './app-shell.html',
})
export class AppShell {
  readonly #breakpointObserver = inject(BreakpointObserver);
  readonly #dialog = inject(MatDialog);
  readonly #router = inject(Router);
  readonly #loading = inject(LoadingStore);
  readonly #sidebar = inject(SidebarStore);
  readonly #toaster = inject(Toaster);
  readonly #scrollTops = new Map<number, number>();
  #entryId = 0;
  #pendingEntryId = 0;
  #path = '';

  protected readonly theme = inject(ThemeStore);

  protected readonly groups = NAV_GROUPS;
  protected readonly accountItems = ACCOUNT_ITEMS;
  protected readonly account = ACCOUNT;
  protected readonly toggleIcon = SidebarLeftIcon;

  protected readonly modal = toSignal(
    this.#breakpointObserver
      .observe(BREAKPOINT_QUERIES.expanded)
      .pipe(map((state) => !state.matches)),
    { initialValue: !this.#breakpointObserver.isMatched(BREAKPOINT_QUERIES.expanded) },
  );
  protected readonly loading = computed(
    () => this.#router.currentNavigation() !== null || this.#loading.active(),
  );

  protected readonly url = toSignal(
    this.#router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => this.#pathOf(event.urlAfterRedirects)),
    ),
    { initialValue: this.#pathOf(this.#router.url) },
  );
  protected readonly pageTitle = inject(PageTitle).page;
  protected readonly breadcrumbs = computed(() =>
    breadcrumbsFor(this.url(), this.groups, this.accountItems, this.pageTitle()),
  );
  protected readonly expanded = this.#sidebar.expanded;
  protected readonly modalOpen = signal(false);
  protected readonly collapsed = computed(() => !this.modal() && !this.expanded());
  protected readonly open = computed(() => (this.modal() ? this.modalOpen() : this.expanded()));

  private readonly container = viewChild.required(MatSidenavContainer);
  private readonly sidenav = viewChild.required(MatSidenav, { read: ElementRef });
  private readonly scroller = viewChild<MatSidenavContent, ElementRef<HTMLElement>>(
    MatSidenavContent,
    { read: ElementRef },
  );
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');
  private readonly head = viewChild.required<ElementRef<HTMLElement>>('head');
  private readonly injector = inject(Injector);

  constructor() {
    const destroyRef = inject(DestroyRef);

    effect(() => {
      if (!this.modal()) {
        this.modalOpen.set(false);
      }
    });

    this.#router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) {
        const scroller = this.scroller()?.nativeElement;
        if (scroller) {
          this.#scrollTops.set(this.#entryId, scroller.scrollTop);
        }
        this.#pendingEntryId = event.restoredState?.navigationId ?? event.id;
      } else if (event instanceof NavigationEnd) {
        this.#entryId = this.#pendingEntryId;
        const path = this.#pathOf(event.urlAfterRedirects);
        if (path !== this.#path) {
          this.#path = path;
          this.#scrollTo(this.#scrollTops.get(this.#entryId) ?? 0);
        }
      }
    });

    afterNextRender(() => {
      const observer = new ResizeObserver(() => this.container().updateContentMargins());
      observer.observe(this.sidenav().nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected toggle(): void {
    if (this.modal()) {
      this.modalOpen.update((open) => !open);
      return;
    }
    const head = this.head().nativeElement;
    const refocus = head.contains(head.ownerDocument.activeElement);
    this.#sidebar.toggle();
    if (refocus) {
      afterNextRender(() => head.querySelector('button')?.focus(), { injector: this.injector });
    }
  }

  protected onActivated(item: NavItem): void {
    this.modalOpen.set(false);
    if (item.path) {
      void this.#router.navigateByUrl(item.path);
    } else {
      this.#notAvailable(item.label);
    }
  }

  protected async openThemeColors(): Promise<void> {
    this.modalOpen.set(false);
    if (this.#dialog.openDialogs.length) {
      return;
    }
    const { ThemeCustomizerDialog } =
      await import('../../../theme/components/theme-customizer-dialog/theme-customizer-dialog');
    this.#dialog.open(ThemeCustomizerDialog, {
      width: DIALOG_WIDTHS.wide,
      restoreFocus: 'app-user-menu .account',
    });
  }

  protected expandSidebar(): void {
    this.#sidebar.set(true);
  }

  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.main().nativeElement.focus();
  }

  protected onOpenedChange(open: boolean): void {
    if (this.modal()) {
      this.modalOpen.set(open);
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    const modifier = event.ctrlKey || event.metaKey;
    if (!modifier || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'b') {
      return;
    }
    event.preventDefault();
    this.toggle();
  }

  #notAvailable(title: string): void {
    this.#toaster.info(title, { description: 'This is not part of this prototype.' });
  }

  #scrollTo(top: number): void {
    afterNextRender(
      () => {
        const scroller = this.scroller()?.nativeElement;
        if (scroller) {
          scroller.scrollTop = top;
        }
      },
      { injector: this.injector },
    );
  }

  #pathOf(url: string): string {
    return url.split(/[?#]/)[0];
  }
}
