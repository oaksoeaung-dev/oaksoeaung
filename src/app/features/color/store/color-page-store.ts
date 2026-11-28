import { DOCUMENT, inject, Service, signal } from '@angular/core';
import { ColorScheme } from '../models/color.model';

@Service()
export class ColorPageStore {
  private readonly prefersDark =
    inject(DOCUMENT).defaultView?.matchMedia('(prefers-color-scheme: dark)').matches ?? false;

  readonly scheme = signal<ColorScheme>(this.prefersDark ? 'dark' : 'light');
}
