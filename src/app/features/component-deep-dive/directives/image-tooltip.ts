import { Directive, effect, inject, input } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';

@Directive({
  selector: 'img[alt]',
  hostDirectives: [MatTooltip],
  host: {
    '[attr.alt]': 'alt()',
  },
})
export class ImageTooltip {
  readonly alt = input.required<string>();

  private readonly tooltip = inject(MatTooltip);

  constructor() {
    effect(() => {
      this.tooltip.message = this.alt();
    });
  }
}
