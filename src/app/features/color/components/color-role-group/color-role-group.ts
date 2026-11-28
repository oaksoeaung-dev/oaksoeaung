import { Component, input } from '@angular/core';
import { ColorGroup } from '../../models/color.model';

@Component({
  selector: 'app-color-role-group',
  templateUrl: './color-role-group.html',
  host: { class: 'block' },
})
export class ColorRoleGroup {
  readonly group = input.required<ColorGroup>();
}
