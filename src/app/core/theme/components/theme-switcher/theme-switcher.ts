import { CdkMenu, CdkMenuGroup, CdkMenuItemRadio, CdkMenuTrigger } from '@angular/cdk/menu';
import { ConnectedPosition } from '@angular/cdk/overlay';
import { Component, computed, inject } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ComputerIcon, Moon02Icon, Sun03Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ThemeMode, ThemeOption } from '../../models/theme.model';
import { ThemeStore } from '../../store/theme-store';

@Component({
  imports: [
    CdkMenu,
    CdkMenuGroup,
    CdkMenuItemRadio,
    CdkMenuTrigger,
    HugeiconsIconComponent,
    MatButtonModule,
    MatTooltipModule,
  ],
  selector: 'app-theme-switcher',
  templateUrl: './theme-switcher.html',
})
export class ThemeSwitcher {
  protected readonly store = inject(ThemeStore);

  protected readonly checkIcon = Tick02Icon;

  protected readonly menuPositions: ConnectedPosition[] = [
    { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: 12 },
    { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom', offsetY: -12 },
  ];

  private readonly optionsByMode: Record<ThemeMode, ThemeOption> = {
    light: { mode: 'light', label: 'Light', icon: Sun03Icon },
    dark: { mode: 'dark', label: 'Dark', icon: Moon02Icon },
    system: { mode: 'system', label: 'System', icon: ComputerIcon },
  };

  protected readonly options = Object.values(this.optionsByMode);

  protected readonly current = computed(() => this.optionsByMode[this.store.mode()]);
}
