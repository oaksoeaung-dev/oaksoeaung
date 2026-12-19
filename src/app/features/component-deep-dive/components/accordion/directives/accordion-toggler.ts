import { Directive, inject } from '@angular/core';
import { Accordion } from '../accordion';

@Directive({
  selector: '[accordion-toggler]',
  host: {
    '(click)': 'onClick()',
  },
})
export class AccordionToggler {
  accordion = inject(Accordion, {
    optional: true
  });
  onClick() {
    this.accordion?.toggle();
  }
}
