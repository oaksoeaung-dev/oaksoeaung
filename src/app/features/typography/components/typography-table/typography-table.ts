import { Component } from '@angular/core';

@Component({
  selector: 'app-typography-table',
  templateUrl: './typography-table.html',
})
export class TypographyTable {
  protected readonly rows = [
    { plan: 'Starter', seats: 12, storage: 120, price: '240.00' },
    { plan: 'Team', seats: 48, storage: 960, price: '1,152.00' },
    { plan: 'Business', seats: 108, storage: 1530, price: '2,920.00' },
  ];
}
