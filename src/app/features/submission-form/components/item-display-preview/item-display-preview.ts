import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import {
  DisplaySetConfiguration,
  ItemSetItem,
  PriceTier,
  SecondaryCurrency,
} from '../../models/submission-form-editor.model';
import {
  ALL_IN_SINGLE_COLUMN,
  SECONDARY_PRICE_COLUMN,
  SEPARATED_COLUMN,
  SEPARATED_COLUMNS,
  SR_NO_COLUMN,
} from '../../utils/submission-form-editor.utils';

type ColumnKind =
  'srNo' | 'item' | 'description' | 'price' | 'secondaryPrice' | 'quantity' | 'other';

interface PreviewColumn {
  readonly id: string;
  readonly kind: ColumnKind;
  readonly header: string;
  readonly numeric: boolean;
  readonly priceIndex?: number;
}

interface PreviewRow {
  readonly srNo: number;
  readonly item: ItemSetItem;
}

const KINDS: Readonly<Record<string, ColumnKind>> = {
  [SR_NO_COLUMN.toLowerCase()]: 'srNo',
  item: 'item',
  description: 'description',
  price: 'price',
  [SECONDARY_PRICE_COLUMN.toLowerCase()]: 'secondaryPrice',
  quantity: 'quantity',
};

@Component({
  host: { class: 'flex flex-col gap-2' },
  imports: [DecimalPipe],
  selector: 'app-item-display-preview',
  templateUrl: './item-display-preview.html',
})
export class ItemDisplayPreview {
  readonly configuration = input.required<DisplaySetConfiguration>();
  readonly items = input.required<readonly ItemSetItem[]>();
  readonly priceTiers = input<readonly PriceTier[]>([]);
  readonly secondaryCurrency = input<SecondaryCurrency | null>(null);

  protected readonly descriptionInItem = computed(
    () => this.configuration().descriptionPosition !== SEPARATED_COLUMN,
  );
  protected readonly showSpec = computed(() => this.configuration().showItemSpec);
  protected readonly grouped = computed(() => this.configuration().groupItem);

  protected readonly priceLists = computed(() =>
    this.configuration().priceTierList.map(
      (code) => this.priceTiers().find((tier) => tier.code === code)?.name ?? code,
    ),
  );
  protected readonly stacked = computed(
    () =>
      this.configuration().priceListDisplay === ALL_IN_SINGLE_COLUMN &&
      this.priceLists().length > 0,
  );

  protected readonly secondaryFormat = computed(() => {
    const places = this.secondaryCurrency()?.decimalPlaces ?? 2;
    return `1.${places}-${places}`;
  });

  protected readonly columns = computed<PreviewColumn[]>(() =>
    this.configuration().columnTexts.flatMap((column): PreviewColumn[] => {
      const kind = KINDS[column.key.toLowerCase()] ?? 'other';
      const header = column.label.trim() || column.key;
      if (kind === 'description' && this.descriptionInItem()) {
        return [];
      }
      if (kind === 'secondaryPrice' && !this.secondaryCurrency()) {
        return [];
      }
      if (
        kind === 'price' &&
        this.configuration().priceListDisplay === SEPARATED_COLUMNS &&
        this.priceLists().length
      ) {
        return this.priceLists().map((name, priceIndex) => ({
          id: `${column.key}-${priceIndex}`,
          kind,
          header: `${header} (${name})`,
          numeric: true,
          priceIndex,
        }));
      }
      const numeric =
        kind === 'quantity' || kind === 'secondaryPrice' || (kind === 'price' && !this.stacked());
      return [{ id: column.key, kind, header, numeric }];
    }),
  );

  protected readonly groups = computed(() => {
    const names = this.grouped()
      ? [...new Set(this.items().map((item) => item.itemGroupName?.trim() ?? ''))]
      : [''];
    let srNo = 0;
    return names.map((name) => ({
      name,
      rows: this.items()
        .filter((item) => !this.grouped() || (item.itemGroupName?.trim() ?? '') === name)
        .map((item): PreviewRow => ({ srNo: ++srNo, item })),
    }));
  });

  protected secondaryAmount(price: number): number | null {
    const currency = this.secondaryCurrency();
    return currency ? price * currency.rate : null;
  }
}
