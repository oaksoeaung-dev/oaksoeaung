import { Component } from '@angular/core';

@Component({
  selector: 'app-typography-code',
  templateUrl: './typography-code.html',
})
export class TypographyCode {
  protected readonly source = [
    "import { Component, computed, signal } from '@angular/core';",
    '',
    '@Component({',
    "  selector: 'app-counter',",
    "  templateUrl: './counter.html',",
    '})',
    'export class Counter {',
    '  protected readonly count = signal(0);',
    '  protected readonly double = computed(() => this.count() * 2);',
    '',
    '  protected increment(): void {',
    '    this.count.update((value) => value + 1);',
    '  }',
    '}',
  ].join('\n');

  protected readonly command = '$ npx ng build';

  protected readonly output = [
    'Initial chunk files | Names  |  Raw size',
    'main-M4J7BRIZ.js    | main   | 530.61 kB',
    '',
    'Application bundle generation complete.',
  ].join('\n');

  protected readonly shortcuts = [
    { keys: ['Ctrl', 'B'], action: 'Toggle the sidebar' },
    { keys: ['↑', '↓'], action: 'Move between menu items' },
    { keys: ['→'], action: 'Open a menu branch' },
    { keys: ['←'], action: 'Close a menu branch' },
  ];
}
