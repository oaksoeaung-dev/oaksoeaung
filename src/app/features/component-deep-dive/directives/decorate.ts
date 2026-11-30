import { Directive } from '@angular/core';
import { Highlight } from './highlight';
import { Underline } from './underline';

@Directive({
  selector: '[appDecorate]',
  hostDirectives: [Underline, { directive: Highlight, inputs: ['appHighlight: appDecorate'] }],
})
export class Decorate {}
