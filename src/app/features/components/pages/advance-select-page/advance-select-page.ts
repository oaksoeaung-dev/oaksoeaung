import { Component, computed, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatHint } from '@angular/material/form-field';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  Add01Icon,
  Airplane01Icon,
  Cancel01Icon,
  CargoShipIcon,
  DeliveryTruck01Icon,
  Train01Icon,
  UserCheck01Icon,
} from '@hugeicons/core-free-icons';
import { Badge } from '../../../../shared/components/badge/badge';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { SelectFooter } from '../../../../shared/components/select/directives/select-footer';
import { SelectGroup } from '../../../../shared/components/select/directives/select-group';
import { SelectItem } from '../../../../shared/components/select/directives/select-item';
import { SelectValue } from '../../../../shared/components/select/directives/select-value';
import {
  SelectAction,
  SelectActions,
} from '../../../../shared/components/select/models/select.model';
import { Select } from '../../../../shared/components/select/select';
import { Carrier, Plan, Supplier, WarehouseRegion } from '../../models/advance-select.model';

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [
    Badge,
    FormField,
    HugeiconsIconComponent,
    LabeledField,
    MatButton,
    MatError,
    MatFormField,
    MatHint,
    Select,
    SelectFooter,
    SelectGroup,
    SelectItem,
    SelectValue,
  ],
  selector: 'app-advance-select-page',
  templateUrl: './advance-select-page.html',
})
export class AdvanceSelectPage {
  protected readonly addIcon = Add01Icon;

  protected readonly sizes = ['Small', 'Medium', 'Large', 'Extra large'];

  protected readonly days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  protected readonly plans: Plan[] = [
    { code: 'free', name: 'Free' },
    { code: 'team', name: 'Team' },
    { code: 'business', name: 'Business' },
    { code: 'enterprise', name: 'Enterprise', unavailable: true },
  ];

  protected readonly countries = [
    'Australia',
    'Belgium',
    'Brazil',
    'Canada',
    'Denmark',
    'France',
    'Germany',
    'India',
    'Indonesia',
    'Italy',
    'Japan',
    'Malaysia',
    'Netherlands',
    'New Zealand',
    'Norway',
    'Singapore',
    'South Korea',
    'Spain',
    'Sweden',
    'Thailand',
    'United Kingdom',
    'United States',
    'Vietnam',
  ];

  protected readonly regions: WarehouseRegion[] = [
    {
      region: 'Asia Pacific',
      warehouses: [
        { code: 'sin', name: 'Singapore' },
        { code: 'kul', name: 'Kuala Lumpur' },
        { code: 'tyo', name: 'Tokyo' },
      ],
    },
    {
      region: 'Europe',
      warehouses: [
        { code: 'rtm', name: 'Rotterdam' },
        { code: 'ham', name: 'Hamburg' },
        { code: 'anr', name: 'Antwerp' },
        { code: 'vlc', name: 'Valencia' },
      ],
    },
    {
      region: 'Americas',
      warehouses: [
        { code: 'nyc', name: 'New York' },
        { code: 'sao', name: 'São Paulo' },
      ],
    },
  ];

  protected readonly carriers: Carrier[] = [
    {
      code: 'road',
      name: 'Road',
      detail: 'Door to door within the region, two to five days.',
      icon: DeliveryTruck01Icon,
    },
    {
      code: 'rail',
      name: 'Rail',
      detail: 'Between hubs, cheaper for heavy loads.',
      icon: Train01Icon,
    },
    {
      code: 'sea',
      name: 'Sea',
      detail: 'Full containers, three to six weeks.',
      icon: CargoShipIcon,
    },
    {
      code: 'air',
      name: 'Air',
      detail: 'Next day for small parcels, at the highest cost.',
      icon: Airplane01Icon,
    },
  ];

  protected readonly suppliers = signal<Supplier[]>([
    { id: 1, name: 'Northwind Timber' },
    { id: 2, name: 'Harbour Steel' },
    { id: 3, name: 'Lumen Lighting' },
    { id: 4, name: 'Kanso Fittings' },
  ]);

  protected readonly model = signal({
    size: 'Medium' as string | null,
    plan: null as string | null,
    country: null as string | null,
    warehouse: 'rtm' as string | null,
    carrier: 'road' as string | null,
    days: ['Monday', 'Wednesday'] as readonly string[],
    markets: [] as readonly string[],
    routes: ['sin', 'rtm'] as readonly string[],
    modes: ['road', 'sea'] as readonly string[],
    supplier: null as number | null,
    owner: null as string | null,
    reviewer: null as string | null,
    packaging: 'Medium' as string | null,
  });

  protected readonly fields = form(this.model, (path) => {
    required(path.owner, { message: 'Choose an owner.' });
  });

  protected readonly ownerError = computed(() => this.fields.owner().errors()[0]?.message);

  protected readonly owners = ['Alex Morgan', 'Priya Nair', 'Tomas Oliveira'];

  protected readonly lastAction = signal('none');

  protected readonly reviewerActions = computed<SelectActions>(() => [
    {
      id: 'clear',
      label: 'Clear reviewer',
      icon: Cancel01Icon,
      disabled: this.model().reviewer === null,
    },
    { id: 'assign-to-me', label: 'Assign to me', icon: UserCheck01Icon },
  ]);

  protected readonly packagingActions = computed<SelectActions>(() => [
    {
      id: 'clear',
      label: 'Clear packaging',
      icon: Cancel01Icon,
      disabled: this.model().packaging === null,
    },
  ]);

  protected onReviewerAction(action: SelectAction): void {
    this.lastAction.set(action.label);
    const reviewer = action.id === 'clear' ? null : this.owners[0];
    this.model.update((model) => ({ ...model, reviewer }));
  }

  protected onPackagingAction(action: SelectAction): void {
    this.lastAction.set(action.label);
    this.model.update((model) => ({ ...model, packaging: null }));
  }

  protected addSupplier(name: string, close: () => void): void {
    const trimmed = name.trim();
    if (!trimmed) {
      return;
    }
    const id = this.suppliers().length + 1;
    this.suppliers.update((suppliers) => [...suppliers, { id, name: trimmed }]);
    this.model.update((model) => ({ ...model, supplier: id }));
    close();
  }
}
