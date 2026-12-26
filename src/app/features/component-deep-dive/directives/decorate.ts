import { Directive } from '@angular/core';
import { Highlight } from './highlight';
import { Underline } from './underline';

@Directive({
  hostDirectives: [Underline, { directive: Highlight, inputs: ['appHighlight: appDecorate'] }],
  selector: '[appDecorate]',
})
export class Decorate {}
