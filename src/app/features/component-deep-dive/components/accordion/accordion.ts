import { Component, computed, input, signal } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ArrowDown01Icon } from '@hugeicons/core-free-icons';

@Component({
  imports: [HugeiconsIconComponent],
  selector: 'app-accordion',
  templateUrl: './accordion.html',
  host: {
    class: 'grid bg-surface-container-low overflow-hidden rounded-md',
  },
})
export class Accordion {
  readonly #isExpended = signal<boolean>(false);

  protected readonly isExpended = this.#isExpended.asReadonly();

  protected readonly isCollapsed = computed(() => !this.#isExpended());

  protected readonly chevronIcon = ArrowDown01Icon;

  public readonly header = input();

  public readonly content = input();

  toggle() {
    this.#isExpended.update((p) => !p);
  }
}
