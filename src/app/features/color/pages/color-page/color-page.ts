import { Component } from '@angular/core';
import { OnThisPage } from '../../../../shared/components/on-this-page/on-this-page';
import { PageSection } from '../../../../shared/models/page-section.model';
import { ColorRoleGroup } from '../../components/color-role-group/color-role-group';
import { ColorScheme } from '../../components/color-scheme/color-scheme';
import { ColorGroup } from '../../models/color.model';

@Component({
  imports: [ColorRoleGroup, ColorScheme, OnThisPage],
  selector: 'app-color-page',
  templateUrl: './color-page.html',
})
export class ColorPage {
  protected readonly groups: ColorGroup[] = [
    {
      id: 'primary-roles',
      name: 'Primary',
      summary:
        'The main color of the product. Primary roles mark the most important components and actions on a screen.',
      roles: [
        {
          id: 'primary',
          name: 'Primary',
          tileClass: 'bg-primary text-on-primary',
          where:
            'Filled buttons, the active state of switches and sliders, selected radio buttons and checkboxes, progress indicators, and high-emphasis text and icons on a surface.',
          when: 'For the most prominent component or action on a screen. Use it sparingly so it keeps its emphasis.',
        },
        {
          id: 'on-primary',
          name: 'On Primary',
          tileClass: 'bg-on-primary text-primary',
          where:
            'The label and icon of a filled button, and any text or icon placed on a primary fill.',
          when: 'Only for text and icons on a primary fill. It is not a fill on its own.',
        },
        {
          id: 'primary-container',
          name: 'Primary Container',
          tileClass: 'bg-primary-container text-on-primary-container',
          where:
            'Floating action buttons, selected chips, and other key components that need a standout fill.',
          when: 'When a key component needs a fill that stands out from the surface but is softer than primary.',
        },
        {
          id: 'on-primary-container',
          name: 'On Primary Container',
          tileClass: 'bg-on-primary-container text-primary-container',
          where: 'The icon of a floating action button and text inside a primary container.',
          when: 'Only for text and icons on a primary container fill.',
        },
      ],
    },
    {
      id: 'secondary-roles',
      name: 'Secondary',
      summary:
        'A quieter accent. Secondary roles serve components that matter but should not compete with primary.',
      roles: [
        {
          id: 'secondary',
          name: 'Secondary',
          tileClass: 'bg-secondary text-on-secondary',
          where: 'Less prominent filled components, and accent text and icons on a surface.',
          when: 'For a component that needs color but no immediate attention.',
        },
        {
          id: 'on-secondary',
          name: 'On Secondary',
          tileClass: 'bg-on-secondary text-secondary',
          where: 'Text and icons on a secondary fill.',
          when: 'Only for text and icons on a secondary fill.',
        },
        {
          id: 'secondary-container',
          name: 'Secondary Container',
          tileClass: 'bg-secondary-container text-on-secondary-container',
          where:
            'Tonal buttons, filter chips, and the active indicator of navigation items in a navigation bar, rail, or drawer.',
          when: 'For recessive components and selected navigation items that need a soft fill.',
        },
        {
          id: 'on-secondary-container',
          name: 'On Secondary Container',
          tileClass: 'bg-on-secondary-container text-secondary-container',
          where:
            'The label and icon of a tonal button, a selected chip, or an active navigation item.',
          when: 'Only for text and icons on a secondary container fill.',
        },
      ],
    },
    {
      id: 'tertiary-roles',
      name: 'Tertiary',
      summary:
        'A contrasting accent that balances primary and secondary, or draws attention to one element.',
      roles: [
        {
          id: 'tertiary',
          name: 'Tertiary',
          tileClass: 'bg-tertiary text-on-tertiary',
          where:
            'Small accents such as badges, highlights in illustrations, and contrasting text and icons.',
          when: 'For an accent that needs special emphasis without the urgency of error.',
        },
        {
          id: 'on-tertiary',
          name: 'On Tertiary',
          tileClass: 'bg-on-tertiary text-tertiary',
          where: 'Text and icons on a tertiary fill, such as the count in a badge.',
          when: 'Only for text and icons on a tertiary fill.',
        },
        {
          id: 'tertiary-container',
          name: 'Tertiary Container',
          tileClass: 'bg-tertiary-container text-on-tertiary-container',
          where:
            'A contrasting container for one element, such as an input field or a highlighted card.',
          when: 'When one element should stand apart from the primary and secondary colors around it.',
        },
        {
          id: 'on-tertiary-container',
          name: 'On Tertiary Container',
          tileClass: 'bg-on-tertiary-container text-tertiary-container',
          where: 'Text and icons inside a tertiary container.',
          when: 'Only for text and icons on a tertiary container fill.',
        },
      ],
    },
    {
      id: 'error-roles',
      name: 'Error',
      summary:
        'Roles that signal a problem. They stay the same color whatever the product colors are.',
      roles: [
        {
          id: 'error',
          name: 'Error',
          tileClass: 'bg-error text-on-error',
          where:
            'Error text under a field, the outline and icon of a field in an error state, and error badges.',
          when: 'Only to show that something is wrong and needs attention.',
        },
        {
          id: 'on-error',
          name: 'On Error',
          tileClass: 'bg-on-error text-error',
          where: 'Text and icons on an error fill.',
          when: 'Only for text and icons on an error fill.',
        },
        {
          id: 'error-container',
          name: 'Error Container',
          tileClass: 'bg-error-container text-on-error-container',
          where: 'Error banners and boxes that hold an error message.',
          when: 'When an error needs a fill that stands out from the surface without the full strength of error.',
        },
        {
          id: 'on-error-container',
          name: 'On Error Container',
          tileClass: 'bg-on-error-container text-error-container',
          where: 'The text and icon inside an error banner or box.',
          when: 'Only for text and icons on an error container fill.',
        },
      ],
    },
    {
      id: 'fixed-roles',
      name: 'Fixed accents',
      summary:
        'Add-on roles that keep the same tone in the light and dark themes. DESIGN.md keeps them out of app code unless they are asked for.',
      roles: [
        {
          id: 'primary-fixed',
          name: 'Primary Fixed',
          tileClass: 'bg-primary-fixed text-on-primary-fixed',
          where:
            'Fills that must look the same in both themes, such as a brand banner or a fixed illustration area.',
          when: 'When a component must keep one color across the light and dark themes.',
        },
        {
          id: 'primary-fixed-dim',
          name: 'Primary Fixed Dim',
          tileClass: 'bg-primary-fixed-dim text-on-primary-fixed',
          where: 'A deeper fill next to primary fixed, such as a pressed state or a second band.',
          when: 'When a fixed component needs a stronger version of primary fixed.',
        },
        {
          id: 'on-primary-fixed',
          name: 'On Primary Fixed',
          tileClass: 'bg-on-primary-fixed text-primary-fixed',
          where: 'Text and icons on primary fixed and primary fixed dim.',
          when: 'For high-emphasis text and icons on a primary fixed fill.',
        },
        {
          id: 'on-primary-fixed-variant',
          name: 'On Primary Fixed Variant',
          tileClass: 'bg-on-primary-fixed-variant text-primary-fixed',
          where: 'Supporting text and icons on primary fixed and primary fixed dim.',
          when: 'For lower-emphasis text and icons on a primary fixed fill.',
        },
        {
          id: 'secondary-fixed',
          name: 'Secondary Fixed',
          tileClass: 'bg-secondary-fixed text-on-secondary-fixed',
          where: 'Quiet fills that must look the same in both themes.',
          when: 'When a less prominent component must keep one color across themes.',
        },
        {
          id: 'secondary-fixed-dim',
          name: 'Secondary Fixed Dim',
          tileClass: 'bg-secondary-fixed-dim text-on-secondary-fixed',
          where: 'A deeper fill next to secondary fixed.',
          when: 'When a fixed component needs a stronger version of secondary fixed.',
        },
        {
          id: 'on-secondary-fixed',
          name: 'On Secondary Fixed',
          tileClass: 'bg-on-secondary-fixed text-secondary-fixed',
          where: 'Text and icons on secondary fixed and secondary fixed dim.',
          when: 'For high-emphasis text and icons on a secondary fixed fill.',
        },
        {
          id: 'on-secondary-fixed-variant',
          name: 'On Secondary Fixed Variant',
          tileClass: 'bg-on-secondary-fixed-variant text-secondary-fixed',
          where: 'Supporting text and icons on secondary fixed and secondary fixed dim.',
          when: 'For lower-emphasis text and icons on a secondary fixed fill.',
        },
        {
          id: 'tertiary-fixed',
          name: 'Tertiary Fixed',
          tileClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
          where: 'Contrasting accent fills that must look the same in both themes.',
          when: 'When a contrasting accent must keep one color across themes.',
        },
        {
          id: 'tertiary-fixed-dim',
          name: 'Tertiary Fixed Dim',
          tileClass: 'bg-tertiary-fixed-dim text-on-tertiary-fixed',
          where: 'A deeper fill next to tertiary fixed.',
          when: 'When a fixed component needs a stronger version of tertiary fixed.',
        },
        {
          id: 'on-tertiary-fixed',
          name: 'On Tertiary Fixed',
          tileClass: 'bg-on-tertiary-fixed text-tertiary-fixed',
          where: 'Text and icons on tertiary fixed and tertiary fixed dim.',
          when: 'For high-emphasis text and icons on a tertiary fixed fill.',
        },
        {
          id: 'on-tertiary-fixed-variant',
          name: 'On Tertiary Fixed Variant',
          tileClass: 'bg-on-tertiary-fixed-variant text-tertiary-fixed',
          where: 'Supporting text and icons on tertiary fixed and tertiary fixed dim.',
          when: 'For lower-emphasis text and icons on a tertiary fixed fill.',
        },
      ],
    },
    {
      id: 'surface-roles',
      name: 'Surface',
      summary:
        'Neutral backgrounds. Surface is the page, and the five containers add hierarchy from lowest to highest emphasis.',
      roles: [
        {
          id: 'surface-dim',
          name: 'Surface Dim',
          tileClass: 'bg-surface-dim text-on-surface',
          where: 'Large background areas that should read as the dimmest surface, in both themes.',
          when: 'An add-on role. Use it when a background must stay dim in the light theme too.',
        },
        {
          id: 'surface',
          name: 'Surface',
          tileClass: 'bg-surface text-on-surface',
          where: 'The default background of the page and of most screens.',
          when: 'For the body area of a screen. This app sets it on the page.',
        },
        {
          id: 'surface-bright',
          name: 'Surface Bright',
          tileClass: 'bg-surface-bright text-on-surface',
          where:
            'Large background areas that should read as the brightest surface, in both themes.',
          when: 'An add-on role. Use it when a background must stay bright in the dark theme too.',
        },
        {
          id: 'surface-container-lowest',
          name: 'Surface Container Lowest',
          tileClass: 'bg-surface-container-lowest text-on-surface',
          where:
            'The lowest-emphasis container, such as a content area set into a busier background.',
          when: 'When a container should sit below the surface in emphasis.',
        },
        {
          id: 'surface-container-low',
          name: 'Surface Container Low',
          tileClass: 'bg-surface-container-low text-on-surface',
          where:
            'Elevated cards, modal bottom sheets, the navigation drawer, and this app’s top bar.',
          when: 'For a container one step above the surface.',
        },
        {
          id: 'surface-container',
          name: 'Surface Container',
          tileClass: 'bg-surface-container text-on-surface',
          where: 'Navigation bars and rails, menus, and this app’s sidebar.',
          when: 'The default container color. Start here, then step up or down for nesting.',
        },
        {
          id: 'surface-container-high',
          name: 'Surface Container High',
          tileClass: 'bg-surface-container-high text-on-surface',
          where: 'Dialogs, search bars, and date and time pickers.',
          when: 'For a container that should stand above other containers, such as one that floats over them.',
        },
        {
          id: 'surface-container-highest',
          name: 'Surface Container Highest',
          tileClass: 'bg-surface-container-highest text-on-surface',
          where: 'Filled cards, filled text fields, and switch tracks.',
          when: 'For the highest-emphasis container, or one nested inside another container.',
        },
      ],
    },
    {
      id: 'content-roles',
      name: 'Content and outlines',
      summary: 'Text, icons, and lines that sit on any surface or surface container.',
      roles: [
        {
          id: 'on-surface',
          name: 'On Surface',
          tileClass: 'bg-on-surface text-surface',
          where: 'Body text, titles, and icons on every surface and surface container.',
          when: 'The default color for text and icons on a surface.',
        },
        {
          id: 'on-surface-variant',
          name: 'On Surface Variant',
          tileClass: 'bg-on-surface-variant text-surface',
          where: 'Supporting text, captions, inactive icons, and the labels of navigation items.',
          when: 'For lower-emphasis text and icons on a surface.',
        },
        {
          id: 'outline',
          name: 'Outline',
          tileClass: 'bg-outline text-scrim',
          where:
            'The border of outlined text fields, outlined buttons, and other interactive boundaries.',
          when: 'For an important boundary that must meet 3:1 contrast, so people can find the component.',
        },
        {
          id: 'outline-variant',
          name: 'Outline Variant',
          tileClass: 'bg-outline-variant text-on-surface',
          where: 'Dividers, the borders of outlined cards, and decorative lines.',
          when: 'For a decorative line, or a boundary of a component whose content already meets contrast.',
        },
      ],
    },
    {
      id: 'inverse-roles',
      name: 'Inverse',
      summary: 'Roles that flip the scheme so an element contrasts with everything around it.',
      roles: [
        {
          id: 'inverse-surface',
          name: 'Inverse Surface',
          tileClass: 'bg-inverse-surface text-inverse-on-surface',
          where: 'Snackbars and plain tooltips.',
          when: 'For a temporary element that must stand out from the surrounding UI.',
        },
        {
          id: 'inverse-on-surface',
          name: 'Inverse On Surface',
          tileClass: 'bg-inverse-on-surface text-inverse-surface',
          where: 'The message text of a snackbar or tooltip.',
          when: 'Only for text and icons on an inverse surface.',
        },
        {
          id: 'inverse-primary',
          name: 'Inverse Primary',
          tileClass: 'bg-inverse-primary text-inverse-surface',
          where: 'The action button of a snackbar.',
          when: 'For actionable text or icons on an inverse surface.',
        },
      ],
    },
    {
      id: 'utility-roles',
      name: 'Scrim and shadow',
      summary: 'Utility roles that stay black in both themes and are used with opacity.',
      roles: [
        {
          id: 'scrim',
          name: 'Scrim',
          tileClass: 'bg-scrim text-primary-fixed',
          where:
            'The dimmed layer behind modal dialogs, modal sheets, and the modal navigation drawer.',
          when: 'Behind a modal element, at 32% opacity (bg-scrim/32), to focus attention on it.',
        },
        {
          id: 'shadow',
          name: 'Shadow',
          tileClass: 'bg-shadow text-primary-fixed',
          where:
            'The shadows of elevated components, applied through the shadow-1 to shadow-5 levels.',
          when: 'Through the elevation classes, never as a fill.',
        },
      ],
    },
  ];

  protected readonly sections: PageSection[] = [
    { id: 'palette', label: 'Palette' },
    ...this.groups.map((group) => ({ id: group.id, label: group.name })),
  ];
}
