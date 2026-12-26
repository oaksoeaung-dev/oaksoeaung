import { Directive, inject, input, TemplateRef } from '@angular/core';
import { SelectGroupContext } from '../models/select.model';

@Directive({
  selector: 'ng-template[appSelectGroup]',
})
export class SelectGroup<G> {
  readonly appSelectGroup = input<readonly G[] | ''>();

  readonly template = inject<TemplateRef<SelectGroupContext<G>>>(TemplateRef);

  static ngTemplateContextGuard<G>(
    directive: SelectGroup<G>,
    context: unknown,
  ): context is SelectGroupContext<G> {
    return directive !== null && context !== null;
  }
}
