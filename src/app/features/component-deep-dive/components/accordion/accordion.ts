import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-accordion',
  templateUrl: './accordion.html',
  styleUrl: './accordion.scss',
  host: {
    class: 'grid bg-surface-container-low overflow-hidden rounded-md',
  },
})
export class Accordion {
  readonly #isExpended = signal<boolean>(false);

  protected readonly isExpended = this.#isExpended.asReadonly();

  protected readonly isCollapsed = computed(() => !this.#isExpended());

  toggle() {
    this.#isExpended.update((p) => !p);
  }
}
