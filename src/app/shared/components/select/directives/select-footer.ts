import { Directive, inject, TemplateRef } from '@angular/core';
import { SelectFooterContext } from '../models/select.model';

@Directive({
  selector: 'ng-template[appSelectFooter]',
})
export class SelectFooter {
  readonly template = inject<TemplateRef<SelectFooterContext>>(TemplateRef);

  static ngTemplateContextGuard(
    directive: SelectFooter,
    context: unknown,
  ): context is SelectFooterContext {
    return directive !== null && context !== null;
  }
}
