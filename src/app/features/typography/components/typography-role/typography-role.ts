import { Component, input } from '@angular/core';
import { TypeRole } from '../../models/typography.model';

@Component({
  selector: 'app-typography-role',
  templateUrl: './typography-role.html',
  host: { class: 'block' },
})
export class TypographyRole {
  readonly role = input.required<TypeRole>();
}
