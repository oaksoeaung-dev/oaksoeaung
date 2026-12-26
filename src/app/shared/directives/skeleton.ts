import { LiveAnnouncer } from '@angular/cdk/a11y';
import { DestroyRef, Directive, effect, inject, input, untracked } from '@angular/core';

const REPEAT_MARK = '\u00A0';

const marked = new Map<string, boolean>();

function distinct(message: string): string {
  const mark = !(marked.get(message) ?? true);
  marked.set(message, mark);
  return mark ? `${message}${REPEAT_MARK}` : message;
}

@Directive({
  host: {
    class: 'skeleton',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.aria-hidden]': 'loading() ? "true" : null',
    '[attr.inert]': 'loading() ? "" : null',
  },
  selector: '[appSkeleton]',
})
export class Skeleton {
  readonly #announcer = inject(LiveAnnouncer);
  #announced = false;

  readonly loading = input.required<boolean>({ alias: 'appSkeleton' });
  readonly label = input('Loading', { alias: 'appSkeletonLabel' });

  constructor() {
    effect(() => {
      const loading = this.loading();
      untracked(() => (loading ? this.#start() : this.#finish()));
    });
    inject(DestroyRef).onDestroy(() => this.#finish());
  }

  #start(): void {
    const label = this.label();
    if (label) {
      this.#announced = true;
      void this.#announcer.announce(distinct(label), 'polite');
    }
  }

  #finish(): void {
    if (this.#announced) {
      this.#announced = false;
      this.#announcer.clear();
    }
  }
}
