import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { RouterLink } from '@angular/router';
import { SubmissionFormContentType } from '../../models/submission-form.model';
import { CONTENT_TYPE_CHOICES } from '../../utils/submission-form-editor.utils';

@Component({
  imports: [MatButton, MatRadioButton, MatRadioGroup, RouterLink],
  selector: 'app-content-type-picker',
  templateUrl: './content-type-picker.html',
})
export class ContentTypePicker {
  readonly contentTypes = input.required<readonly SubmissionFormContentType[]>();
  readonly current = input<SubmissionFormContentType | null>(null);
  readonly cancelLink = input<string>();
  readonly chosen = output<SubmissionFormContentType>();

  protected readonly selected = linkedSignal(() => this.current());

  protected readonly choices = computed(() =>
    CONTENT_TYPE_CHOICES.filter((choice) => this.contentTypes().includes(choice.value)),
  );

  protected confirm(): void {
    const selected = this.selected();
    if (selected) {
      this.chosen.emit(selected);
    }
  }
}
