import { Directive } from '@angular/core';

@Directive({
  host: { class: 'underline' },
  selector: '[appUnderline]',
})
export class Underline {}
