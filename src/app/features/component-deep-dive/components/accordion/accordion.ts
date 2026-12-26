import { Component, computed, contentChild, signal } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatTooltip } from '@angular/material/tooltip';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ArrowDown01Icon } from '@hugeicons/core-free-icons';
import { AccordionToggler } from '../accordion-toggler/accordion-toggler';

@Component({
  host: { class: 'grid overflow-hidden rounded-md bg-surface-container-low' },
  imports: [HugeiconsIconComponent, MatIconButton, MatTooltip],
  selector: 'app-accordion',
  styleUrl: './accordion.scss',
  templateUrl: './accordion.html',
})
export class Accordion {
  readonly #isExpanded = signal(false);

  readonly isExpanded = this.#isExpanded.asReadonly();

  protected readonly isCollapsed = computed(() => !this.#isExpanded());

  protected readonly accordionToggler = contentChild(AccordionToggler);

  protected readonly hasCustomToggle = computed(() => !!this.accordionToggler());

  protected readonly chevronIcon = ArrowDown01Icon;

  toggle(): void {
    this.#isExpanded.update((expanded) => !expanded);
  }
}
