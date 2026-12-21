import { Component, input, model } from '@angular/core';
import { ItemOption } from '../../models/item-option.model';

@Component({
  imports: [],
  selector: 'app-item-selector',
  templateUrl: './item-selector.html',
})
export class ItemSelector {
  readonly title = input.required<string>();
  readonly options = input.required<ItemOption[]>();
  readonly selectedOption = model<string>('');

  select(option: string) {
    this.selectedOption.set(option);
  }
}
