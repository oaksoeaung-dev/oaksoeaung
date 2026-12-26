import { Component, computed, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { RadioOption } from '../../models/radio-option.model';

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [FormField, MatRadioButton, MatRadioGroup],
  selector: 'app-radio-page',
  templateUrl: './radio-page.html',
})
export class RadioPage {
  protected readonly speeds: RadioOption[] = [
    { value: 'standard', label: 'Standard' },
    { value: 'express', label: 'Express' },
    { value: 'overnight', label: 'Overnight' },
  ];

  protected readonly plans: RadioOption[] = [
    { value: 'starter', label: 'Starter', description: 'One warehouse and up to three people.' },
    { value: 'team', label: 'Team', description: 'Five warehouses and up to 25 people.' },
    {
      value: 'enterprise',
      label: 'Enterprise',
      description: 'Any number of warehouses, with single sign-on.',
    },
  ];

  protected readonly schedules: RadioOption[] = [
    { value: 'none', label: 'None' },
    { value: 'daily', label: 'Every day' },
    { value: 'weekly', label: 'Every week' },
  ];

  protected readonly channels: RadioOption[] = [
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone' },
    { value: 'post', label: 'Post' },
  ];

  protected readonly carriers: RadioOption[] = [
    { value: 'road', label: 'Road' },
    { value: 'rail', label: 'Rail' },
    { value: 'air', label: 'Air, not available for this order', disabled: true },
  ];

  protected readonly model = signal({
    speed: 'standard',
    plan: 'team',
    schedule: 'none',
    units: 'metric',
    contact: '',
    carrier: 'road',
  });

  protected readonly fields = form(this.model, (path) => {
    required(path.contact, { message: 'Choose how we should contact you.' });
  });

  protected readonly contactError = computed(() => {
    const contact = this.fields.contact();
    return contact.touched() ? contact.errors()[0]?.message : undefined;
  });
}
