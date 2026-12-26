import { Component, computed, inject } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatError, MatFormField } from '@angular/material/form-field';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { Select } from '../../../../shared/components/select/select';
import { PageRole } from '../../models/submission-form-editor.model';
import { SubmissionFormEditorStore } from '../../store/submission-form-editor-store';
import { lookupActions } from '../../utils/lookup-actions.utils';

@Component({
  host: { class: 'grid max-w-200 gap-x-4 gap-y-3 expanded:grid-cols-2' },
  imports: [FormField, LabeledField, MatError, MatFormField, Select],
  selector: 'app-page-configurations-section',
  templateUrl: './page-configurations-section.html',
})
export class PageConfigurationsSection {
  protected readonly store = inject(SubmissionFormEditorStore);
  protected readonly form = this.store.form;
  protected readonly pageActions = lookupActions('New page');

  protected readonly emptyMessage = computed(() =>
    this.store.contextLoading() ? 'Loading' : 'No results found',
  );
  protected readonly homePages = computed(() => this.#pagesOf('HomePage'));
  protected readonly entryPages = computed(() => this.#pagesOf('EntryPage'));

  #pagesOf(role: PageRole) {
    return (this.store.context()?.lookups.pages ?? []).filter((page) => page.pageRole === role);
  }
}
