export type SubmissionFormContentType =
  'Order' | 'Information' | 'ContractorNomination' | 'DataEntry';

export type SubmissionMode = 'SINGLE' | 'MULTIPLE';

export type FormPermission = 'View' | 'Submit' | 'Edit' | 'Delete';

export interface SubmissionFormPermission {
  readonly id: string;
  readonly standRole: string;
  readonly permissions: readonly FormPermission[];
}

export interface SubmissionFormListItem {
  readonly id: string;
  readonly name: string;
  readonly formCode: string;
  readonly contentType: SubmissionFormContentType;
  readonly submissionMode: SubmissionMode | null;
  readonly openingDateTime: string | null;
  readonly closingDateTime: string | null;
  readonly permissions: readonly SubmissionFormPermission[];
}

export interface SubmissionFormList {
  readonly timeZone: string;
  readonly permissionTypes: readonly FormPermission[];
  readonly standRoles: readonly string[];
  readonly items: readonly SubmissionFormListItem[];
}

export interface AccessMark {
  readonly letter: string;
  readonly hint: string;
  readonly granted: boolean;
}

export interface SubmissionFormAccess {
  readonly role: string;
  readonly permissions: string;
  readonly marks: readonly AccessMark[];
}

export interface SubmissionFormRow {
  readonly id: string;
  readonly name: string;
  readonly formCode: string;
  readonly contentType: SubmissionFormContentType;
  readonly type: string;
  readonly mode: string;
  readonly opensAt: number | null;
  readonly closesAt: number | null;
  readonly opens: string;
  readonly opensTime: string;
  readonly closes: string;
  readonly closesTime: string;
  readonly closingNote: string;
  readonly closingRank: number;
  readonly access: readonly SubmissionFormAccess[];
  readonly permissions: readonly SubmissionFormPermission[];
}

export type SubmissionFormSortKey = 'name' | 'type' | 'opensAt' | 'closesAt';

export interface SubmissionFormFilter {
  readonly query: string;
  readonly contentType: SubmissionFormContentType | '';
}

export interface SubmissionFormSort {
  readonly active: SubmissionFormSortKey | '';
  readonly direction: 'asc' | 'desc' | '';
}

export interface SubmissionFormListState {
  readonly filter: SubmissionFormFilter;
  readonly sort: SubmissionFormSort;
  readonly pageIndex: number;
  readonly pageSize: number;
}

export interface LabeledValue<T> {
  readonly value: T;
  readonly label: string;
}

export interface DeadlineFormats {
  readonly date: Intl.DateTimeFormat;
  readonly time: Intl.DateTimeFormat;
  readonly day: Intl.DateTimeFormat;
}
