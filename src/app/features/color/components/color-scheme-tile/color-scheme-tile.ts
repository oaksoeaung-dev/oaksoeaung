import { BreakpointObserver } from '@angular/cdk/layout';
import { ViewportScroller } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ColorRole } from '../../models/color.model';

@Component({
  imports: [RouterLink],
  selector: 'app-color-scheme-tile',
  templateUrl: './color-scheme-tile.html',
  host: { class: 'block' },
})
export class ColorSchemeTile {
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly breakpointObserver = inject(BreakpointObserver);

  readonly role = input.required<ColorRole>();

  protected scrollToRole(): void {
    const reducedMotion = this.breakpointObserver.isMatched('(prefers-reduced-motion: reduce)');
    this.viewportScroller.scrollToAnchor(this.role().id, {
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  }
}
