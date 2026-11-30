import { Directive, ElementRef, inject, signal } from '@angular/core';
import { clamp } from '../utils/math.utils';

@Directive({
  selector: '[appTrackMouse]',
  host: {
    '(mousemove)': 'mouseMoved($event)',
    '[style.--mouse-x.px]': 'x()',
    '[style.--mouse-y.px]': 'y()',
  },
  exportAs: 'appTrackMouse',
})
export class TrackMouse {
  private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly x = signal(0);
  readonly y = signal(0);

  protected mouseMoved(event: MouseEvent): void {
    const rectangle = this.hostElement.getBoundingClientRect();
    this.x.set(clamp(0, event.clientX - rectangle.left, rectangle.width));
    this.y.set(clamp(0, event.clientY - rectangle.top, rectangle.height));
  }
}
