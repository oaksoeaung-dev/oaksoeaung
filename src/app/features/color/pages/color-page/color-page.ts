import { NgComponentOutlet, ViewportScroller } from '@angular/common';
import {
  afterRenderEffect,
  Component,
  DestroyRef,
  DOCUMENT,
  effect,
  inject,
  Renderer2,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Cancel01Icon } from '@hugeicons/core-free-icons';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ColorPageStore } from '../../store/color-page-store';
import { ColorSection } from '../../models/color.model';
import { ColorEmphasis } from '../../components/color-emphasis/color-emphasis';
import { ColorError } from '../../components/color-error/color-error';
import { ColorErrorContainer } from '../../components/color-error-container/color-error-container';
import { ColorInverse } from '../../components/color-inverse/color-inverse';
import { ColorOutline } from '../../components/color-outline/color-outline';
import { ColorPrimary } from '../../components/color-primary/color-primary';
import { ColorPrimaryContainer } from '../../components/color-primary-container/color-primary-container';
import { ColorSecondary } from '../../components/color-secondary/color-secondary';
import { ColorSecondaryContainer } from '../../components/color-secondary-container/color-secondary-container';
import { ColorSurface } from '../../components/color-surface/color-surface';
import { ColorSurfaceContainer } from '../../components/color-surface-container/color-surface-container';
import { ColorTertiary } from '../../components/color-tertiary/color-tertiary';
import { ColorTertiaryContainer } from '../../components/color-tertiary-container/color-tertiary-container';

@Component({
  imports: [
    HugeiconsIconComponent,
    MatButtonToggle,
    MatButtonToggleGroup,
    NgComponentOutlet,
    RouterLink,
  ],
  selector: 'app-color-page',
  templateUrl: './color-page.html',
})
export class ColorPage {
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);
  private readonly scrollBehavior: ScrollBehavior = this.document.defaultView?.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
    ? 'instant'
    : 'smooth';

  protected readonly scheme = inject(ColorPageStore).scheme;
  protected readonly misuseIcon = Cancel01Icon;

  constructor() {
    effect(() => {
      this.renderer.setStyle(this.document.body, 'color-scheme', this.scheme());
    });

    inject(DestroyRef).onDestroy(() => {
      this.renderer.removeStyle(this.document.body, 'color-scheme');
    });

    afterRenderEffect(() => {
      const fragment = this.fragment();
      if (fragment) {
        this.viewportScroller.scrollToAnchor(fragment, { behavior: this.scrollBehavior });
      }
    });
  }

  protected readonly sections: ColorSection[] = [
    {
      id: 'emphasis',
      title: 'How important is it?',
      rule: 'Pick the color by how much attention the element deserves, not by how it looks. Most of a screen is low emphasis. Very little is high.',
      classes: [],
      sample: '',
      misuses: [],
      component: ColorEmphasis,
    },
    {
      id: 'primary',
      title: 'Primary',
      rule: 'The most prominent components: high-emphasis buttons and active states.',
      classes: ['bg-primary', 'text-on-primary'],
      sample: 'bg-primary text-on-primary',
      misuses: [
        {
          use: 'Cancel, Back, or Skip',
          instead: 'Use a text button. Leaving is never the main goal.',
        },
        {
          use: 'A second main action next to the first',
          instead: 'Use a tonal or outlined button. Keep one filled button per region.',
        },
        {
          use: 'Large backgrounds, headers, or body text',
          instead: 'Use the surface roles. Big areas of primary drown out the real actions.',
        },
      ],
      component: ColorPrimary,
    },
    {
      id: 'primary-container',
      title: 'Primary container',
      rule: 'A standout fill against the surface for key components, such as a floating action button.',
      classes: ['bg-primary-container', 'text-on-primary-container'],
      sample: 'bg-primary-container text-on-primary-container',
      misuses: [
        {
          use: 'Ordinary buttons in a form',
          instead: 'Use a filled button for the main one and lower emphasis for the rest.',
        },
        {
          use: 'Every card in a list',
          instead: 'Highlight only the one card the user should notice first.',
        },
      ],
      component: ColorPrimaryContainer,
    },
    {
      id: 'secondary',
      title: 'Secondary',
      rule: 'Less prominent components that need no immediate attention.',
      classes: ['bg-secondary', 'text-on-secondary'],
      sample: 'bg-secondary text-on-secondary',
      misuses: [
        { use: 'The main action of a screen', instead: 'Use primary.' },
        { use: 'Errors or warnings', instead: 'Use error. Secondary never asks for action.' },
      ],
      component: ColorSecondary,
    },
    {
      id: 'secondary-container',
      title: 'Secondary container',
      rule: 'Recessive components: tonal buttons, filter chips, the selected state of a navigation item.',
      classes: ['bg-secondary-container', 'text-on-secondary-container'],
      sample: 'bg-secondary-container text-on-secondary-container',
      misuses: [
        { use: 'The single most important action', instead: 'Use a filled primary button.' },
        {
          use: 'Unselected navigation items',
          instead: 'Leave them without a fill, in on-surface-variant.',
        },
      ],
      component: ColorSecondaryContainer,
    },
    {
      id: 'tertiary',
      title: 'Tertiary',
      rule: 'Small accents that need special emphasis without urgency, such as a badge.',
      classes: ['bg-tertiary', 'text-on-tertiary'],
      sample: 'bg-tertiary text-on-tertiary',
      misuses: [
        {
          use: 'Something that went wrong',
          instead: 'Use error. Tertiary means "notice this", not "fix this".',
        },
        { use: 'Large areas or whole sections', instead: 'Keep tertiary to small accents.' },
      ],
      component: ColorTertiary,
    },
    {
      id: 'tertiary-container',
      title: 'Tertiary container',
      rule: 'A contrasting container that draws attention to one element, such as an input field.',
      classes: ['bg-tertiary-container', 'text-on-tertiary-container'],
      sample: 'bg-tertiary-container text-on-tertiary-container',
      misuses: [
        {
          use: 'Every field in a form',
          instead: 'If everything is highlighted, nothing is. Use outlined text fields.',
        },
      ],
      component: ColorTertiaryContainer,
    },
    {
      id: 'error',
      title: 'Error',
      rule: 'Error states that must grab attention.',
      classes: ['bg-error', 'text-on-error'],
      sample: 'bg-error text-on-error',
      misuses: [
        { use: 'Tips, hints, or "new" labels', instead: 'Use tertiary.' },
        { use: 'Success messages', instead: 'Use the surface roles or primary.' },
        {
          use: 'Decoration, such as a red heading',
          instead: 'Error loses its meaning when it appears without an error.',
        },
      ],
      component: ColorError,
    },
    {
      id: 'error-container',
      title: 'Error container',
      rule: 'An error fill against the surface, such as a box holding error text.',
      classes: ['bg-error-container', 'text-on-error-container'],
      sample: 'bg-error-container text-on-error-container',
      misuses: [
        {
          use: 'The error of one text field',
          instead: 'Show error text under that field instead of a box.',
        },
      ],
      component: ColorErrorContainer,
    },
    {
      id: 'surface',
      title: 'Surface',
      rule: 'The default background.',
      classes: ['bg-surface', 'text-on-surface', 'text-on-surface-variant'],
      sample: 'border border-outline-variant bg-surface text-on-surface',
      misuses: [
        {
          use: 'Areas that sit on top of the page, such as navigation',
          instead: 'Use a surface container so they read as separate.',
        },
      ],
      component: ColorSurface,
    },
    {
      id: 'surface-container',
      title: 'Surface containers',
      rule: 'Containers such as cards, sheets, dialogs, and navigation areas. surface-container is the default. The other four add hierarchy and nesting.',
      classes: [
        'bg-surface-container-lowest',
        'bg-surface-container-low',
        'bg-surface-container',
        'bg-surface-container-high',
        'bg-surface-container-highest',
      ],
      sample: 'bg-surface-container text-on-surface',
      misuses: [
        {
          use: 'Buttons and other actions',
          instead: 'Containers hold content. Actions use the accent roles.',
        },
        {
          use: 'Two overlapping areas in the same tone',
          instead: 'Give them different containers so they read apart.',
        },
      ],
      component: ColorSurfaceContainer,
    },
    {
      id: 'inverse',
      title: 'Inverse surface',
      rule: 'Elements that must contrast with the surrounding UI, such as a snackbar.',
      classes: ['bg-inverse-surface', 'text-inverse-on-surface', 'text-inverse-primary'],
      sample: 'bg-inverse-surface text-inverse-on-surface',
      misuses: [{ use: 'Dialogs, sheets, or large panels', instead: 'Use a surface container.' }],
      component: ColorInverse,
    },
    {
      id: 'outline',
      title: 'Outline',
      rule: 'outline is for important boundaries, such as a text field. outline-variant is for dividers, decorative lines, and card borders.',
      classes: ['border-outline', 'border-outline-variant'],
      sample: 'border-2 border-outline text-on-surface',
      misuses: [
        { use: 'outline on a card or divider', instead: 'Use outline-variant.' },
        {
          use: 'outline-variant as the only edge of a button or field',
          instead: 'Use outline. It is too faint to show where to click.',
        },
      ],
      component: ColorOutline,
    },
  ];
}
