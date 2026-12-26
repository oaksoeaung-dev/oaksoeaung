import { Component, computed, input } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ArrowRight01Icon, Home01Icon, MoreHorizontalIcon } from '@hugeicons/core-free-icons';
import { BreadcrumbItem } from '../../models/layout.model';

@Component({
  host: { class: 'block min-w-0', '[class.is-deep]': 'parents().length > 1' },
  imports: [HugeiconsIconComponent, MatTooltip, RouterLink],
  selector: 'app-breadcrumb',
  styleUrl: './breadcrumb.scss',
  templateUrl: './breadcrumb.html',
})
export class Breadcrumb {
  readonly items = input.required<BreadcrumbItem[]>();

  protected readonly parents = computed(() => this.items().slice(0, -1));
  protected readonly current = computed(() => this.items().at(-1));
  protected readonly parentLabels = computed(() =>
    this.parents()
      .map((item) => item.label)
      .join(', '),
  );

  protected readonly homeIcon = Home01Icon;
  protected readonly separatorIcon = ArrowRight01Icon;
  protected readonly moreIcon = MoreHorizontalIcon;
}
