import { BreakpointObserver } from '@angular/cdk/layout';
import { ViewportScroller } from '@angular/common';
import { afterNextRender, Component, DOCUMENT, inject, input, signal } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ArrowUp01Icon } from '@hugeicons/core-free-icons';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { PageSection } from '../../models/page-section.model';

const ACTIVE_SECTION_OFFSET = 120;

@Component({
  imports: [HugeiconsIconComponent, MatButtonModule, RouterLink],
  selector: 'app-on-this-page',
  templateUrl: './on-this-page.html',
  host: {
    class: 'block',
    '(window:scroll)': 'updateActiveSection()',
  },
})
export class OnThisPage {
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly document = inject(DOCUMENT);

  readonly sections = input.required<PageSection[]>();

  protected readonly upIcon = ArrowUp01Icon;
  protected readonly activeSection = signal('');

  constructor() {
    afterNextRender(() => this.updateActiveSection());
  }

  protected scrollToSection(id: string): void {
    this.viewportScroller.scrollToAnchor(id, { behavior: this.scrollBehavior() });
  }

  protected scrollToTop(): void {
    this.viewportScroller.scrollToPosition([0, 0], { behavior: this.scrollBehavior() });
  }

  protected updateActiveSection(): void {
    const sections = this.sections();
    const view = this.document.defaultView;
    if (!view || !sections.length) {
      return;
    }
    const root = this.document.documentElement;
    if (view.scrollY + view.innerHeight >= root.scrollHeight - 2) {
      this.activeSection.set(sections[sections.length - 1].id);
      return;
    }
    let active = sections[0].id;
    for (const section of sections) {
      const top = this.document.getElementById(section.id)?.getBoundingClientRect().top;
      if (top !== undefined && top <= ACTIVE_SECTION_OFFSET) {
        active = section.id;
      }
    }
    this.activeSection.set(active);
  }

  private scrollBehavior(): ScrollBehavior {
    return this.breakpointObserver.isMatched('(prefers-reduced-motion: reduce)')
      ? 'instant'
      : 'smooth';
  }
}
