import { FontFamily, FontWeight, TypeRole } from './models/type-style.model';

export const TYPE_ROLES: TypeRole[] = [
  {
    name: 'Display',
    purpose:
      'The largest text on screen, for short, important text or numerals. Never for long text.',
    styles: [
      {
        name: 'Display large',
        token: '--mat-sys-display-large',
        utility: 'text-display-lg',
        family: 'Brand',
        sample: 'Display large',
        usage: 'Hero numerals and a short statement on a large screen.',
        compact: false,
      },
      {
        name: 'Display medium',
        token: '--mat-sys-display-medium',
        utility: 'text-display-md',
        family: 'Brand',
        sample: 'Display medium',
        usage: 'A key figure or an empty-state statement on a large screen.',
        compact: false,
      },
      {
        name: 'Display small',
        token: '--mat-sys-display-small',
        utility: 'text-display-sm',
        family: 'Brand',
        sample: 'Display small',
        usage: 'The smallest display text, where display large would not fit.',
        compact: false,
      },
    ],
  },
  {
    name: 'Headline',
    purpose: 'Short, high-emphasis text that marks a primary passage or an important region.',
    styles: [
      {
        name: 'Headline large',
        token: '--mat-sys-headline-large',
        utility: 'text-headline-lg',
        family: 'Brand',
        sample: 'Headline large',
        usage: 'A standalone headline on a large screen.',
        compact: true,
      },
      {
        name: 'Headline medium',
        token: '--mat-sys-headline-medium',
        utility: 'text-headline-md',
        family: 'Brand',
        sample: 'Headline medium',
        usage: 'A page title in a large window.',
        compact: true,
      },
      {
        name: 'Headline small',
        token: '--mat-sys-headline-small',
        utility: 'text-headline-sm',
        family: 'Brand',
        sample: 'Headline small',
        usage: 'A page title from 840px, and a dialog headline.',
        compact: true,
      },
    ],
  },
  {
    name: 'Title',
    purpose: 'Medium-emphasis text that stays short and divides secondary passages or regions.',
    styles: [
      {
        name: 'Title large',
        token: '--mat-sys-title-large',
        utility: 'text-title-lg',
        family: 'Brand',
        sample: 'Title large',
        usage: 'A page title in a compact window, and an app bar title.',
        compact: true,
      },
      {
        name: 'Title medium',
        token: '--mat-sys-title-medium',
        utility: 'text-title-md',
        family: 'Plain',
        sample: 'Title medium',
        usage: 'A section heading inside a page, and a card title.',
        compact: true,
      },
      {
        name: 'Title small',
        token: '--mat-sys-title-small',
        utility: 'text-title-sm',
        family: 'Plain',
        sample: 'Title small',
        usage: 'A list group header and a table header.',
        compact: true,
      },
    ],
  },
  {
    name: 'Body',
    purpose: 'Longer passages of text. Body medium is the default text of the interface.',
    styles: [
      {
        name: 'Body large',
        token: '--mat-sys-body-large',
        utility: 'text-body-lg',
        family: 'Plain',
        sample: 'Body large is for text that is read at length, such as an introduction.',
        usage: 'Long-form reading, an introductory paragraph, and the text typed in a field.',
        compact: true,
      },
      {
        name: 'Body medium',
        token: '--mat-sys-body-medium',
        utility: 'text-body-md',
        family: 'Plain',
        sample: 'Body medium is the default text of the interface and of every table row.',
        usage: 'The default. An element needs a style only when it differs from this one.',
        compact: true,
      },
      {
        name: 'Body small',
        token: '--mat-sys-body-small',
        utility: 'text-body-sm',
        family: 'Plain',
        sample: 'Body small is for supporting text, captions, and the hint under a field.',
        usage: 'Supporting text, captions, metadata, and hint and error text under a field.',
        compact: false,
      },
    ],
  },
  {
    name: 'Label',
    purpose: 'Small, utilitarian text inside components, and very small text such as captions.',
    styles: [
      {
        name: 'Label large',
        token: '--mat-sys-label-large',
        utility: 'text-label-lg',
        family: 'Plain',
        sample: 'Label large',
        usage: 'Button, tab, chip, and menu labels.',
        compact: true,
      },
      {
        name: 'Label medium',
        token: '--mat-sys-label-medium',
        utility: 'text-label-md',
        family: 'Plain',
        sample: 'Label medium',
        usage: 'Navigation destinations and small tags.',
        compact: false,
      },
      {
        name: 'Label small',
        token: '--mat-sys-label-small',
        utility: 'text-label-sm',
        family: 'Plain',
        sample: 'Label small',
        usage: 'Badges, sidebar group labels, and the smallest annotations.',
        compact: false,
      },
    ],
  },
];

export const FONT_FAMILIES: FontFamily[] = [
  {
    name: 'Brand',
    utility: 'font-brand',
    token: '--mat-sys-display-large-font',
    usage: 'Display, headline, and title large, where expression matters.',
  },
  {
    name: 'Plain',
    utility: 'font-plain',
    token: '--mat-sys-body-large-font',
    usage: 'Body, label, title medium, and title small, where readability matters.',
  },
  {
    name: 'Mono',
    utility: 'font-mono',
    token: '--osa-sys-typeface-mono',
    usage: 'Code and identifiers. It keeps the size and color of the text around it.',
  },
];

export const FONT_WEIGHTS: FontWeight[] = [
  {
    name: 'Regular',
    utility: 'font-regular',
    token: '--mat-sys-body-large-weight',
    usage: 'Display, headline, title large, and body.',
  },
  {
    name: 'Medium',
    utility: 'font-medium',
    token: '--mat-sys-label-large-weight',
    usage: 'Title medium, title small, and label. The emphasized weight of body text.',
  },
  {
    name: 'Bold',
    utility: 'font-bold',
    token: '--mat-sys-label-large-weight-prominent',
    usage: 'The emphasized weight of titles and labels, and strong text in a passage.',
  },
];
