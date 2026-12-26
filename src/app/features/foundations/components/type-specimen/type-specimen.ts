import { Component, input } from '@angular/core';
import { Badge } from '../../../../shared/components/badge/badge';
import { TypeMetrics, TypeStyle } from '../../models/type-style.model';

@Component({
  host: { class: 'block' },
  imports: [Badge],
  selector: 'app-type-specimen',
  templateUrl: './type-specimen.html',
})
export class TypeSpecimen {
  readonly style = input.required<TypeStyle>();
  readonly metrics = input.required<TypeMetrics>();
}
