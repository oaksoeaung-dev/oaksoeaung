import { Component } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatTooltip } from '@angular/material/tooltip';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  ArrowDownDoubleIcon,
  HelpCircleIcon,
  Idea01Icon,
  PlusSignIcon,
  Settings01Icon,
} from '@hugeicons/core-free-icons';
import { Accordion } from '../../components/accordion/accordion';
import { AccordionToggler } from '../../components/accordion-toggler/accordion-toggler';

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [Accordion, AccordionToggler, HugeiconsIconComponent, MatIconButton, MatTooltip],
  selector: 'app-content-projection-page',
  templateUrl: './content-projection-page.html',
})
export class ContentProjectionPage {
  protected readonly whatIcon = HelpCircleIcon;

  protected readonly howIcon = Settings01Icon;

  protected readonly whenIcon = Idea01Icon;

  protected readonly doubleChevronIcon = ArrowDownDoubleIcon;

  protected readonly plusIcon = PlusSignIcon;

  protected readonly usageExample = `<app-accordion #accordion>
  <span accordion-header>Title</span>
  <div appAccordionToggler>
    <button (click)="accordion.toggle()">Toggle</button>
  </div>
  <p>Any markup goes here.</p>
</app-accordion>`;
}
