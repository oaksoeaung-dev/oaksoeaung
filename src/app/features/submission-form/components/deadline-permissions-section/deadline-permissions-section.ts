import { Component, computed, inject } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatError, MatFormField } from '@angular/material/form-field';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { Select } from '../../../../shared/components/select/select';
import { SubmissionFormEditorStore } from '../../store/submission-form-editor-store';
import { lookupActions } from '../../utils/lookup-actions.utils';
import { createDeadlineFormats, describeMoment } from '../../utils/submission-form.utils';
import { FormPermissions } from '../form-permissions/form-permissions';

@Component({
  host: { class: 'flex max-w-200 flex-col gap-6' },
  imports: [FormField, FormPermissions, LabeledField, MatError, MatFormField, Select],
  selector: 'app-deadline-permissions-section',
  templateUrl: './deadline-permissions-section.html',
})
export class DeadlinePermissionsSection {
  protected readonly store = inject(SubmissionFormEditorStore);
  protected readonly form = this.store.form;
  protected readonly deadlineActions = lookupActions('New deadline');

  protected readonly emptyMessage = computed(() =>
    this.store.contextLoading() ? 'Loading' : 'No results found',
  );
  protected readonly deadlines = computed(() => this.store.context()?.lookups.deadlines ?? []);

  protected readonly permissionTypes = computed(
    () => this.store.context()?.metadata.permissions ?? [],
  );
  protected readonly standRoles = computed(() => this.store.context()?.metadata.standRoles ?? []);
  protected readonly permissionsError = computed(() => {
    const field = this.form.formPermissions();
    return field.touched() ? field.errors()[0]?.message : undefined;
  });

  protected readonly selected = computed(() => {
    const context = this.store.context();
    const deadline = this.deadlines().find(
      (option) => option.id === this.form.deadlineId().value(),
    );
    if (!context || !deadline) {
      return null;
    }
    const formats = createDeadlineFormats(context.timeZone);
    return {
      dates: [
        { label: 'Opens', value: describeMoment(deadline.openingDatetime, 'start', formats) },
        {
          label: 'Soft closing',
          value: deadline.softClosingDatetime
            ? describeMoment(deadline.softClosingDatetime, 'end', formats)
            : 'Not set',
        },
        { label: 'Closes', value: describeMoment(deadline.closingDatetime, 'end', formats) },
      ],
    };
  });
}
