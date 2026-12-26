import { BreakpointObserver } from '@angular/cdk/layout';
import { STEPPER_GLOBAL_OPTIONS, StepperOrientation } from '@angular/cdk/stepper';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { email, form, FormField, required } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import {
  MatStep,
  MatStepLabel,
  MatStepper,
  MatStepperIcon,
  MatStepperNext,
  MatStepperPrevious,
} from '@angular/material/stepper';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Alert02Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { map } from 'rxjs';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { BREAKPOINT_QUERIES } from '../../../../shared/utils/breakpoints.utils';

const EMPTY_ORDER = { name: '', email: '', address: '', speed: 'standard' };

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [
    FormField,
    HugeiconsIconComponent,
    LabeledField,
    MatButton,
    MatError,
    MatFormField,
    MatInput,
    MatRadioButton,
    MatRadioGroup,
    MatStep,
    MatStepLabel,
    MatStepper,
    MatStepperIcon,
    MatStepperNext,
    MatStepperPrevious,
  ],
  providers: [{ provide: STEPPER_GLOBAL_OPTIONS, useValue: { showError: true } }],
  selector: 'app-stepper-page',
  templateUrl: './stepper-page.html',
})
export class StepperPage {
  readonly #breakpoints = inject(BreakpointObserver);

  protected readonly doneIcon = Tick02Icon;
  protected readonly errorIcon = Alert02Icon;

  protected readonly orientation = toSignal(
    this.#breakpoints
      .observe(BREAKPOINT_QUERIES.expanded)
      .pipe(map((state): StepperOrientation => (state.matches ? 'horizontal' : 'vertical'))),
    {
      initialValue: this.#breakpoints.isMatched(BREAKPOINT_QUERIES.expanded)
        ? 'horizontal'
        : 'vertical',
    },
  );

  protected readonly model = signal({ ...EMPTY_ORDER });

  protected readonly fields = form(this.model, (path) => {
    required(path.name, { message: 'Enter a name.' });
    required(path.email, { message: 'Enter an email address.' });
    email(path.email, { message: 'Enter a valid email address.' });
    required(path.address, { message: 'Enter a delivery address.' });
  });

  protected readonly contactValid = computed(
    () => this.fields.name().valid() && this.fields.email().valid(),
  );

  protected readonly contactError = computed(
    () =>
      (this.fields.name().touched() && this.fields.name().invalid()) ||
      (this.fields.email().touched() && this.fields.email().invalid()),
  );

  protected readonly deliveryValid = computed(() => this.fields.address().valid());

  protected readonly deliveryError = computed(
    () => this.fields.address().touched() && this.fields.address().invalid(),
  );

  protected readonly placed = signal(false);

  protected checkContact(): void {
    this.fields.name().markAsTouched();
    this.fields.email().markAsTouched();
  }

  protected checkDelivery(): void {
    this.fields.address().markAsTouched();
  }

  protected restart(stepper: MatStepper): void {
    this.model.set({ ...EMPTY_ORDER });
    this.fields().reset();
    this.placed.set(false);
    stepper.reset();
  }
}
