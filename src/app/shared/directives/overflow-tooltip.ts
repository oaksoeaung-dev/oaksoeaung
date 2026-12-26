import {
  afterNextRender,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';

@Directive({
  host: { '[attr.tabindex]': 'truncated() ? 0 : null' },
  hostDirectives: [MatTooltip],
  selector: '[appOverflowTooltip]',
})
export class OverflowTooltip {
  readonly text = input.required<string>({ alias: 'appOverflowTooltip' });

  protected readonly truncated = signal(false);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const tooltip = inject(MatTooltip);
    const destroyRef = inject(DestroyRef);
    const measure = (): void => this.truncated.set(element.scrollWidth > element.clientWidth);

    afterNextRender(() => {
      const observer = new ResizeObserver(measure);
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });

    effect(() => {
      tooltip.message = this.text();
      tooltip.disabled = !this.truncated();
    });
  }
}
