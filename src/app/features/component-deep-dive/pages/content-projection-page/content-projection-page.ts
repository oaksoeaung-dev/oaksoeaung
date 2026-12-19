import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  ArrowDownDoubleIcon,
  HelpCircleIcon,
  Idea01Icon,
  PlusSignIcon,
  Settings01Icon,
} from '@hugeicons/core-free-icons';
import { Accordion } from '../../components/accordion/accordion';
import { AccordionToggler } from '../../components/accordion/accordion-toggler/accordion-toggler';

@Component({
  imports: [Accordion, HugeiconsIconComponent, AccordionToggler, MatButtonModule],
  selector: 'app-content-projection-page',
  templateUrl: './content-projection-page.html',
})
export class ContentProjectionPage {
  protected readonly whatIcon = HelpCircleIcon;

  protected readonly howIcon = Settings01Icon;

  protected readonly whenIcon = Idea01Icon;

  protected readonly doubleChevronIcon = ArrowDownDoubleIcon;

  protected readonly plusIcon = PlusSignIcon;

  protected readonly usageExample = [
    '<app-accordion #accordion>',
    '  <span accordion-header>Title</span>',
    '  <div accordion-toggler>',
    '    <button (click)="accordion.toggle()">Toggle</button>',
    '  </div>',
    '  <p>Any markup goes here.</p>',
    '</app-accordion>',
  ].join('\n');
}
