import { Component, DOCUMENT, inject } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { TypeMetrics } from '../../models/type-style.model';
import { TypeSpecimen } from '../../components/type-specimen/type-specimen';
import { FONT_FAMILIES, FONT_WEIGHTS, TYPE_ROLES } from '../../type-scale';
import { readToken, readTypeMetrics } from '../../utils/type.utils';

interface StockLine {
  item: string;
  quantity: string;
  value: string;
}

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [MatTooltip, RouterLink, TypeSpecimen],
  selector: 'app-typography-page',
  templateUrl: './typography-page.html',
})
export class TypographyPage {
  readonly #root = inject(DOCUMENT).documentElement;

  protected readonly roles = TYPE_ROLES;

  protected readonly metrics: Record<string, TypeMetrics> = Object.fromEntries(
    TYPE_ROLES.flatMap((role) => role.styles).map((style) => [
      style.token,
      readTypeMetrics(this.#root, style.token),
    ]),
  );

  protected readonly families = FONT_FAMILIES.map((family) => ({
    ...family,
    value: readToken(this.#root, family.token),
  }));

  protected readonly weights = FONT_WEIGHTS.map((weight) => ({
    ...weight,
    value: readToken(this.#root, weight.token),
  }));

  protected readonly stock: StockLine[] = [
    { item: 'Standing desk', quantity: '1,118', value: '411,711.10' },
    { item: 'Task chair', quantity: '907', value: '98,770.00' },
    { item: 'Desk lamp', quantity: '41', value: '1,111.11' },
  ];

  protected readonly longTitle =
    'Quarterly stock reconciliation for the Singapore and Rotterdam warehouses, including returns';

  protected readonly address = 'https://example.com/warehouses/singapore/zones/a/shelves/0042';
}
