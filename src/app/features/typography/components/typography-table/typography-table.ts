import { Component } from '@angular/core';
import { PlanUsage } from '../../models/typography.model';

@Component({
  imports: [],
  selector: 'app-typography-table',
  templateUrl: './typography-table.html',
})
export class TypographyTable {
  protected readonly rows: PlanUsage[] = [
    { plan: 'Starter', seats: '12', storage: '60', price: '120.00' },
    { plan: 'Team', seats: '48', storage: '550', price: '1,152.00' },
    { plan: 'Business', seats: '108', storage: '2,000', price: '3,040.00' },
  ];
}
