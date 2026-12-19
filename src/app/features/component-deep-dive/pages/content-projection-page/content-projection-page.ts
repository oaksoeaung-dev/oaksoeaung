import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  ArrowDown01Icon,
  CircleArrowDown01Icon,
  HelpCircleIcon,
  Idea01Icon,
  PlusSignIcon,
  Settings01Icon,
} from '@hugeicons/core-free-icons';
import { Accordion } from '../../components/accordion/accordion';
import { AccordionToggler } from '../../components/accordion/directives/accordion-toggler';

@Component({
  imports: [Accordion, HugeiconsIconComponent, AccordionToggler, MatButtonModule],
  selector: 'app-content-projection-page',
  templateUrl: './content-projection-page.html',
})
export class ContentProjectionPage {
  protected readonly whatIcon = HelpCircleIcon;

  protected readonly howIcon = Settings01Icon;

  protected readonly whenIcon = Idea01Icon;

  protected readonly chevronIcon = ArrowDown01Icon;

  protected readonly plusIcon = PlusSignIcon;

  protected readonly circleArrowIcon = CircleArrowDown01Icon;
}
