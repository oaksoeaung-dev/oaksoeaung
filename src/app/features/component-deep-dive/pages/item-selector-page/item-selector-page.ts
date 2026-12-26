import { Component, signal } from '@angular/core';
import { MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { ItemSelector } from '../../components/item-selector/item-selector';
import { COLORS } from '../../data/colors';
import { FONTS } from '../../data/fonts';
import { SIZES } from '../../data/sizes';
import { ItemTemplate } from '../../directives/item-template';

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [ItemSelector, ItemTemplate, LabeledField, MatFormField, MatInput],
  selector: 'app-item-selector-page',
  styleUrl: './item-selector-page.scss',
  templateUrl: './item-selector-page.html',
})
export class ItemSelectorPage {
  protected readonly colors = signal(COLORS);
  protected readonly fonts = signal(FONTS);
  protected readonly sizes = signal(SIZES);

  protected readonly selectedColor = signal(this.colors()[0].value);
  protected readonly selectedFont = signal(this.fonts()[0].value);
  protected readonly selectedSize = signal(this.sizes()[0].value);
}
