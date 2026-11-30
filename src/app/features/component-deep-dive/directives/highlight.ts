import { computed, Directive, input, output, signal } from '@angular/core';

const ACTIVE_CLASS = 'bg-tertiary-container text-on-tertiary-container';
const DEFAULT_CLASS = 'bg-surface-container-high';
const BASE_CLASS =
  'cursor-pointer rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

@Directive({
  selector: '[appHighlight]',
  host: {
    tabindex: '0',
    '[class]': 'classes()',
    '(click)': 'toggleActive()',
    '(keydown.enter)': 'toggleActive()',
    '(keydown.space)': '$event.preventDefault(); toggleActive()',
  },
  exportAs: 'appHighlight',
})
export class Highlight {
  readonly color = input('', { alias: 'appHighlight' });

  readonly isActive = signal(false);

  protected readonly classes = computed(
    () => `${BASE_CLASS} ${this.isActive() ? ACTIVE_CLASS : this.color() || DEFAULT_CLASS}`,
  );

  readonly activated = output();

  readonly deactivated = output<number>();

  #activationTime = -1;

  toggleActive(): void {
    this.isActive.update((value) => !value);

    if (this.isActive()) {
      this.activated.emit();
      this.#activationTime = Date.now();
    } else {
      const elapsed = Date.now() - this.#activationTime;
      this.#activationTime = -1;
      this.deactivated.emit(elapsed);
    }
  }
}
