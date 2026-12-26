import { BreakpointObserver } from '@angular/cdk/layout';
import {
  Component,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { ThemeStore } from '../../../../core/theme/store/theme-store';
import { COLOR_GROUPS, RESERVED_GROUP, STATE_LAYERS } from '../../color-roles';
import { ColorSwatch } from '../../components/color-swatch/color-swatch';
import { resolveColor } from '../../utils/color.utils';
import { readToken } from '../../utils/type.utils';

const SCHEME_QUERIES = ['(prefers-color-scheme: dark)', '(prefers-contrast: more)'];

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [ColorSwatch, MatButton],
  selector: 'app-color-page',
  templateUrl: './color-page.html',
})
export class ColorPage {
  readonly #root = inject(DOCUMENT).documentElement;
  readonly #theme = inject(ThemeStore);
  readonly #system = toSignal(inject(BreakpointObserver).observe(SCHEME_QUERIES));
  private readonly probe = viewChild.required<ElementRef<HTMLElement>>('probe');

  protected readonly groups = COLOR_GROUPS;
  protected readonly reserved = RESERVED_GROUP;

  protected readonly layers = STATE_LAYERS.map((layer) => ({
    ...layer,
    percent: `${Math.round(Number(readToken(this.#root, layer.token)) * 100)}%`,
  }));

  protected readonly values = signal<Record<string, string>>({});

  constructor() {
    effect(() => {
      this.#theme.mode();
      this.#system();
      const probe = this.probe().nativeElement;
      untracked(() => this.values.set(this.#measure(probe)));
    });
  }

  #measure(probe: HTMLElement): Record<string, string> {
    const roles = [...COLOR_GROUPS, RESERVED_GROUP]
      .flatMap((group) => group.swatches)
      .flatMap((swatch) => [swatch.fill, swatch.content, swatch.border])
      .filter((role) => !!role);
    return Object.fromEntries(roles.map((role) => [role.token, resolveColor(probe, role.token)]));
  }
}
