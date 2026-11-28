import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-color-example',
  templateUrl: './color-example.html',
  host: { class: 'block' },
})
export class ColorExample {
  readonly title = input.required<string>();
  readonly reason = input.required<string>();
}
