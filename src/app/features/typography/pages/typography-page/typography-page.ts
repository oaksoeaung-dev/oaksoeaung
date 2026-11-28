import { NgComponentOutlet, ViewportScroller } from '@angular/common';
import { afterRenderEffect, Component, DOCUMENT, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TypographySection } from '../../models/typography.model';
import { TypographyBlocks } from '../../components/typography-blocks/typography-blocks';
import { TypographyCode } from '../../components/typography-code/typography-code';
import { TypographyHeadings } from '../../components/typography-headings/typography-headings';
import { TypographyInline } from '../../components/typography-inline/typography-inline';
import { TypographyLists } from '../../components/typography-lists/typography-lists';
import { TypographyParagraphs } from '../../components/typography-paragraphs/typography-paragraphs';
import { TypographyQuotes } from '../../components/typography-quotes/typography-quotes';
import { TypographyScale } from '../../components/typography-scale/typography-scale';
import { TypographyTable } from '../../components/typography-table/typography-table';
import { TypographyUtilities } from '../../components/typography-utilities/typography-utilities';

@Component({
  imports: [NgComponentOutlet, RouterLink],
  selector: 'app-typography-page',
  templateUrl: './typography-page.html',
})
export class TypographyPage {
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);
  private readonly scrollBehavior: ScrollBehavior = inject(DOCUMENT).defaultView?.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
    ? 'instant'
    : 'smooth';

  constructor() {
    afterRenderEffect(() => {
      const fragment = this.fragment();
      if (fragment) {
        this.viewportScroller.scrollToAnchor(fragment, { behavior: this.scrollBehavior });
      }
    });
  }

  protected readonly sections: TypographySection[] = [
    {
      id: 'scale',
      title: 'Type scale',
      summary:
        'Fifteen roles in five groups. Each class sets size, line height, tracking, and weight.',
      component: TypographyScale,
    },
    {
      id: 'headings',
      title: 'Headings',
      summary: 'The element sets document structure. The role class sets how it looks.',
      component: TypographyHeadings,
    },
    {
      id: 'paragraphs',
      title: 'Paragraphs',
      summary: 'Lead, body, supporting, and caption text for longer passages.',
      component: TypographyParagraphs,
    },
    {
      id: 'inline',
      title: 'Inline text',
      summary: 'Every inline element that carries meaning inside a sentence.',
      component: TypographyInline,
    },
    {
      id: 'lists',
      title: 'Lists',
      summary: 'Unordered, ordered, nested, counted, and description lists.',
      component: TypographyLists,
    },
    {
      id: 'quotes',
      title: 'Quotes',
      summary: 'Block quotes with attribution and pull quotes that break up long reads.',
      component: TypographyQuotes,
    },
    {
      id: 'code',
      title: 'Code',
      summary: 'Inline code, source files, and terminal sessions.',
      component: TypographyCode,
    },
    {
      id: 'tables',
      title: 'Tables',
      summary: 'Captioned data with row headers, totals, and tabular figures.',
      component: TypographyTable,
    },
    {
      id: 'blocks',
      title: 'Other blocks',
      summary: 'Disclosures, footnotes, dividers, and contact details.',
      component: TypographyBlocks,
    },
    {
      id: 'utilities',
      title: 'Text utilities',
      summary: 'Overflow, wrapping, numerals, case, alignment, and decoration.',
      component: TypographyUtilities,
    },
  ];
}
