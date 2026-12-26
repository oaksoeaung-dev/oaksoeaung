import { Directive, inject, input, TemplateRef } from '@angular/core';
import { SelectTemplateContext } from '../models/select.model';

@Directive({
  selector: 'ng-template[appSelectItem]',
})
export class SelectItem<T> {
  readonly appSelectItem = input<readonly T[] | ''>();

  readonly template = inject<TemplateRef<SelectTemplateContext<T>>>(TemplateRef);

  static ngTemplateContextGuard<T>(
    directive: SelectItem<T>,
    context: unknown,
  ): context is SelectTemplateContext<T> {
    return directive !== null && context !== null;
  }
}
