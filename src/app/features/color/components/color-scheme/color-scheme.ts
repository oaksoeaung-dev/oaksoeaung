import { Component, computed, input } from '@angular/core';
import { ColorGroup, ColorRole } from '../../models/color.model';
import { ColorSchemeTile } from '../color-scheme-tile/color-scheme-tile';

@Component({
  imports: [ColorSchemeTile],
  selector: 'app-color-scheme',
  templateUrl: './color-scheme.html',
  host: { class: 'block' },
})
export class ColorScheme {
  readonly groups = input.required<ColorGroup[]>();

  private readonly roles = computed(
    () => new Map(this.groups().flatMap((group) => group.roles.map((role) => [role.id, role]))),
  );

  protected readonly accents = ['primary', 'secondary', 'tertiary', 'error'];
  protected readonly fixedAccents = ['primary', 'secondary', 'tertiary'];
  protected readonly surfaces = ['surface-dim', 'surface', 'surface-bright'];
  protected readonly containers = [
    'surface-container-lowest',
    'surface-container-low',
    'surface-container',
    'surface-container-high',
    'surface-container-highest',
  ];
  protected readonly contents = ['on-surface', 'on-surface-variant', 'outline', 'outline-variant'];
  protected readonly inverses = ['inverse-surface', 'inverse-on-surface', 'inverse-primary'];

  protected role(id: string): ColorRole {
    const role = this.roles().get(id);
    if (!role) {
      throw new Error(`Unknown color role: ${id}`);
    }
    return role;
  }
}
