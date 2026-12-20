import { Directive, inject, TemplateRef } from '@angular/core';
import { CardContext } from '../models/card.model';

@Directive({
  selector: 'ng-template[appCardTemplate]',
})
export class CardTemplate {
  readonly #template = inject<TemplateRef<CardContext>>(TemplateRef);
}
