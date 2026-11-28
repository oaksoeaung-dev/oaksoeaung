import { Component, inject } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ComputerIcon, Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons';
import { MatButtonToggleChange, MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ThemeMode } from '../../models/theme.model';
import { ThemeStore } from '../../store/theme-store';

@Component({
  imports: [HugeiconsIconComponent, MatButtonToggleModule, MatTooltipModule],
  selector: 'app-theme-switcher',
  templateUrl: './theme-switcher.html',
  styleUrl: './theme-switcher.scss',
})
export class ThemeSwitcher {
  protected readonly store = inject(ThemeStore);

  protected readonly options: { mode: ThemeMode; label: string; icon: typeof Sun03Icon }[] = [
    { mode: 'light', label: 'Light theme', icon: Sun03Icon },
    { mode: 'dark', label: 'Dark theme', icon: Moon02Icon },
    { mode: 'system', label: 'System theme', icon: ComputerIcon },
  ];

  protected select(change: MatButtonToggleChange): void {
    const option = this.options.find((item) => item.mode === change.value);
    if (option) {
      this.store.setMode(option.mode);
    }
  }
}
