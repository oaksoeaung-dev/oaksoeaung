import { Directive, effect, inject, input } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';

@Directive({
  host: { '[attr.alt]': 'alt()' },
  hostDirectives: [MatTooltip],
  selector: 'img[alt]',
})
export class ImageTooltip {
  readonly alt = input.required<string>();

  readonly #tooltip = inject(MatTooltip);

  constructor() {
    effect(() => {
      this.#tooltip.message = this.alt();
    });
  }
}
