import { Component, computed, contentChild, signal } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ArrowDown01Icon } from '@hugeicons/core-free-icons';
import { AccordionToggler } from './accordion-toggler/accordion-toggler';

@Component({
  imports: [HugeiconsIconComponent, MatIconButton],
  selector: 'app-accordion',
  templateUrl: './accordion.html',
  styleUrl: './accordion.scss',
  host: {
    class: 'grid bg-surface-container-low overflow-hidden rounded-md',
  },
})
export class Accordion {
  readonly #isExpended = signal<boolean>(false);

  readonly isExpended = this.#isExpended.asReadonly();

  protected readonly isCollapsed = computed(() => !this.#isExpended());

  protected accordionToggler = contentChild(AccordionToggler);

  protected readonly hasCustomToggle = computed(() => !!this.accordionToggler());

  protected readonly chevronIcon = ArrowDown01Icon;

  toggle() {
    this.#isExpended.update((p) => !p);
  }
}
