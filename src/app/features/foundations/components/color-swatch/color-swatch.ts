import { Component, computed, input } from '@angular/core';
import { Badge } from '../../../../shared/components/badge/badge';
import { ColorPart, ColorSwatchSpec } from '../../models/color-role.model';

interface SwatchRow {
  name: string;
  token: string;
  utility: string;
  value: string;
}

const UTILITY_PREFIX: Record<ColorPart, string> = {
  fill: 'bg',
  content: 'text',
  border: 'border',
};

@Component({
  host: {
    '[style.--osa-color-swatch-container-color]': 'fill()',
    '[style.--osa-color-swatch-label-text-color]': 'content()',
    '[style.--osa-color-swatch-outline-color]': 'border()',
  },
  imports: [Badge],
  selector: 'app-color-swatch',
  styleUrl: './color-swatch.css',
  templateUrl: './color-swatch.html',
})
export class ColorSwatch {
  readonly spec = input.required<ColorSwatchSpec>();
  readonly values = input<Record<string, string>>({});

  protected readonly fill = computed(() => `var(${this.spec().fill.token})`);

  protected readonly content = computed(() => {
    const role = this.spec().content;
    return role ? `var(${role.token})` : null;
  });

  protected readonly border = computed(() => {
    const role = this.spec().border;
    return role ? `var(${role.token})` : null;
  });

  protected readonly rows = computed<SwatchRow[]>(() => {
    const spec = this.spec();
    const values = this.values();
    return spec.listed.flatMap((part) => {
      const role = spec[part];
      return role
        ? [
            {
              name: role.name,
              token: role.token,
              utility: `${UTILITY_PREFIX[part]}-${role.name}`,
              value: values[role.token] ?? '',
            },
          ]
        : [];
    });
  });
}
