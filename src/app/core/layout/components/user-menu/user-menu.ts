import {
  Component,
  computed,
  DOCUMENT,
  ElementRef,
  inject,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import { MatRipple } from '@angular/material/core';
import { MatDivider } from '@angular/material/divider';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatTooltip } from '@angular/material/tooltip';
import { HugeiconsIconComponent, IconSvgObject } from '@hugeicons/angular';
import {
  ComputerIcon,
  Moon02Icon,
  PaintBoardIcon,
  Sun03Icon,
  Tick02Icon,
  UnfoldMoreIcon,
} from '@hugeicons/core-free-icons';
import { ThemeMode } from '../../../theme/models/theme.model';
import { NavItem, UserAccount } from '../../models/layout.model';

interface ThemeOption {
  mode: ThemeMode;
  label: string;
  icon: IconSvgObject;
}

@Component({
  host: { class: 'block', '[class.is-collapsed]': 'collapsed()' },
  imports: [
    HugeiconsIconComponent,
    MatDivider,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatRipple,
    MatTooltip,
  ],
  selector: 'app-user-menu',
  styleUrl: './user-menu.scss',
  templateUrl: './user-menu.html',
})
export class UserMenu {
  readonly account = input.required<UserAccount>();
  readonly items = input.required<NavItem[]>();
  readonly collapsed = input(false);
  readonly modal = input(false);
  readonly theme = model.required<ThemeMode>();

  readonly activated = output<NavItem>();
  readonly themeColorsOpened = output<void>();

  protected readonly checkIcon = Tick02Icon;
  protected readonly colorsIcon = PaintBoardIcon;
  protected readonly moreIcon = UnfoldMoreIcon;
  protected readonly themes: ThemeOption[] = [
    { mode: 'light', label: 'Light', icon: Sun03Icon },
    { mode: 'dark', label: 'Dark', icon: Moon02Icon },
    { mode: 'system', label: 'System', icon: ComputerIcon },
  ];

  private readonly document = inject(DOCUMENT);
  private readonly trigger = viewChild.required<ElementRef<HTMLElement>>('trigger');

  protected readonly initials = computed(() =>
    this.account()
      .name.split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join(''),
  );

  protected place(menu: MatMenu): void {
    const pane = this.document
      .getElementById(menu.panelId)
      ?.closest<HTMLElement>('.cdk-overlay-pane');
    if (!pane) {
      return;
    }
    if (this.modal()) {
      pane.style.removeProperty('translate');
      return;
    }
    const button = this.trigger().nativeElement;
    const rtl = this.document.defaultView?.getComputedStyle(button).direction === 'rtl';
    pane.style.setProperty(
      'translate',
      `calc((${button.offsetWidth}px + var(--osa-sys-space200)) * ${rtl ? -1 : 1})`,
    );
  }
}
