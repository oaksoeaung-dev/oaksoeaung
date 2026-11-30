import { Directive } from '@angular/core';

@Directive({
  selector: '[appUnderline]',
  host: { class: 'underline' },
})
export class Underline {}
