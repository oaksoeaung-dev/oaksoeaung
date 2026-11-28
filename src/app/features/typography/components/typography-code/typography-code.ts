import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-typography-code',
  templateUrl: './typography-code.html',
})
export class TypographyCode {
  protected readonly source = `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.html',
})
export class Counter {
  protected readonly count = signal(0);

  protected increment() {
    this.count.update((value) => value + 1);
  }
}`;

  protected readonly command = '$ npm install @angular/material';

  protected readonly output = `added 3 packages, and audited 412 packages in 4s
found 0 vulnerabilities`;
}
