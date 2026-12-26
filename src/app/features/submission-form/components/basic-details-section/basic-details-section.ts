import { Component, computed, inject, output, viewChildren } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatHint } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { Select } from '../../../../shared/components/select/select';
import { SubmissionFormEditorStore } from '../../store/submission-form-editor-store';
import { lookupActions } from '../../utils/lookup-actions.utils';
import {
  contentTypeChoice,
  dataEntryFormType,
  DESCRIPTION_MAX_LENGTH,
  isSingleModeOnly,
  ORDER,
  ORDER_INFORMATION_FORM_TYPE,
  SUBMISSION_MODE_CHOICES,
  TERMS_FORM_TYPE,
  toOptions,
  usesTerms,
} from '../../utils/submission-form-editor.utils';

@Component({
  host: { class: 'flex max-w-200 flex-col gap-4' },
  imports: [
    FormField,
    LabeledField,
    MatButton,
    MatError,
    MatFormField,
    MatHint,
    MatInput,
    MatRadioButton,
    MatRadioGroup,
    Select,
  ],
  selector: 'app-basic-details-section',
  templateUrl: './basic-details-section.html',
})
export class BasicDetailsSection {
  readonly changeType = output();

  protected readonly store = inject(SubmissionFormEditorStore);
  protected readonly form = this.store.form;
  protected readonly modes = SUBMISSION_MODE_CHOICES;
  protected readonly descriptionMax = DESCRIPTION_MAX_LENGTH;

  private readonly modeButtons = viewChildren(MatRadioButton);
  protected readonly formActions = lookupActions('New form');
  protected readonly itemSetActions = lookupActions('New item set');
  protected readonly reloadAction = lookupActions();

  protected readonly type = computed(() => {
    const contentType = this.store.contentType();
    return contentType ? contentTypeChoice(contentType) : null;
  });
  protected readonly singleOnly = computed(() => isSingleModeOnly(this.store.contentType()));
  protected readonly isOrder = computed(() => this.store.contentType() === ORDER);
  protected readonly usesTerms = computed(() => usesTerms(this.store.contentType()));
  protected readonly usesDataEntryForm = computed(
    () => dataEntryFormType(this.store.contentType()) !== null,
  );

  protected readonly emptyMessage = computed(() =>
    this.store.contextLoading() ? 'Loading' : 'No results found',
  );

  protected readonly dataEntryForms = computed(() =>
    this.#formsOf(dataEntryFormType(this.store.contentType())),
  );
  protected readonly orderInformationForms = computed(() =>
    this.#formsOf(ORDER_INFORMATION_FORM_TYPE),
  );
  protected readonly termsForms = computed(() => this.#formsOf(TERMS_FORM_TYPE));
  protected readonly vendorCompanies = computed(
    () => this.store.context()?.lookups.vendorCompanies ?? [],
  );
  protected readonly itemSets = computed(() => {
    const vendorCompanyId = this.form.vendorCompanyId().value();
    return (this.store.context()?.lookups.itemSets ?? []).filter(
      (itemSet) => itemSet.vendorCompanyId === vendorCompanyId,
    );
  });
  protected readonly categories = computed(() =>
    toOptions(this.store.context()?.metadata.categories ?? []),
  );

  protected focusMode(): void {
    const buttons = this.modeButtons();
    (buttons.find((button) => button.checked) ?? buttons.find((button) => !button.disabled))?.focus();
  }

  #formsOf(formType: string | null) {
    return (this.store.context()?.lookups.dataEntryForms ?? []).filter(
      (option) => option.formType === formType,
    );
  }
}
