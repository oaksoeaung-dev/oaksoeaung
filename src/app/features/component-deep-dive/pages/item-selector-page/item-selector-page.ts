import { Component, signal } from '@angular/core';
import { MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { COLORS } from '../../data/colors';
import { FONTS } from '../../data/fonts';
import { SIZES } from '../../data/sizes';
import { ItemOption } from '../../models/item-option.model';

@Component({
  imports: [MatFormField, MatInput],
  selector: 'app-item-selector-page',
  templateUrl: './item-selector-page.html',
  styleUrl: './item-selector-page.scss',
})
export class ItemSelectorPage {
  readonly colors = signal(COLORS);
  readonly fonts = signal(FONTS);
  readonly sizes = signal(SIZES);

  readonly selectedColor = signal(this.colors()[0]);
  readonly selectedFont = signal(this.fonts()[0]);
  readonly selectedSize = signal(this.sizes()[0]);

  onColorChange(color: ItemOption): void {
    this.selectedColor.set(color);
  }

  onFontChange(font: ItemOption): void {
    this.selectedFont.set(font);
  }

  onSizeChange(size: ItemOption): void {
    this.selectedSize.set(size);
  }
}
