import { Component, input } from '@angular/core';

export type BadgeVariant =
  'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'success' | 'warning' | 'info';

@Component({
  host: { '[attr.data-variant]': 'variant()', 'data-skeleton': 'block' },
  selector: 'app-badge',
  styleUrl: './badge.css',
  templateUrl: './badge.html',
})
export class Badge {
  readonly variant = input<BadgeVariant>('default');
}
