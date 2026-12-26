import { CurrencyPipe } from '@angular/common';
import { Component, computed, linkedSignal, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { MatIconButton } from '@angular/material/button';
import { MatFormField, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortHeader, Sort } from '@angular/material/sort';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Cancel01Icon, Search01Icon } from '@hugeicons/core-free-icons';
import { Badge, BadgeVariant } from '../../../../shared/components/badge/badge';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { Product, ProductStatus } from '../../models/product.model';
import { compareProducts, createSampleProducts, matchesProduct } from '../../utils/product.utils';

const PRODUCT_COUNT = 120;
const DEFAULT_PAGE_SIZE = 10;
const STATUS_VARIANTS: Record<ProductStatus, BadgeVariant> = {
  'In stock': 'success',
  'Low stock': 'warning',
  'Out of stock': 'destructive',
};

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [
    Badge,
    CurrencyPipe,
    FormField,
    HugeiconsIconComponent,
    LabeledField,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatFormField,
    MatHeaderCell,
    MatHeaderCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatIconButton,
    MatInput,
    MatNoDataRow,
    MatPaginator,
    MatPrefix,
    MatRow,
    MatRowDef,
    MatSort,
    MatSortHeader,
    MatSuffix,
    MatTable,
  ],
  selector: 'app-data-table-page',
  templateUrl: './data-table-page.html',
})
export class DataTablePage {
  protected readonly searchIcon = Search01Icon;
  protected readonly clearIcon = Cancel01Icon;

  protected readonly columns: (keyof Product)[] = [
    'sku',
    'name',
    'category',
    'status',
    'stock',
    'price',
  ];
  protected readonly pageSizeOptions = [10, 25, 50];

  protected readonly products = createSampleProducts(PRODUCT_COUNT);

  protected readonly model = signal({ query: '' });
  protected readonly fields = form(this.model);

  protected readonly sort = signal<Sort>({ active: '', direction: '' });
  protected readonly pageSize = signal(DEFAULT_PAGE_SIZE);

  protected readonly filtered = computed(() =>
    this.products.filter((product) => matchesProduct(product, this.model().query)),
  );

  protected readonly sorted = computed(() => {
    const { active, direction } = this.sort();
    if (!active || !direction) {
      return this.filtered();
    }
    const key = active as keyof Product;
    const factor = direction === 'asc' ? 1 : -1;
    return [...this.filtered()].sort((a, b) => compareProducts(a, b, key) * factor);
  });

  protected readonly pageIndex = linkedSignal({
    source: () => ({ query: this.model().query, sort: this.sort(), size: this.pageSize() }),
    computation: () => 0,
  });

  protected readonly rows = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.sorted().slice(start, start + this.pageSize());
  });

  protected variantOf(product: Product): BadgeVariant {
    return STATUS_VARIANTS[product.status];
  }

  protected clearQuery(): void {
    this.fields.query().value.set('');
  }

  protected onSort(sort: Sort): void {
    this.sort.set(sort);
  }

  protected onPage(event: PageEvent): void {
    this.pageSize.set(event.pageSize);
    this.pageIndex.set(event.pageIndex);
  }
}
