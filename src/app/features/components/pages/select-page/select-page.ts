import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { MatOptgroup, MatOption } from '@angular/material/core';
import { MatError, MatFormField, MatHint } from '@angular/material/form-field';
import { MatSelect } from '@angular/material/select';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectOptionGroup {
  label: string;
  options: SelectOption[];
}

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [
    FormField,
    LabeledField,
    MatError,
    MatFormField,
    MatHint,
    MatOptgroup,
    MatOption,
    MatSelect,
  ],
  selector: 'app-select-page',
  templateUrl: './select-page.html',
})
export class SelectPage {
  protected readonly sizes: SelectOption[] = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
  ];

  protected readonly plans: SelectOption[] = [
    { value: 'free', label: 'Free' },
    { value: 'team', label: 'Team' },
    { value: 'business', label: 'Business' },
    { value: 'enterprise', label: 'Enterprise', disabled: true },
  ];

  protected readonly regions: SelectOptionGroup[] = [
    {
      label: 'Asia Pacific',
      options: [
        { value: 'ap-southeast', label: 'Southeast Asia' },
        { value: 'ap-northeast', label: 'Northeast Asia' },
      ],
    },
    {
      label: 'Europe',
      options: [
        { value: 'eu-west', label: 'Western Europe' },
        { value: 'eu-central', label: 'Central Europe' },
      ],
    },
  ];

  protected readonly days: SelectOption[] = [
    { value: 'mon', label: 'Monday' },
    { value: 'tue', label: 'Tuesday' },
    { value: 'wed', label: 'Wednesday' },
    { value: 'thu', label: 'Thursday' },
    { value: 'fri', label: 'Friday' },
  ];

  protected readonly model = signal({
    size: 'medium',
    plan: '',
    days: ['mon', 'wed'],
  });

  protected readonly fields = form(this.model, (path) => {
    required(path.plan, { message: 'Select a plan.' });
  });
}
