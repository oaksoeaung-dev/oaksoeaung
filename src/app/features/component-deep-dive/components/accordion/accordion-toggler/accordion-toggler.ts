import { Component, inject } from '@angular/core';
import { Accordion } from '../accordion';

@Component({
  imports: [],
  selector: '[accordion-toggler]',
  templateUrl: './accordion-toggler.html',
  host: {
    class: 'flex shrink-0',
  },
})
export class AccordionToggler {
  readonly #accordion = inject(Accordion, { optional: true });

  protected toggle() {
    this.#accordion?.toggle();
  }
}
