import { Component } from '@angular/core';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [ColorExample],
  selector: 'app-color-secondary',
  templateUrl: './color-secondary.html',
})
export class ColorSecondary {
  protected readonly people = [
    { initials: 'MT', name: 'Mya Thandar', preview: 'Sent the slides for Monday.' },
    { initials: 'KZ', name: 'Kyaw Zin', preview: 'Can we move the call to 3?' },
  ];

  protected readonly documents = [
    { name: 'Quarterly report', status: 'Draft' },
    { name: 'Hiring plan', status: 'Shared' },
  ];
}
