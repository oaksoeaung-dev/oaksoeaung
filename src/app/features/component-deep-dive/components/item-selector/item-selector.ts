import { Component, computed, contentChild, input, model } from '@angular/core';
import { ItemOption } from '../../models/item-option.model';
import { NgTemplateOutlet } from '@angular/common';
import { ItemTemplate } from '../../directives/item-template';

@Component({
  imports: [NgTemplateOutlet],
  selector: 'app-item-selector',
  templateUrl: './item-selector.html',
})
export class ItemSelector {
  readonly title = input.required<string>();
  readonly options = input.required<ItemOption[]>();
  readonly selectedOption = model<string>('');
  readonly itemTemplateDirective = contentChild(ItemTemplate);
  readonly hasItemTemplate = computed(() => !!this.itemTemplateDirective());
  readonly itemTemplate = computed(() => this.itemTemplateDirective()?.template ?? null);

  select(option: string) {
    this.selectedOption.set(option);
  }
}
