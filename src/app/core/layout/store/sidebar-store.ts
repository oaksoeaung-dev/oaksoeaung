import { DOCUMENT, inject, Service, signal } from '@angular/core';

const STORAGE_KEY = 'oem-sidebar';
const COLLAPSED = 'collapsed';

@Service()
export class SidebarStore {
  readonly #document = inject(DOCUMENT);
  readonly #expanded = signal(this.#read());

  readonly expanded = this.#expanded.asReadonly();

  set(expanded: boolean): void {
    this.#expanded.set(expanded);
    this.#write(expanded);
  }

  toggle(): void {
    this.set(!this.#expanded());
  }

  #read(): boolean {
    try {
      return this.#document.defaultView?.localStorage.getItem(STORAGE_KEY) !== COLLAPSED;
    } catch {
      return true;
    }
  }

  #write(expanded: boolean): void {
    try {
      const storage = this.#document.defaultView?.localStorage;
      if (expanded) {
        storage?.removeItem(STORAGE_KEY);
      } else {
        storage?.setItem(STORAGE_KEY, COLLAPSED);
      }
    } catch {
      return;
    }
  }
}
