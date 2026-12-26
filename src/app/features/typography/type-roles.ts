import { TypeRole } from './models/typography.model';

export const TYPE_ROLES: TypeRole[] = [
  {
    name: 'Display',
    description:
      'Short, important text or numerals. The largest text on screen, best on large screens.',
    styles: [
      {
        name: 'Display large',
        className: 'text-display-lg',
        token: '--mat-sys-display-large',
        brand: true,
        emphasis: 'medium',
      },
      {
        name: 'Display medium',
        className: 'text-display-md',
        token: '--mat-sys-display-medium',
        brand: true,
        emphasis: 'medium',
      },
      {
        name: 'Display small',
        className: 'text-display-sm',
        token: '--mat-sys-display-small',
        brand: true,
        emphasis: 'medium',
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
        token: '--mat-sys-headline-large',
        brand: true,
        emphasis: 'medium',
      },
      {
        name: 'Headline medium',
        className: 'text-headline-md',
        token: '--mat-sys-headline-medium',
        brand: true,
        emphasis: 'medium',
      },
      {
        name: 'Headline small',
        className: 'text-headline-sm',
        token: '--mat-sys-headline-small',
        brand: true,
        emphasis: 'medium',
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
        token: '--mat-sys-title-large',
        brand: true,
        emphasis: 'medium',
      },
      {
        name: 'Title medium',
        className: 'text-title-md',
        token: '--mat-sys-title-medium',
        brand: false,
        emphasis: 'bold',
      },
      {
        name: 'Title small',
        className: 'text-title-sm',
        token: '--mat-sys-title-small',
        brand: false,
        emphasis: 'bold',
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
        token: '--mat-sys-body-large',
        brand: false,
        emphasis: 'medium',
      },
      {
        name: 'Body medium',
        className: 'text-body-md',
        token: '--mat-sys-body-medium',
        brand: false,
        emphasis: 'medium',
      },
      {
        name: 'Body small',
        className: 'text-body-sm',
        token: '--mat-sys-body-small',
        brand: false,
        emphasis: 'medium',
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
        token: '--mat-sys-label-large',
        brand: false,
        emphasis: 'bold',
      },
      {
        name: 'Label medium',
        className: 'text-label-md',
        token: '--mat-sys-label-medium',
        brand: false,
        emphasis: 'bold',
      },
      {
        name: 'Label small',
        className: 'text-label-sm',
        token: '--mat-sys-label-small',
        brand: false,
        emphasis: 'bold',
      },
    ],
  },
];
