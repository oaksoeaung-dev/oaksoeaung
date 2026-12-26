import { Component, computed, DOCUMENT, inject, input } from '@angular/core';
import { TypeRole } from '../../models/typography.model';
import { emphasisClass, readTypeMetrics } from '../../utils/type.utils';

@Component({
  host: { class: 'block' },
  selector: 'app-typography-role',
  templateUrl: './typography-role.html',
})
export class TypographyRole {
  readonly #root = inject(DOCUMENT).documentElement;

  readonly role = input.required<TypeRole>();

  protected readonly specimens = computed(() =>
    this.role().styles.map((style) => ({
      style,
      emphasizedClass: emphasisClass(style.emphasis),
      metrics: readTypeMetrics(this.#root, style),
    })),
  );
}
