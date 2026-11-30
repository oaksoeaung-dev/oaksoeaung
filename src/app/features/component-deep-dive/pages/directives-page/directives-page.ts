import { Component } from '@angular/core';
import { Blank } from '../../components/blank/blank';
import { Decorate } from '../../directives/decorate';
import { Highlight } from '../../directives/highlight';
import { Underline } from '../../directives/underline';

@Component({
  imports: [Blank, Decorate, Highlight, Underline],
  selector: 'app-directives-page',
  templateUrl: './directives-page.html',
})
export class DirectivesPage {
  protected onDeactivation(elapsed: number): void {
    console.log(`Highlight deactivated after ${elapsed / 1000} seconds.`);
  }
}
