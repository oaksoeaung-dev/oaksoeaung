import { Directive, inject, TemplateRef } from '@angular/core';

@Directive({
  selector: '[appItemTemplate]',
})
export class ItemTemplate {
  readonly template = inject(TemplateRef<any>);
}
