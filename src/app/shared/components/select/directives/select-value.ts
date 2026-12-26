import { Directive, inject, input, TemplateRef } from '@angular/core';
import { SelectTemplateContext } from '../models/select.model';

@Directive({
  selector: 'ng-template[appSelectValue]',
})
export class SelectValue<T> {
  readonly appSelectValue = input<readonly T[] | ''>();

  readonly template = inject<TemplateRef<SelectTemplateContext<T>>>(TemplateRef);

  static ngTemplateContextGuard<T>(
    directive: SelectValue<T>,
    context: unknown,
  ): context is SelectTemplateContext<T> {
    return directive !== null && context !== null;
  }
}
