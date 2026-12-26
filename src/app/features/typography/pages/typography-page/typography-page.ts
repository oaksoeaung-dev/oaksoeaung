import { Component } from '@angular/core';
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
import { TYPE_ROLES } from '../../type-roles';

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [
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
})
export class TypographyPage {
  protected readonly roles = TYPE_ROLES;
}
