import { BreakpointObserver } from '@angular/cdk/layout';
import { ViewportScroller } from '@angular/common';
import { afterNextRender, Component, DOCUMENT, inject, signal } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ArrowUp01Icon } from '@hugeicons/core-free-icons';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { TypographyBlocks } from '../../components/typography-blocks/typography-blocks';
import { TypographyCode } from '../../components/typography-code/typography-code';
import { TypographyHeadings } from '../../components/typography-headings/typography-headings';
import { TypographyInline } from '../../components/typography-inline/typography-inline';
import { TypographyLists } from '../../components/typography-lists/typography-lists';
import { TypographyParagraphs } from '../../components/typography-paragraphs/typography-paragraphs';
import { TypographyQuotes } from '../../components/typography-quotes/typography-quotes';
import { TypographyRole } from '../../components/typography-role/typography-role';
import { TypographyTable } from '../../components/typography-table/typography-table';
import { TypographyUtilities } from '../../components/typography-utilities/typography-utilities';
import { TypeRole } from '../../models/typography.model';

const ACTIVE_SECTION_OFFSET = 120;

@Component({
  imports: [
    HugeiconsIconComponent,
    MatButtonModule,
    RouterLink,
    TypographyBlocks,
    TypographyCode,
    TypographyHeadings,
    TypographyInline,
    TypographyLists,
    TypographyParagraphs,
    TypographyQuotes,
    TypographyRole,
    TypographyTable,
    TypographyUtilities,
  ],
  selector: 'app-typography-page',
  templateUrl: './typography-page.html',
  host: { '(window:scroll)': 'updateActiveSection()' },
})
export class TypographyPage {
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly document = inject(DOCUMENT);

  protected readonly upIcon = ArrowUp01Icon;
  protected readonly activeSection = signal('scale');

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
    const view = this.document.defaultView;
    if (!view) {
      return;
    }
    const root = this.document.documentElement;
    if (view.scrollY + view.innerHeight >= root.scrollHeight - 2) {
      this.activeSection.set(this.sections[this.sections.length - 1].id);
      return;
    }
    let active = this.sections[0].id;
    for (const section of this.sections) {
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

  protected readonly sections = [
    { id: 'scale', label: 'Type scale' },
    { id: 'headings', label: 'Headings' },
    { id: 'paragraphs', label: 'Paragraphs' },
    { id: 'inline', label: 'Inline text' },
    { id: 'lists', label: 'Lists' },
    { id: 'quotes', label: 'Quotes' },
    { id: 'code', label: 'Code' },
    { id: 'tables', label: 'Tables' },
    { id: 'blocks', label: 'Other blocks' },
    { id: 'utilities', label: 'Text utilities' },
  ];

  protected readonly roles: TypeRole[] = [
    {
      name: 'Display',
      description:
        'Short, important text or numerals. The largest text on screen, best on large screens.',
      styles: [
        {
          name: 'Display large',
          className: 'text-display-lg',
          brand: true,
          size: 57,
          lineHeight: 64,
          weight: 400,
          tracking: -0.25,
          emphasizedClass: 'font-medium',
          emphasizedWeight: 500,
        },
        {
          name: 'Display medium',
          className: 'text-display-md',
          brand: true,
          size: 45,
          lineHeight: 52,
          weight: 400,
          tracking: 0,
          emphasizedClass: 'font-medium',
          emphasizedWeight: 500,
        },
        {
          name: 'Display small',
          className: 'text-display-sm',
          brand: true,
          size: 36,
          lineHeight: 44,
          weight: 400,
          tracking: 0,
          emphasizedClass: 'font-medium',
          emphasizedWeight: 500,
        },
      ],
    },
    {
      name: 'Headline',
      description:
        'Short, high-emphasis text that marks a primary passage or an important region, such as a dialog headline.',
      styles: [
        {
          name: 'Headline large',
          className: 'text-headline-lg',
          brand: true,
          size: 32,
          lineHeight: 40,
          weight: 400,
          tracking: 0,
          emphasizedClass: 'font-medium',
          emphasizedWeight: 500,
        },
        {
          name: 'Headline medium',
          className: 'text-headline-md',
          brand: true,
          size: 28,
          lineHeight: 36,
          weight: 400,
          tracking: 0,
          emphasizedClass: 'font-medium',
          emphasizedWeight: 500,
        },
        {
          name: 'Headline small',
          className: 'text-headline-sm',
          brand: true,
          size: 24,
          lineHeight: 32,
          weight: 400,
          tracking: 0,
          emphasizedClass: 'font-medium',
          emphasizedWeight: 500,
        },
      ],
    },
    {
      name: 'Title',
      description:
        'Medium-emphasis text that stays short and divides secondary passages or regions, such as an app bar title.',
      styles: [
        {
          name: 'Title large',
          className: 'text-title-lg',
          brand: true,
          size: 22,
          lineHeight: 28,
          weight: 400,
          tracking: 0,
          emphasizedClass: 'font-medium',
          emphasizedWeight: 500,
        },
        {
          name: 'Title medium',
          className: 'text-title-md',
          brand: false,
          size: 16,
          lineHeight: 24,
          weight: 500,
          tracking: 0.15,
          emphasizedClass: 'font-bold',
          emphasizedWeight: 700,
        },
        {
          name: 'Title small',
          className: 'text-title-sm',
          brand: false,
          size: 14,
          lineHeight: 20,
          weight: 500,
          tracking: 0.1,
          emphasizedClass: 'font-bold',
          emphasizedWeight: 700,
        },
      ],
    },
    {
      name: 'Body',
      description:
        'Longer passages of text. Body medium is the default and is already set on the page.',
      styles: [
        {
          name: 'Body large',
          className: 'text-body-lg',
          brand: false,
          size: 16,
          lineHeight: 24,
          weight: 400,
          tracking: 0.5,
          emphasizedClass: 'font-medium',
          emphasizedWeight: 500,
        },
        {
          name: 'Body medium',
          className: 'text-body-md',
          brand: false,
          size: 14,
          lineHeight: 20,
          weight: 400,
          tracking: 0.25,
          emphasizedClass: 'font-medium',
          emphasizedWeight: 500,
        },
        {
          name: 'Body small',
          className: 'text-body-sm',
          brand: false,
          size: 12,
          lineHeight: 16,
          weight: 400,
          tracking: 0.4,
          emphasizedClass: 'font-medium',
          emphasizedWeight: 500,
        },
      ],
    },
    {
      name: 'Label',
      description:
        'Text inside components and very small text such as captions. Buttons use label large.',
      styles: [
        {
          name: 'Label large',
          className: 'text-label-lg',
          brand: false,
          size: 14,
          lineHeight: 20,
          weight: 500,
          tracking: 0.1,
          emphasizedClass: 'font-label-lg-prominent',
          emphasizedWeight: 700,
        },
        {
          name: 'Label medium',
          className: 'text-label-md',
          brand: false,
          size: 12,
          lineHeight: 16,
          weight: 500,
          tracking: 0.5,
          emphasizedClass: 'font-label-md-prominent',
          emphasizedWeight: 700,
        },
        {
          name: 'Label small',
          className: 'text-label-sm',
          brand: false,
          size: 11,
          lineHeight: 16,
          weight: 500,
          tracking: 0.5,
          emphasizedClass: 'font-bold',
          emphasizedWeight: 700,
        },
      ],
    },
  ];
}
