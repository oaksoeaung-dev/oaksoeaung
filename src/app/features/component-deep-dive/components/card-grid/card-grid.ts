import { NgTemplateOutlet } from '@angular/common';
import { Component, input, TemplateRef } from '@angular/core';
import { CardContext } from '../../models/card.model';

@Component({
  imports: [NgTemplateOutlet],
  selector: 'app-card-grid',
  templateUrl: './card-grid.html',
})
export class CardGrid {
  public readonly template = input.required<TemplateRef<CardContext>>();

  protected readonly cards: CardContext[] = [
    { $implicit: 'Write once, render anywhere', image: 'photo-1530053969600-caed2596d242' },
    { $implicit: 'One template, many cards', image: 'photo-1500417148159-68083bd7333a' },
    { $implicit: 'Pass data with context', image: 'photo-1472552944129-b035e9ea3744' },
  ];
}
