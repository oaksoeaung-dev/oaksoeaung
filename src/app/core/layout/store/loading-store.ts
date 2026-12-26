import { computed, Service, signal } from '@angular/core';

@Service()
export class LoadingStore {
  readonly #pending = signal(0);

  readonly active = computed(() => this.#pending() > 0);

  begin(): () => void {
    let released = false;
    this.#pending.update((count) => count + 1);
    return () => {
      if (!released) {
        released = true;
        this.#pending.update((count) => count - 1);
      }
    };
  }
}
