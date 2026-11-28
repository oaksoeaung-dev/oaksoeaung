import { Component, signal } from '@angular/core';
import { email, form, FormField } from '@angular/forms/signals';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { AlertCircleIcon } from '@hugeicons/core-free-icons';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [
    ColorExample,
    FormField,
    HugeiconsIconComponent,
    MatError,
    MatFormField,
    MatInput,
    MatLabel,
  ],
  selector: 'app-color-error',
  templateUrl: './color-error.html',
})
export class ColorError {
  protected readonly alertIcon = AlertCircleIcon;

  protected readonly signUpForm = form(signal({ email: 'mya.example.com' }), (path) => {
    email(path.email, { message: 'Enter a valid email address.' });
  });

  constructor() {
    this.signUpForm.email().markAsTouched();
  }
}
