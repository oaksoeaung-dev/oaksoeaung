import { Component } from '@angular/core';
import { TypeRoleGroup } from '../../models/typography.model';

@Component({
  imports: [],
  selector: 'app-typography-scale',
  templateUrl: './typography-scale.html',
})
export class TypographyScale {
  protected readonly groups: TypeRoleGroup[] = [
    {
      name: 'Display',
      usage: 'Short, important text or numerals. The largest text on screen.',
      roles: [
        {
          token: 'display-lg',
          metrics: '57/64',
          classes: 'font-brand text-display-lg',
          sample: 'Typography',
        },
        {
          token: 'display-md',
          metrics: '45/52',
          classes: 'font-brand text-display-md',
          sample: 'Typography',
        },
        {
          token: 'display-sm',
          metrics: '36/44',
          classes: 'font-brand text-display-sm',
          sample: 'Typography',
        },
      ],
    },
    {
      name: 'Headline',
      usage: 'High-emphasis text that marks a primary passage or region.',
      roles: [
        {
          token: 'headline-lg',
          metrics: '32/40',
          classes: 'font-brand text-headline-lg',
          sample: 'Readable by design',
        },
        {
          token: 'headline-md',
          metrics: '28/36',
          classes: 'font-brand text-headline-md',
          sample: 'Readable by design',
        },
        {
          token: 'headline-sm',
          metrics: '24/32',
          classes: 'font-brand text-headline-sm',
          sample: 'Readable by design',
        },
      ],
    },
    {
      name: 'Title',
      usage: 'Medium-emphasis text that divides secondary passages or regions.',
      roles: [
        {
          token: 'title-lg',
          metrics: '22/28',
          classes: 'font-brand text-title-lg',
          sample: 'Section title',
        },
        {
          token: 'title-md',
          metrics: '16/24',
          classes: 'text-title-md',
          sample: 'Section title',
        },
        {
          token: 'title-sm',
          metrics: '14/20',
          classes: 'text-title-sm',
          sample: 'Section title',
        },
      ],
    },
    {
      name: 'Body',
      usage: 'Longer passages of text. Body medium is the page default.',
      roles: [
        {
          token: 'body-lg',
          metrics: '16/24',
          classes: 'text-body-lg',
          sample: 'Good type disappears, leaving only the words and their meaning.',
        },
        {
          token: 'body-md',
          metrics: '14/20',
          classes: 'text-body-md',
          sample: 'Good type disappears, leaving only the words and their meaning.',
        },
        {
          token: 'body-sm',
          metrics: '12/16',
          classes: 'text-body-sm',
          sample: 'Good type disappears, leaving only the words and their meaning.',
        },
      ],
    },
    {
      name: 'Label',
      usage: 'Text inside components, and captions. Prominent labels mark a selected state.',
      roles: [
        {
          token: 'label-lg',
          metrics: '14/20',
          classes: 'text-label-lg',
          sample: 'Save changes',
        },
        {
          token: 'label-lg prominent',
          metrics: '14/20',
          classes: 'text-label-lg font-label-lg-prominent',
          sample: 'Save changes',
        },
        {
          token: 'label-md',
          metrics: '12/16',
          classes: 'text-label-md',
          sample: 'Save changes',
        },
        {
          token: 'label-md prominent',
          metrics: '12/16',
          classes: 'text-label-md font-label-md-prominent',
          sample: 'Save changes',
        },
        {
          token: 'label-sm',
          metrics: '11/16',
          classes: 'text-label-sm',
          sample: 'Save changes',
        },
      ],
    },
  ];
}
