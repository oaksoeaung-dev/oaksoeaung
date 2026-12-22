import { Component, computed, input, model, TemplateRef } from '@angular/core';
import { ItemOption } from '../../models/item-option.model';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  imports: [NgTemplateOutlet],
  selector: 'app-item-selector',
  templateUrl: './item-selector.html',
})
export class ItemSelector {
  readonly title = input.required<string>();
  readonly options = input.required<ItemOption[]>();
  readonly selectedOption = model<string>('');
  readonly itemTemplate = input<TemplateRef<any>>();
  readonly hasItemTemplate = computed(() => !!this.itemTemplate());

  select(option: string) {
    this.selectedOption.set(option);
  }
}
