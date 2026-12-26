import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatTableModule } from '@angular/material/table';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  Analytics01Icon,
  DeliveryTruck01Icon,
  Invoice01Icon,
  RefreshIcon,
} from '@hugeicons/core-free-icons';
import { Badge, BadgeVariant } from '../../../../shared/components/badge/badge';
import { Skeleton } from '../../../../shared/directives/skeleton';
import { Product, ProductStatus } from '../../models/product.model';
import { Report, Teammate } from '../../models/skeleton-demo.model';
import { createSampleProducts } from '../../utils/product.utils';

const LOAD_TIME = 2500;

const STATUS_VARIANT: Record<ProductStatus, BadgeVariant> = {
  'In stock': 'success',
  'Low stock': 'warning',
  'Out of stock': 'destructive',
};

const REPORTS: Report[] = [
  {
    icon: Analytics01Icon,
    title: 'Sales by region',
    summary: 'Revenue for the last 30 days, split by region and compared with the month before.',
    status: 'Up to date',
    variant: 'success',
  },
  {
    icon: Invoice01Icon,
    title: 'Unpaid invoices',
    summary: 'Invoices past their due date, oldest first, with the customer and the amount owed.',
    status: 'Needs review',
    variant: 'warning',
  },
  {
    icon: DeliveryTruck01Icon,
    title: 'Late shipments',
    summary: 'Orders that left the warehouse after the promised date, grouped by carrier.',
    status: 'Up to date',
    variant: 'success',
  },
];

const TEAM: Teammate[] = [
  { initials: 'AM', name: 'Alex Morgan', email: 'alex.morgan@example.com', role: 'Owner' },
  { initials: 'PN', name: 'Priya Nair', email: 'priya.nair@example.com', role: 'Admin' },
  { initials: 'TO', name: 'Tomas Oliveira', email: 'tomas.oliveira@example.com', role: 'Member' },
  { initials: 'LW', name: 'Lin Wei', email: 'lin.wei@example.com', role: 'Member' },
];

const PLACEHOLDER_REPORT: Report = {
  icon: Analytics01Icon,
  title: '',
  summary: '',
  status: 'Up to date',
  variant: 'secondary',
};

const PLACEHOLDER_TEAMMATE: Teammate = { initials: '', name: '', email: '', role: 'Member' };

const PLACEHOLDER_PRODUCT: Product = {
  sku: '',
  name: '',
  category: '',
  status: 'In stock',
  stock: 0,
  price: 0,
};

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [Badge, HugeiconsIconComponent, MatButton, MatCheckbox, MatTableModule, Skeleton],
  selector: 'app-skeleton-page',
  templateUrl: './skeleton-page.html',
})
export class SkeletonPage {
  readonly #products = createSampleProducts(5);
  #timer: ReturnType<typeof setTimeout> | undefined;

  protected readonly reloadIcon = RefreshIcon;
  protected readonly columns = ['sku', 'name', 'category', 'status', 'stock'];

  protected readonly fetching = signal(false);
  protected readonly held = signal(false);
  protected readonly loading = computed(() => this.fetching() || this.held());

  protected readonly reports = computed(() =>
    this.loading() ? REPORTS.map(() => PLACEHOLDER_REPORT) : REPORTS,
  );

  protected readonly team = computed(() =>
    this.loading() ? TEAM.map(() => PLACEHOLDER_TEAMMATE) : TEAM,
  );

  protected readonly products = computed(() =>
    this.loading() ? this.#products.map(() => PLACEHOLDER_PRODUCT) : this.#products,
  );

  constructor() {
    this.reload();
    inject(DestroyRef).onDestroy(() => clearTimeout(this.#timer));
  }

  protected variantFor(status: ProductStatus): BadgeVariant {
    return STATUS_VARIANT[status];
  }

  protected reload(): void {
    clearTimeout(this.#timer);
    this.fetching.set(true);
    this.#timer = setTimeout(() => this.fetching.set(false), LOAD_TIME);
  }
}
