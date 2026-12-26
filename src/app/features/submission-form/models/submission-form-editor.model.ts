import { FormPermission, SubmissionFormContentType, SubmissionMode } from './submission-form.model';

export type FormOwnerSource = 'Internal' | 'Vendor';
export type FormOwnerRole = 'Main' | 'Co';
export type FormOwnerRights = 'Viewer' | 'Reviewer' | 'Editor';
export type PageRole = 'HomePage' | 'EntryPage';
export type ChargeKey = 'lateCharges' | 'adminFee';

export type SectionKey =
  | 'basicDetails'
  | 'formOwner'
  | 'deadlinesPermissions'
  | 'pageConfigurations'
  | 'billing'
  | 'itemDisplay';

export interface FormRolePermission {
  standRole: string;
  permissions: FormPermission[];
}

export interface FormOwner {
  ownerId: string;
  ownerType: FormOwnerSource;
  ownerRole: FormOwnerRole;
  accessLevel: FormOwnerRights;
  receiveNoti: boolean;
}

export interface FormCharge {
  enabled: boolean;
  amount: number | null;
  rateType: string | null;
}

export interface BillingConfiguration {
  billingMode: string | null;
  taxOption: string | null;
  invoiceConfigurationId: string | null;
  paymentConfigurationId: string | null;
  lateCharges: FormCharge;
  adminFee: FormCharge;
}

export interface ColumnText {
  key: string;
  label: string;
}

export interface DisplaySetConfiguration {
  descriptionPosition: string | null;
  priceListDisplay: string | null;
  showItemSpec: boolean;
  groupItem: boolean;
  priceTierList: string[];
  columnTexts: ColumnText[];
}

export interface SubmissionFormModel {
  id: string | null;
  name: string;
  formCode: string;
  category: string | null;
  contentType: SubmissionFormContentType | null;
  submissionMode: SubmissionMode | null;
  description: string;
  dataEntryFormId: string | null;
  vendorCompanyId: string | null;
  itemSetId: string | null;
  orderInformationFormId: string | null;
  termsAndConditionFormId: string | null;
  owners: FormOwner[];
  deadlineId: string | null;
  formPermissions: FormRolePermission[];
  homePageId: string | null;
  entryPageId: string | null;
  billingConfiguration: BillingConfiguration;
  displaySetConfiguration: DisplaySetConfiguration;
}

export interface SubmissionMetadata {
  readonly contentTypes: readonly SubmissionFormContentType[];
  readonly submissionModes: readonly SubmissionMode[];
  readonly categories: readonly string[];
  readonly permissions: readonly FormPermission[];
  readonly standRoles: readonly string[];
  readonly billingModes: readonly string[];
  readonly taxOptions: readonly string[];
  readonly rateTypes: readonly string[];
  readonly descriptionPositions: readonly string[];
  readonly priceListDisplays: readonly string[];
  readonly displayColumnKeys: readonly string[];
}

export interface NamedOption {
  readonly id: string;
  readonly name: string;
}

export interface FormDeadline extends NamedOption {
  readonly description: string | null;
  readonly openingDatetime: string;
  readonly softClosingDatetime: string | null;
  readonly closingDatetime: string;
}

export interface PageOption extends NamedOption {
  readonly pageRole: PageRole;
}

export interface DataEntryFormOption extends NamedOption {
  readonly formType: string;
}

export interface ItemSetOption extends NamedOption {
  readonly vendorCompanyId: string;
}

export interface PriceTier {
  readonly code: string;
  readonly name: string;
}

export interface OwnerPerson {
  readonly id: string;
  readonly fullName: string;
  readonly email: string;
  readonly department: string | null;
  readonly vendorCompanyId?: string;
}

export interface SecondaryCurrency {
  readonly code: string;
  readonly rate: number;
  readonly decimalPlaces: number;
}

export interface SubmissionLookups {
  readonly deadlines: readonly FormDeadline[];
  readonly pages: readonly PageOption[];
  readonly dataEntryForms: readonly DataEntryFormOption[];
  readonly vendorCompanies: readonly NamedOption[];
  readonly itemSets: readonly ItemSetOption[];
  readonly invoiceConfigurations: readonly NamedOption[];
  readonly paymentConfigurations: readonly NamedOption[];
  readonly priceTiers: readonly PriceTier[];
  readonly internalUsers: readonly OwnerPerson[];
  readonly vendorContacts: readonly OwnerPerson[];
  readonly secondaryCurrency: SecondaryCurrency | null;
  readonly defaultContractorFormId: string | null;
}

export interface ItemSetItem {
  readonly name: string;
  readonly itemGroupName: string | null;
  readonly price: number;
  readonly description: string | null;
  readonly specifications: string | null;
}

export interface SubmissionFormDb {
  readonly timeZone: string;
  readonly metadata: SubmissionMetadata;
  readonly lookups: SubmissionLookups;
  readonly itemSetItems: Readonly<Record<string, readonly ItemSetItem[]>>;
  readonly formsInUse: Readonly<Record<string, string>>;
  readonly forms: readonly SubmissionFormModel[];
}

export interface FormIdentity {
  readonly id: string;
  readonly name: string;
  readonly formCode: string;
}

export interface EditorContext {
  readonly timeZone: string;
  readonly metadata: SubmissionMetadata;
  readonly lookups: SubmissionLookups;
  readonly existing: readonly FormIdentity[];
}

export interface SectionDefinition {
  readonly key: SectionKey;
  readonly title: string;
  readonly contentTypes?: readonly SubmissionFormContentType[];
}

export interface SectionIssue {
  readonly section: SectionKey;
  readonly message: string;
  readonly focus: () => void;
}

export interface ContentTypeChoice {
  readonly value: SubmissionFormContentType;
  readonly label: string;
  readonly description: string;
}

export interface CloneFormDialogData {
  readonly form: FormIdentity;
  readonly existing: readonly FormIdentity[];
}

export interface EditPermissionsDialogData {
  readonly form: FormIdentity;
  readonly permissions: FormRolePermission[];
  readonly permissionTypes: readonly FormPermission[];
  readonly standRoles: readonly string[];
  readonly fullScreen: boolean;
}

export interface CloneFormRequest {
  readonly name: string;
  readonly formCode: string;
}

export interface HasUnsavedChanges {
  hasUnsavedChanges: () => boolean;
}
