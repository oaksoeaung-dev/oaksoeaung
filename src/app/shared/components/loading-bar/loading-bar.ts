import {
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';

type LoadingBarState = 'idle' | 'loading' | 'done';

const SHOW_DELAY = 200;
const MINIMUM_VISIBLE = 400;
const SETTLE_DELAY = 100;

@Component({
  host: { '[attr.data-state]': 'state()', role: 'status' },
  selector: 'app-loading-bar',
  styleUrl: './loading-bar.css',
  templateUrl: './loading-bar.html',
})
export class LoadingBar {
  #timer: ReturnType<typeof setTimeout> | undefined;
  #shownAt = 0;

  readonly active = input.required<boolean>();
  readonly label = input('Loading');

  protected readonly state = signal<LoadingBarState>('idle');
  protected readonly visible = computed(() => this.state() !== 'idle');

  constructor() {
    effect(() => {
      const active = this.active();
      untracked(() => (active ? this.#start() : this.#stop()));
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.#timer));
  }

  protected onTransitionEnd(event: TransitionEvent): void {
    if (event.propertyName === 'opacity' && this.state() === 'done') {
      this.state.set('idle');
    }
  }

  #start(): void {
    clearTimeout(this.#timer);
    if (this.state() === 'loading') {
      return;
    }
    this.#timer = setTimeout(() => {
      this.#shownAt = Date.now();
      this.state.set('loading');
    }, SHOW_DELAY);
  }

  #stop(): void {
    clearTimeout(this.#timer);
    if (this.state() !== 'loading') {
      return;
    }
    const remaining = MINIMUM_VISIBLE - (Date.now() - this.#shownAt);
    this.#timer = setTimeout(() => this.state.set('done'), Math.max(remaining, SETTLE_DELAY));
  }
}
