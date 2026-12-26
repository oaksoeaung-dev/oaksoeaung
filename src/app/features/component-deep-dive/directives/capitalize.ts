import { Directive, inject, Renderer2 } from '@angular/core';
import { capitalizeWord } from '../utils/capitalize-word.utils';

@Directive({
  host: { '(blur)': 'capitalize($event)' },
  selector: 'input[type="text"][appCapitalize]',
})
export class Capitalize {
  readonly #renderer = inject(Renderer2);

  protected capitalize(event: FocusEvent): void {
    const input = event.target as HTMLInputElement;
    this.#renderer.setProperty(input, 'value', capitalizeWord(input.value));
  }
}
