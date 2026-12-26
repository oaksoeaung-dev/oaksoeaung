import { computed, Directive, input, output, signal } from '@angular/core';

const BASE_CLASS =
  'cursor-pointer rounded-xs py-0.5 hover:bg-linear-to-r hover:from-current/hover hover:to-current/hover active:bg-linear-to-r active:from-current/pressed active:to-current/pressed';
const DEFAULT_CLASS = 'bg-surface-container-high';
const ACTIVE_CLASS = 'bg-tertiary-container text-on-tertiary-container';

@Directive({
  exportAs: 'appHighlight',
  host: {
    role: 'button',
    tabindex: '0',
    '[attr.aria-pressed]': 'isActive()',
    '[class]': 'classes()',
    '(click)': 'toggleActive()',
    '(keydown.enter)': 'toggleActive()',
    '(keydown.space)': '$event.preventDefault(); toggleActive()',
  },
  selector: '[appHighlight]',
})
export class Highlight {
  readonly color = input('', { alias: 'appHighlight' });

  readonly activated = output();
  readonly deactivated = output<number>();

  readonly isActive = signal(false);

  protected readonly classes = computed(() =>
    this.isActive()
      ? `${BASE_CLASS} ${ACTIVE_CLASS}`
      : `${BASE_CLASS} ${this.color() || DEFAULT_CLASS}`,
  );

  #activatedAt = 0;

  toggleActive(): void {
    this.isActive.update((active) => !active);

    if (this.isActive()) {
      this.#activatedAt = Date.now();
      this.activated.emit();
    } else {
      this.deactivated.emit(Date.now() - this.#activatedAt);
    }
  }
}
