import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { LoadingStore } from '../../../../core/layout/store/loading-store';
import { LoadingBar } from '../../../../shared/components/loading-bar/loading-bar';

const PAGE_TIME = 3000;
const CARD_TIME = 2500;

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [LoadingBar, MatButton, MatCheckbox],
  selector: 'app-loading-bar-page',
  templateUrl: './loading-bar-page.html',
})
export class LoadingBarPage {
  readonly #loading = inject(LoadingStore);
  #release: (() => void) | undefined;
  #pageTimer: ReturnType<typeof setTimeout> | undefined;
  #cardTimer: ReturnType<typeof setTimeout> | undefined;
  #quickTimer: ReturnType<typeof setTimeout> | undefined;

  protected readonly fetching = signal(false);
  protected readonly held = signal(false);
  protected readonly cardLoading = computed(() => this.fetching() || this.held());
  protected readonly quickLoading = signal(false);

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.#pageTimer);
      clearTimeout(this.#cardTimer);
      clearTimeout(this.#quickTimer);
      this.#release?.();
    });
  }

  protected loadPage(): void {
    clearTimeout(this.#pageTimer);
    this.#release?.();
    this.#release = this.#loading.begin();
    this.#pageTimer = setTimeout(() => this.#release?.(), PAGE_TIME);
  }

  protected loadCard(): void {
    clearTimeout(this.#cardTimer);
    this.fetching.set(true);
    this.#cardTimer = setTimeout(() => this.fetching.set(false), CARD_TIME);
  }

  protected loadQuick(time: number): void {
    clearTimeout(this.#quickTimer);
    this.quickLoading.set(true);
    this.#quickTimer = setTimeout(() => this.quickLoading.set(false), time);
  }
}
