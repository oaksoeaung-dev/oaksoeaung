import { SubmissionFormContentType, SubmissionMode } from '../models/submission-form.model';
import {
  ChargeKey,
  ColumnText,
  ContentTypeChoice,
  DisplaySetConfiguration,
  FormCharge,
  FormIdentity,
  FormOwnerRights,
  FormOwnerRole,
  SectionDefinition,
  SubmissionFormModel,
} from '../models/submission-form-editor.model';
import { LabeledValue } from '../models/submission-form.model';
import { standRoleLabel } from './submission-form.utils';

export const ORDER: SubmissionFormContentType = 'Order';
export const INFORMATION: SubmissionFormContentType = 'Information';
export const DATA_ENTRY: SubmissionFormContentType = 'DataEntry';
export const CONTRACTOR_NOMINATION: SubmissionFormContentType = 'ContractorNomination';
export const SINGLE: SubmissionMode = 'SINGLE';
export const MULTIPLE: SubmissionMode = 'MULTIPLE';
export const ORDER_WITH_INVOICE = 'OrderWithInvoice';
export const SEPARATED_COLUMN = 'SeparatedColumn';
export const ALL_IN_SINGLE_COLUMN = 'AllInSingleColumn';
export const SEPARATED_COLUMNS = 'SeparatedColumns';
export const DEFAULT_RATE_TYPE = 'Percentage';
export const SR_NO_COLUMN = 'SrNo';
export const SECONDARY_PRICE_COLUMN = 'SecondaryPrice';
export const VIEW = 'View';

export const FORM_NAME_MAX_LENGTH = 100;
export const FORM_CODE_MAX_LENGTH = 20;
export const FORM_CODE_PATTERN = /^[A-Za-z0-9_-]+$/;
export const DESCRIPTION_MAX_LENGTH = 1000;
export const CHARGE_AMOUNT_MAX = 1_000_000;

export const ORDER_INFORMATION_FORM_TYPE = 'OrderInformation';
export const TERMS_FORM_TYPE = 'TermsAndCondition';

const SINGLE_MODE_ONLY: readonly SubmissionFormContentType[] = [INFORMATION, CONTRACTOR_NOMINATION];
const DATA_ENTRY_FORM_TYPES: Partial<Record<SubmissionFormContentType, string>> = {
  DataEntry: 'DataEntry',
  ContractorNomination: 'Contractor',
};
const TERMS_CONTENT_TYPES: readonly SubmissionFormContentType[] = [ORDER, CONTRACTOR_NOMINATION];
const OWNER_CONTENT_TYPES: readonly SubmissionFormContentType[] = [DATA_ENTRY, ORDER];
const REQUIRED_COLUMNS: readonly string[] = ['item', 'price', 'quantity'];
const COLUMN_ORDER: readonly string[] = [
  SR_NO_COLUMN.toLowerCase(),
  'item',
  'description',
  'price',
  SECONDARY_PRICE_COLUMN.toLowerCase(),
  'quantity',
];
const COLUMN_NAMES: Readonly<Record<string, string>> = {
  [SR_NO_COLUMN]: 'Serial number',
  [SECONDARY_PRICE_COLUMN]: 'Secondary price',
};

export const CONTENT_TYPE_CHOICES: readonly ContentTypeChoice[] = [
  {
    value: INFORMATION,
    label: 'Information only',
    description: 'A page exhibitors read. Nothing is submitted.',
  },
  {
    value: DATA_ENTRY,
    label: 'Data entry',
    description: 'Exhibitors fill in a form made in the form builder.',
  },
  {
    value: ORDER,
    label: 'Order form',
    description: "Exhibitors order items from a vendor's item set, with or without an invoice.",
  },
  {
    value: CONTRACTOR_NOMINATION,
    label: 'Contractor nomination',
    description: 'Exhibitors name the contractor who builds their stand.',
  },
];

export const SUBMISSION_MODE_CHOICES: readonly (LabeledValue<SubmissionMode> & {
  description: string;
})[] = [
  { value: SINGLE, label: 'Single', description: 'A stand submits this form once.' },
  {
    value: MULTIPLE,
    label: 'Multiple',
    description: 'A stand can submit this form more than once. It needs a home page.',
  },
];

export const OWNER_ROLE_OPTIONS: readonly LabeledValue<FormOwnerRole>[] = [
  { value: 'Main', label: 'Main contact' },
  { value: 'Co', label: 'Co-contact' },
];

export const OWNER_RIGHTS_OPTIONS: readonly LabeledValue<FormOwnerRights>[] = [
  { value: 'Viewer', label: 'Viewer' },
  { value: 'Reviewer', label: 'Reviewer' },
  { value: 'Editor', label: 'Editor' },
];

export const ADDITIONAL_CHARGES: readonly LabeledValue<ChargeKey>[] = [
  { value: 'lateCharges', label: 'Late charge' },
  { value: 'adminFee', label: 'Admin fee' },
];

export const SECTIONS: readonly SectionDefinition[] = [
  { key: 'basicDetails', title: 'Basic details' },
  { key: 'formOwner', title: 'Form owners', contentTypes: OWNER_CONTENT_TYPES },
  { key: 'deadlinesPermissions', title: 'Deadline and permissions' },
  { key: 'pageConfigurations', title: 'Pages' },
  { key: 'billing', title: 'Billing', contentTypes: [ORDER] },
  { key: 'itemDisplay', title: 'Item display', contentTypes: [ORDER] },
];

export const humanize = standRoleLabel;

export function toOptions(values: readonly string[]): LabeledValue<string>[] {
  return values.map((value) => ({ value, label: humanize(value) }));
}

export function contentTypeChoice(type: SubmissionFormContentType): ContentTypeChoice {
  return CONTENT_TYPE_CHOICES.find((choice) => choice.value === type) ?? CONTENT_TYPE_CHOICES[0];
}

export function sectionsFor(contentType: SubmissionFormContentType | null): SectionDefinition[] {
  return SECTIONS.filter(
    (section) =>
      !section.contentTypes || (contentType !== null && section.contentTypes.includes(contentType)),
  );
}

export function isSingleModeOnly(contentType: SubmissionFormContentType | null): boolean {
  return contentType !== null && SINGLE_MODE_ONLY.includes(contentType);
}

export function dataEntryFormType(contentType: SubmissionFormContentType | null): string | null {
  return (contentType && DATA_ENTRY_FORM_TYPES[contentType]) ?? null;
}

export function usesTerms(contentType: SubmissionFormContentType | null): boolean {
  return contentType !== null && TERMS_CONTENT_TYPES.includes(contentType);
}

export function usesOwners(contentType: SubmissionFormContentType | null): boolean {
  return contentType !== null && OWNER_CONTENT_TYPES.includes(contentType);
}

export function hasTwoDecimalsAtMost(amount: number): boolean {
  return Number.isInteger(Math.round(amount * 1e6) / 1e4);
}

export function emptyCharge(): FormCharge {
  return { enabled: false, amount: null, rateType: DEFAULT_RATE_TYPE };
}

export function defaultDisplaySet(): DisplaySetConfiguration {
  return {
    descriptionPosition: 'SingleColumn',
    priceListDisplay: 'EligibleOnly',
    showItemSpec: false,
    groupItem: false,
    priceTierList: [],
    columnTexts: [],
  };
}

export function emptyModel(): SubmissionFormModel {
  return {
    id: null,
    name: '',
    formCode: '',
    category: null,
    contentType: null,
    submissionMode: null,
    description: '',
    dataEntryFormId: null,
    vendorCompanyId: null,
    itemSetId: null,
    orderInformationFormId: null,
    termsAndConditionFormId: null,
    owners: [],
    deadlineId: null,
    formPermissions: [],
    homePageId: null,
    entryPageId: null,
    billingConfiguration: {
      billingMode: null,
      taxOption: null,
      invoiceConfigurationId: null,
      paymentConfigurationId: null,
      lateCharges: emptyCharge(),
      adminFee: emptyCharge(),
    },
    displaySetConfiguration: defaultDisplaySet(),
  };
}

function sameKey(key: string): (other: string) => boolean {
  return (other) => other.toLowerCase() === key.toLowerCase();
}

function columnRank(key: string): number {
  const rank = COLUMN_ORDER.indexOf(key.toLowerCase());
  return rank === -1 ? COLUMN_ORDER.length : rank;
}

export function isRequiredColumn(key: string): boolean {
  return REQUIRED_COLUMNS.includes(key.toLowerCase());
}

export function columnName(key: string): string {
  return COLUMN_NAMES[key] ?? humanize(key);
}

export function availableColumnKeys(metadataKeys: readonly string[], secondary: boolean): string[] {
  const keys = metadataKeys.filter((key) => !sameKey(SECONDARY_PRICE_COLUMN)(key));
  if (!keys.some(sameKey(SR_NO_COLUMN))) {
    keys.push(SR_NO_COLUMN);
  }
  if (secondary) {
    keys.push(SECONDARY_PRICE_COLUMN);
  }
  return keys.sort((a, b) => columnRank(a) - columnRank(b));
}

export function alignColumnTexts(
  columns: readonly ColumnText[],
  keys: readonly string[],
): ColumnText[] {
  const kept = columns.flatMap((column) => {
    const key = keys.find(sameKey(column.key));
    return key ? [{ key, label: column.label }] : [];
  });
  const defaults = kept.length
    ? keys.filter(isRequiredColumn)
    : keys.filter((key) => !sameKey(SECONDARY_PRICE_COLUMN)(key));
  const added = defaults
    .filter((key) => !kept.some((column) => column.key === key))
    .map((key) => ({ key, label: columnName(key) }));
  const isSrNo = (column: ColumnText): boolean => sameKey(SR_NO_COLUMN)(column.key);
  return [...added.filter(isSrNo), ...kept, ...added.filter((column) => !isSrNo(column))];
}

export function sameColumns(current: readonly ColumnText[], next: readonly ColumnText[]): boolean {
  return (
    current.length === next.length &&
    current.every((column, index) => column.key === next[index].key)
  );
}

export function takenBy(
  value: string,
  pick: (form: FormIdentity) => string,
  existing: readonly FormIdentity[],
  ownId: string | null,
): FormIdentity | undefined {
  const wanted = value.trim().toLowerCase();
  return wanted
    ? existing.find((form) => form.id !== ownId && pick(form).trim().toLowerCase() === wanted)
    : undefined;
}

export function toSavedModel(model: SubmissionFormModel): SubmissionFormModel {
  const type = model.contentType;
  const blank = emptyModel();
  const isOrder = type === ORDER;
  const withInvoice = model.billingConfiguration.billingMode === ORDER_WITH_INVOICE;
  const charge = (value: FormCharge): FormCharge =>
    value.enabled && withInvoice ? value : emptyCharge();
  return {
    ...model,
    name: model.name.trim(),
    formCode: model.formCode.trim(),
    description: model.description.trim(),
    dataEntryFormId: dataEntryFormType(type) ? model.dataEntryFormId : null,
    vendorCompanyId: isOrder ? model.vendorCompanyId : null,
    itemSetId: isOrder ? model.itemSetId : null,
    orderInformationFormId: isOrder ? model.orderInformationFormId : null,
    termsAndConditionFormId: usesTerms(type) ? model.termsAndConditionFormId : null,
    owners: usesOwners(type) ? model.owners : [],
    homePageId: type === INFORMATION || model.submissionMode === MULTIPLE ? model.homePageId : null,
    entryPageId: type === INFORMATION ? null : model.entryPageId,
    billingConfiguration: isOrder
      ? {
          ...model.billingConfiguration,
          taxOption: withInvoice ? model.billingConfiguration.taxOption : null,
          invoiceConfigurationId: withInvoice
            ? model.billingConfiguration.invoiceConfigurationId
            : null,
          paymentConfigurationId: withInvoice
            ? model.billingConfiguration.paymentConfigurationId
            : null,
          lateCharges: charge(model.billingConfiguration.lateCharges),
          adminFee: charge(model.billingConfiguration.adminFee),
        }
      : blank.billingConfiguration,
    displaySetConfiguration: isOrder
      ? {
          ...model.displaySetConfiguration,
          columnTexts: model.displaySetConfiguration.columnTexts.map(({ key, label }) => ({
            key,
            label: label.trim(),
          })),
        }
      : blank.displaySetConfiguration,
  };
}

export const LOOKUP_RELOAD = 'reload';
export const LOOKUP_NEW = 'new';
