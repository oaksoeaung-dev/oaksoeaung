import { computed, effect, inject, Service, signal, untracked } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import {
  apply,
  applyEach,
  disabled,
  FieldContext,
  FieldState,
  form,
  hidden,
  max,
  maxLength,
  pattern,
  required,
  requiredError,
  schema,
  validate,
} from '@angular/forms/signals';
import { Toaster } from '../../../core/notifications/toaster';
import { SelectAction } from '../../../shared/components/select/models/select.model';
import {
  ColumnText,
  FormCharge,
  FormOwner,
  SectionIssue,
  SectionKey,
  SubmissionFormModel,
} from '../models/submission-form-editor.model';
import { SubmissionFormContentType } from '../models/submission-form.model';
import { SubmissionFormsApi } from '../submission-forms-api';
import {
  alignColumnTexts,
  availableColumnKeys,
  CHARGE_AMOUNT_MAX,
  columnName,
  CONTRACTOR_NOMINATION,
  dataEntryFormType,
  DESCRIPTION_MAX_LENGTH,
  emptyModel,
  FORM_CODE_MAX_LENGTH,
  FORM_CODE_PATTERN,
  FORM_NAME_MAX_LENGTH,
  hasTwoDecimalsAtMost,
  INFORMATION,
  isRequiredColumn,
  isSingleModeOnly,
  LOOKUP_RELOAD,
  MULTIPLE,
  ORDER,
  ORDER_WITH_INVOICE,
  sameColumns,
  sectionsFor,
  SINGLE,
  takenBy,
  toSavedModel,
  usesTerms,
} from '../utils/submission-form-editor.utils';

type SectionField = () => Pick<FieldState<unknown>, 'errorSummary' | 'touched'>;

const COLUMN_LABEL_MAX_LENGTH = 50;

const columnSchema = schema<ColumnText>((column) => {
  required(column.label, { message: 'Enter a column heading.' });
  maxLength(column.label, COLUMN_LABEL_MAX_LENGTH, {
    message: `Use ${COLUMN_LABEL_MAX_LENGTH} characters or fewer.`,
  });
});

const chargeSchema = schema<FormCharge>((charge) => {
  const off = { when: ({ valueOf }: FieldContext<unknown>) => !valueOf(charge.enabled) };
  disabled(charge.amount, off);
  disabled(charge.rateType, off);
  required(charge.amount, { message: 'Enter an amount.' });
  required(charge.rateType, { message: 'Choose a rate type.' });
  validate(charge.amount, ({ value }) => {
    const amount = value();
    return amount === null || amount > 0
      ? undefined
      : { kind: 'min', message: 'Enter an amount above 0.' };
  });
  max(charge.amount, CHARGE_AMOUNT_MAX, {
    message: `Enter ${CHARGE_AMOUNT_MAX.toLocaleString('en')} or less.`,
  });
  validate(charge.amount, ({ value }) => {
    const amount = value();
    return amount === null || hasTwoDecimalsAtMost(amount)
      ? undefined
      : { kind: 'step', message: 'Use two decimal places or fewer.' };
  });
});

function snapshot(model: SubmissionFormModel): string {
  return JSON.stringify(toSavedModel(model));
}

@Service({ autoProvided: false })
export class SubmissionFormEditorStore {
  readonly #api = inject(SubmissionFormsApi);
  readonly #toaster = inject(Toaster);
  readonly #context = rxResource({ stream: () => this.#api.context() });

  readonly context = computed(() => (this.#context.hasValue() ? this.#context.value() : null));
  readonly contextLoading = this.#context.isLoading;
  readonly contextFailed = computed(() => this.#context.error() !== undefined);
  readonly submitted = signal(false);

  readonly #model = signal<SubmissionFormModel>(emptyModel());
  readonly #saved = signal(snapshot(emptyModel()));

  readonly value = this.#model.asReadonly();
  readonly contentType = computed(() => this.#model().contentType);
  readonly sections = computed(() => sectionsFor(this.contentType()));
  readonly dirty = computed(() => snapshot(this.#model()) !== this.#saved());

  readonly form = form(this.#model, (path) => {
    const existing = () => this.context()?.existing ?? [];
    const ownId = () => this.#model().id;
    const notOrder = {
      when: ({ valueOf }: FieldContext<unknown>) => valueOf(path.contentType) !== ORDER,
    };
    const isInformation = ({ valueOf }: FieldContext<unknown>) =>
      valueOf(path.contentType) === INFORMATION;

    required(path.contentType, { message: 'Choose a form type.' });
    required(path.submissionMode, { message: 'Choose how often a stand can submit.' });
    disabled(path.submissionMode, {
      when: ({ valueOf }) => isSingleModeOnly(valueOf(path.contentType)),
    });

    required(path.name, { message: 'Enter a form name.' });
    maxLength(path.name, FORM_NAME_MAX_LENGTH, {
      message: `Use ${FORM_NAME_MAX_LENGTH} characters or fewer.`,
    });
    validate(path.name, ({ value }) => {
      const taken = takenBy(value(), (other) => other.name, existing(), ownId());
      return taken
        ? { kind: 'unique', message: `Another form is already called "${taken.name}".` }
        : undefined;
    });

    required(path.formCode, { message: 'Enter a form code.' });
    maxLength(path.formCode, FORM_CODE_MAX_LENGTH, {
      message: `Use ${FORM_CODE_MAX_LENGTH} characters or fewer.`,
    });
    pattern(path.formCode, FORM_CODE_PATTERN, {
      message: 'Use letters, numbers, hyphens and underscores only.',
    });
    validate(path.formCode, ({ value }) => {
      const taken = takenBy(value(), (other) => other.formCode, existing(), ownId());
      return taken
        ? {
            kind: 'unique',
            message: `${taken.formCode} is already the code of "${taken.name}". Capital letters do not make it different.`,
          }
        : undefined;
    });

    required(path.category, { message: 'Choose a category.' });
    maxLength(path.description, DESCRIPTION_MAX_LENGTH, {
      message: `Use ${DESCRIPTION_MAX_LENGTH} characters or fewer.`,
    });

    required(path.dataEntryFormId, { message: 'Choose a form.' });
    hidden(path.dataEntryFormId, {
      when: ({ valueOf }) => !dataEntryFormType(valueOf(path.contentType)),
    });
    required(path.vendorCompanyId, { message: 'Choose a vendor company.' });
    required(path.itemSetId, { message: 'Choose an item set.' });
    hidden(path.vendorCompanyId, notOrder);
    hidden(path.itemSetId, notOrder);
    hidden(path.orderInformationFormId, notOrder);
    hidden(path.termsAndConditionFormId, {
      when: ({ valueOf }) => !usesTerms(valueOf(path.contentType)),
    });
    disabled(path.itemSetId, { when: ({ valueOf }) => !valueOf(path.vendorCompanyId) });

    required(path.deadlineId, { message: 'Choose a deadline.' });
    validate(path.formPermissions, ({ value }) =>
      value().length ? undefined : requiredError({ message: 'Add at least one stand role.' }),
    );

    required(path.homePageId, { message: 'Choose a home page.' });
    required(path.entryPageId, { message: 'Choose an entry page.' });
    hidden(path.homePageId, {
      when: (context) =>
        !isInformation(context) && context.valueOf(path.submissionMode) !== MULTIPLE,
    });
    hidden(path.entryPageId, { when: isInformation });

    const billing = path.billingConfiguration;
    const withoutInvoice = {
      when: ({ valueOf }: FieldContext<unknown>) =>
        valueOf(billing.billingMode) !== ORDER_WITH_INVOICE,
    };
    hidden(billing, notOrder);
    required(billing.billingMode, { message: 'Choose a billing mode.' });
    hidden(billing.taxOption, withoutInvoice);
    hidden(billing.invoiceConfigurationId, withoutInvoice);
    hidden(billing.paymentConfigurationId, withoutInvoice);
    hidden(billing.lateCharges, withoutInvoice);
    hidden(billing.adminFee, withoutInvoice);
    apply(billing.lateCharges, chargeSchema);
    apply(billing.adminFee, chargeSchema);

    const display = path.displaySetConfiguration;
    hidden(display, notOrder);
    required(display.descriptionPosition, { message: 'Choose where the description goes.' });
    required(display.priceListDisplay, { message: 'Choose how price lists are shown.' });
    applyEach(display.columnTexts, columnSchema);
  });

  readonly #sectionFields: Readonly<Record<SectionKey, readonly SectionField[]>> = {
    basicDetails: [
      this.form.submissionMode,
      this.form.dataEntryFormId,
      this.form.vendorCompanyId,
      this.form.itemSetId,
      this.form.orderInformationFormId,
      this.form.termsAndConditionFormId,
      this.form.name,
      this.form.formCode,
      this.form.category,
      this.form.description,
    ],
    formOwner: [this.form.owners],
    deadlinesPermissions: [this.form.deadlineId, this.form.formPermissions],
    pageConfigurations: [this.form.homePageId, this.form.entryPageId],
    billing: [this.form.billingConfiguration],
    itemDisplay: [this.form.displaySetConfiguration],
  };

  readonly issues = computed<SectionIssue[]>(() =>
    this.sections().flatMap(({ key }) =>
      this.#sectionFields[key].flatMap((field) =>
        field()
          .errorSummary()
          .map((error) => ({
            section: key,
            message: error.message ?? 'Check this field.',
            focus: () => error.fieldTree().focusBoundControl(),
          })),
      ),
    ),
  );

  readonly #columnKeys = computed(() => {
    const context = this.context();
    return context
      ? availableColumnKeys(
          context.metadata.displayColumnKeys,
          context.lookups.secondaryCurrency !== null,
        )
      : [];
  });

  readonly addableColumnKeys = computed(() => {
    const used = this.#model().displaySetConfiguration.columnTexts.map(({ key }) => key);
    return this.#columnKeys().filter((key) => !used.includes(key));
  });

  constructor() {
    effect(() => {
      const keys = this.#columnKeys();
      const columns = this.#model().displaySetConfiguration.columnTexts;
      if (!keys.length || this.contentType() !== ORDER) {
        return;
      }
      const aligned = alignColumnTexts(columns, keys);
      if (!sameColumns(columns, aligned)) {
        untracked(() => this.#setColumns(() => aligned, false));
      }
    });
  }

  reloadContext(): void {
    this.#context.reload();
  }

  runLookupAction(action: SelectAction): void {
    if (action.id === LOOKUP_RELOAD) {
      this.reloadContext();
    } else {
      this.#toaster.info(action.label, {
        description: 'This opens another builder, which is not part of this prototype.',
      });
    }
  }

  issueCount(section: SectionKey): number {
    return this.issues().filter((issue) => issue.section === section).length;
  }

  showsError(section: SectionKey): boolean {
    const touched =
      this.submitted() || this.#sectionFields[section].some((field) => field().touched());
    return touched && this.issueCount(section) > 0;
  }

  load(model: SubmissionFormModel): void {
    this.#model.set(model);
    this.form().reset();
    this.submitted.set(false);
    this.markSaved();
  }

  markSaved(): void {
    this.#saved.set(snapshot(this.#model()));
  }

  validateAll(): boolean {
    this.form().markAsTouched();
    this.submitted.set(true);
    return this.issues().length === 0;
  }

  chooseType(contentType: SubmissionFormContentType): void {
    const previous = this.contentType();
    const clean = !this.dirty();
    this.#model.update((model) => ({
      ...model,
      contentType,
      ...(previous === contentType
        ? {}
        : {
            dataEntryFormId:
              contentType === CONTRACTOR_NOMINATION
                ? (this.context()?.lookups.defaultContractorFormId ?? null)
                : null,
            vendorCompanyId: null,
            itemSetId: null,
            orderInformationFormId: null,
            termsAndConditionFormId: null,
            owners: model.owners.filter((owner) => owner.ownerType !== 'Vendor'),
            submissionMode: isSingleModeOnly(contentType) ? SINGLE : model.submissionMode,
          }),
    }));
    if (clean && !this.#model().id) {
      this.markSaved();
    }
  }

  clearType(): void {
    const clean = !this.dirty();
    this.#model.update((model) => ({ ...model, contentType: null }));
    if (clean && !this.#model().id) {
      this.markSaved();
    }
  }

  applyVendorCompany(): void {
    this.#model.update((model) => ({
      ...model,
      itemSetId: null,
      owners: model.owners.filter((owner) => owner.ownerType !== 'Vendor'),
    }));
  }

  setOwners(owners: FormOwner[]): void {
    this.#model.update((model) => ({ ...model, owners }));
  }

  addColumn(key: string): void {
    if (this.addableColumnKeys().includes(key)) {
      this.#setColumns((columns) => [...columns, { key, label: columnName(key) }]);
    }
  }

  removeColumn(key: string): void {
    if (!isRequiredColumn(key)) {
      this.#setColumns((columns) => columns.filter((column) => column.key !== key));
    }
  }

  moveColumn(from: number, to: number): void {
    this.#setColumns((columns) => {
      if (from === to || to < 0 || to >= columns.length) {
        return columns;
      }
      const moved = [...columns];
      moved.splice(to, 0, ...moved.splice(from, 1));
      return moved;
    });
  }

  #setColumns(update: (columns: ColumnText[]) => ColumnText[], touch = true): void {
    const before = this.dirty();
    this.#model.update((model) => ({
      ...model,
      displaySetConfiguration: {
        ...model.displaySetConfiguration,
        columnTexts: update(model.displaySetConfiguration.columnTexts),
      },
    }));
    if (!touch && !before) {
      this.markSaved();
    }
  }
}
