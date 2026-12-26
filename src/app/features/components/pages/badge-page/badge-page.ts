import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  Alert02Icon,
  ArrowUpRight01Icon,
  CheckmarkBadge01Icon,
  Clock01Icon,
} from '@hugeicons/core-free-icons';
import { Badge, BadgeVariant } from '../../../../shared/components/badge/badge';

interface BadgeExample {
  variant: BadgeVariant;
  label: string;
}

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [Badge, HugeiconsIconComponent],
  selector: 'app-badge-page',
  templateUrl: './badge-page.html',
})
export class BadgePage {
  protected readonly verifiedIcon = CheckmarkBadge01Icon;
  protected readonly pendingIcon = Clock01Icon;
  protected readonly alertIcon = Alert02Icon;
  protected readonly openIcon = ArrowUpRight01Icon;

  protected readonly variants: BadgeExample[] = [
    { variant: 'default', label: 'Default' },
    { variant: 'secondary', label: 'Secondary' },
    { variant: 'destructive', label: 'Destructive' },
    { variant: 'outline', label: 'Outline' },
    { variant: 'ghost', label: 'Ghost' },
  ];

  protected readonly statuses: BadgeExample[] = [
    { variant: 'success', label: 'In stock' },
    { variant: 'warning', label: 'Low stock' },
    { variant: 'destructive', label: 'Out of stock' },
    { variant: 'info', label: 'On order' },
  ];

  protected readonly orders: BadgeExample[] = [
    { variant: 'success', label: 'Paid' },
    { variant: 'warning', label: 'Pending' },
    { variant: 'destructive', label: 'Failed' },
    { variant: 'secondary', label: 'Draft' },
  ];
}
