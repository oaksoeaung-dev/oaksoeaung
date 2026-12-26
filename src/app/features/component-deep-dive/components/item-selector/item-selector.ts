import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, contentChild, input, model } from '@angular/core';
import { ItemTemplate } from '../../directives/item-template';
import { ItemOption } from '../../models/item-option.model';

@Component({
  imports: [NgTemplateOutlet],
  selector: 'app-item-selector',
  styleUrl: './item-selector.css',
  templateUrl: './item-selector.html',
})
export class ItemSelector {
  readonly title = input.required<string>();
  readonly options = input.required<ItemOption[]>();
  readonly selectedOption = model('');

  readonly itemTemplateDirective = contentChild(ItemTemplate);
  readonly hasItemTemplate = computed(() => !!this.itemTemplateDirective());
  readonly itemTemplate = computed(() => this.itemTemplateDirective()?.template ?? null);

  select(option: string): void {
    this.selectedOption.set(option);
  }
}
