import { Component } from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';
import { Blank } from '../../components/blank/blank';
import { Decorate } from '../../directives/decorate';
import { Highlight } from '../../directives/highlight';
import { Underline } from '../../directives/underline';
import { Activity } from '../../models/activity.model';

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [
    Blank,
    Decorate,
    Highlight,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatTable,
    Underline,
  ],
  selector: 'app-directives-page',
  templateUrl: './directives-page.html',
})
export class DirectivesPage {
  protected readonly columns = ['name', 'cost', 'fun'];
  protected readonly activities: Activity[] = [
    { name: 'Picnic in the park', cost: 'A few sandwiches', fun: 'High' },
    { name: 'Backyard camping', cost: 'Free', fun: 'Very high' },
    { name: 'Library treasure hunt', cost: 'Free', fun: 'Surprisingly high' },
    { name: 'Making pancakes', cost: 'One smoke alarm battery', fun: 'Legendary' },
  ];

  protected onDeactivation(elapsed: number): void {
    console.log(`Highlight deactivated after ${elapsed / 1000} seconds.`);
  }
}
