import { Directive, inject, TemplateRef } from '@angular/core';
import { ItemTemplateContext } from '../models/item-option.model';

@Directive({
  selector: '[appItemTemplate]',
})
export class ItemTemplate {
  readonly template = inject<TemplateRef<ItemTemplateContext>>(TemplateRef);
}
