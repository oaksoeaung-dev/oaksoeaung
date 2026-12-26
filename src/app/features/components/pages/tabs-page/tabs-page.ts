import { Component, signal } from '@angular/core';
import { MatTab, MatTabGroup, MatTabLabel } from '@angular/material/tabs';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  Analytics01Icon,
  Clock01Icon,
  Note01Icon,
  Package01Icon,
} from '@hugeicons/core-free-icons';
import { Badge } from '../../../../shared/components/badge/badge';

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [Badge, HugeiconsIconComponent, MatTab, MatTabGroup, MatTabLabel],
  selector: 'app-tabs-page',
  templateUrl: './tabs-page.html',
})
export class TabsPage {
  protected readonly overviewIcon = Analytics01Icon;
  protected readonly stockIcon = Package01Icon;
  protected readonly historyIcon = Clock01Icon;
  protected readonly notesIcon = Note01Icon;

  protected readonly selected = signal(0);

  protected readonly regions = [
    'Singapore',
    'Rotterdam',
    'Hamburg',
    'Antwerp',
    'Felixstowe',
    'Valencia',
    'Piraeus',
    'Gdansk',
    'Gothenburg',
    'Le Havre',
    'Genoa',
    'Algeciras',
  ];

  protected readonly queues = [
    { label: 'Open', count: 12 },
    { label: 'Packed', count: 4 },
    { label: 'Shipped', count: 38 },
  ];
}
