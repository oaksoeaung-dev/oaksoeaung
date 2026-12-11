import { Directive, inject, Renderer2 } from '@angular/core';
import { capitalizeWord } from '../utils/capitalize-word.utils';

@Directive({
  selector: 'input[type="text"][capitalize]',
  host: {
    '(blur)': 'capitalize($event)'
  }
})
export class Capitalize {
  private readonly renderer = inject(Renderer2);
  capitalize(event: FocusEvent){
    const input = event.target as HTMLInputElement;
    const value = input.value;
    const capitalizedValue = capitalizeWord(value);
    this.renderer.setProperty(input, 'value', capitalizedValue);
  }
}
