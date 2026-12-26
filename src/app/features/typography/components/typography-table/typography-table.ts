import { Component } from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatFooterCell,
  MatFooterCellDef,
  MatFooterRow,
  MatFooterRowDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';
import { UsageRow } from '../../models/typography.model';

@Component({
  host: { class: 'block' },
  imports: [
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatFooterCell,
    MatFooterCellDef,
    MatFooterRow,
    MatFooterRowDef,
    MatHeaderCell,
    MatHeaderCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatTable,
  ],
  selector: 'app-typography-table',
  templateUrl: './typography-table.html',
})
export class TypographyTable {
  protected readonly columns = ['plan', 'seats', 'storage', 'price'];
  protected readonly rows: UsageRow[] = [
    { plan: 'Starter', seats: 12, storage: 120, price: '240.00' },
    { plan: 'Team', seats: 48, storage: 960, price: '1,152.00' },
    { plan: 'Business', seats: 108, storage: 1530, price: '2,920.00' },
  ];
  protected readonly total: UsageRow = {
    plan: 'Total',
    seats: 168,
    storage: 2610,
    price: '4,312.00',
  };
}
