import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { Component, signal } from '@angular/core';
import { email, form, FormField, maxLength, required } from '@angular/forms/signals';
import { MatIconButton } from '@angular/material/button';
import {
  MatError,
  MatFormField,
  MatHint,
  MatPrefix,
  MatSuffix,
} from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  Cancel01Icon,
  Search01Icon,
  ViewIcon,
  ViewOffSlashIcon,
} from '@hugeicons/core-free-icons';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';

const NICKNAME_MAX_LENGTH = 20;

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [
    CdkTextareaAutosize,
    FormField,
    HugeiconsIconComponent,
    LabeledField,
    MatError,
    MatFormField,
    MatHint,
    MatIconButton,
    MatInput,
    MatPrefix,
    MatSuffix,
  ],
  selector: 'app-input-page',
  templateUrl: './input-page.html',
})
export class InputPage {
  protected readonly clearIcon = Cancel01Icon;
  protected readonly searchIcon = Search01Icon;
  protected readonly showIcon = ViewIcon;
  protected readonly hideIcon = ViewOffSlashIcon;

  protected readonly nicknameMaxLength = NICKNAME_MAX_LENGTH;
  protected readonly passwordVisible = signal(false);

  protected readonly model = signal({
    email: '',
    nickname: '',
    search: 'Angular Material',
    password: '',
  });

  protected readonly fields = form(this.model, (path) => {
    required(path.email, { message: 'Enter an email address.' });
    email(path.email, { message: 'Enter a valid email address.' });
    maxLength(path.nickname, NICKNAME_MAX_LENGTH);
  });

  protected clearSearch(): void {
    this.fields.search().value.set('');
  }

  protected togglePassword(): void {
    this.passwordVisible.update((visible) => !visible);
  }
}
