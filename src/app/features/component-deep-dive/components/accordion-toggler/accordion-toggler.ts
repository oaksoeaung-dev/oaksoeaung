import { Component, inject } from '@angular/core';
import { Accordion } from '../accordion/accordion';

@Component({
  host: { class: 'flex shrink-0' },
  selector: '[appAccordionToggler]',
  templateUrl: './accordion-toggler.html',
})
export class AccordionToggler {
  readonly #accordion = inject(Accordion, { optional: true });

  protected toggle(): void {
    this.#accordion?.toggle();
  }
}
