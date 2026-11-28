import { Component } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [ColorExample, MatCard, MatCardContent, MatCardHeader, MatCardTitle],
  selector: 'app-color-surface',
  templateUrl: './color-surface.html',
})
export class ColorSurface {}
