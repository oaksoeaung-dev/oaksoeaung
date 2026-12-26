import {
  DeadlineFormats,
  FormPermission,
  LabeledValue,
  SubmissionFormAccess,
  SubmissionFormContentType,
  SubmissionFormFilter,
  SubmissionFormListItem,
  SubmissionFormListState,
  SubmissionFormPermission,
  SubmissionFormRow,
  SubmissionFormSort,
  SubmissionFormSortKey,
  SubmissionMode,
} from '../models/submission-form.model';

const CONTENT_TYPE_LABELS: Record<SubmissionFormContentType, string> = {
  Order: 'Order form',
  Information: 'Information only',
  ContractorNomination: 'Contractor nomination',
  DataEntry: 'Data entry',
};

const SUBMISSION_MODE_LABELS: Record<SubmissionMode, string> = {
  SINGLE: 'Single',
  MULTIPLE: 'Multiple',
};

const ALL_PERMISSIONS: readonly FormPermission[] = ['View', 'Submit', 'Edit', 'Delete'];

const NONE = '—';
const UNTITLED = 'Untitled form';
export const SORT_KEYS: readonly SubmissionFormSortKey[] = ['name', 'type', 'opensAt', 'closesAt'];
const NO_SORT: SubmissionFormSort = { active: '', direction: '' };

export const PAGE_SIZE_OPTIONS: readonly number[] = [10, 25, 50];
export const DEFAULT_PAGE_SIZE = PAGE_SIZE_OPTIONS[0];
const START_OF_DAY = '00:00';
const END_OF_DAY = '23:59';
const CLOSING_SOON_DAYS = 7;
const DAY_MS = 86_400_000;
const RANK_UPCOMING = 0;
const RANK_NO_CLOSING = 1;
const RANK_PAST = 2;

export const CONTENT_TYPE_OPTIONS: readonly LabeledValue<SubmissionFormContentType>[] = (
  Object.keys(CONTENT_TYPE_LABELS) as SubmissionFormContentType[]
)
  .map((value) => ({ value, label: CONTENT_TYPE_LABELS[value] }))
  .sort((a, b) => a.label.localeCompare(b.label));

export const ACCESS_KEY = `${ALL_PERMISSIONS.map(
  (permission) => `${permission.charAt(0)} ${permission.toLowerCase()}`,
).join(', ')}. A filled letter is allowed.`;

export function standRoleLabel(role: string): string {
  const words = role.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function toAccessList(
  permissions: readonly SubmissionFormPermission[],
): readonly SubmissionFormAccess[] {
  return permissions.map((item) => {
    const granted = ALL_PERMISSIONS.filter((permission) => item.permissions.includes(permission));
    return {
      role: standRoleLabel(item.standRole),
      permissions: granted.map((permission) => permission.toLowerCase()).join(', ') || 'none',
      marks: ALL_PERMISSIONS.map((permission) => ({
        letter: permission.charAt(0),
        hint: `${permission}: ${granted.includes(permission) ? 'allowed' : 'not allowed'}`,
        granted: granted.includes(permission),
      })),
    };
  });
}

export function createDeadlineFormats(timeZone: string): DeadlineFormats {
  return {
    date: new Intl.DateTimeFormat('en-GB', {
      timeZone,
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
    time: new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }),
    day: new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }),
  };
}

function formatDate(timestamp: number | null, formats: DeadlineFormats): string {
  return timestamp === null ? NONE : formats.date.format(timestamp);
}

function formatTime(
  timestamp: number | null,
  impliedTime: string,
  formats: DeadlineFormats,
): string {
  if (timestamp === null) {
    return '';
  }
  const time = formats.time.format(timestamp);
  return time === impliedTime ? '' : time;
}

function daysBetween(from: number, to: number, formats: DeadlineFormats): number {
  const start = Date.parse(`${formats.day.format(from)}T00:00:00Z`);
  const end = Date.parse(`${formats.day.format(to)}T00:00:00Z`);
  return Math.round((end - start) / DAY_MS);
}

function closingNote(
  opensAt: number | null,
  closesAt: number | null,
  now: number,
  formats: DeadlineFormats,
): string {
  const open = opensAt === null || opensAt <= now;
  if (!open || closesAt === null || closesAt < now) {
    return '';
  }
  const days = daysBetween(now, closesAt, formats);
  if (days > CLOSING_SOON_DAYS) {
    return '';
  }
  if (days === 0) {
    return 'Closes today';
  }
  return days === 1 ? '1 day left' : `${days} days left`;
}

function closingRank(closesAt: number | null, now: number): number {
  if (closesAt === null) {
    return RANK_NO_CLOSING;
  }
  return closesAt < now ? RANK_PAST : RANK_UPCOMING;
}

function toTimestamp(value: string | null): number | null {
  if (!value) {
    return null;
  }
  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? null : timestamp;
}

export function toSubmissionFormRow(
  item: SubmissionFormListItem,
  formats: DeadlineFormats,
  now: number,
): SubmissionFormRow {
  const opensAt = toTimestamp(item.openingDateTime);
  const closesAt = toTimestamp(item.closingDateTime);
  return {
    id: item.id,
    name: item.name.trim() || UNTITLED,
    formCode: item.formCode,
    contentType: item.contentType,
    type: CONTENT_TYPE_LABELS[item.contentType],
    mode: item.submissionMode ? SUBMISSION_MODE_LABELS[item.submissionMode] : '',
    opensAt,
    closesAt,
    opens: formatDate(opensAt, formats),
    opensTime: formatTime(opensAt, START_OF_DAY, formats),
    closes: formatDate(closesAt, formats),
    closesTime: formatTime(closesAt, END_OF_DAY, formats),
    closingNote: closingNote(opensAt, closesAt, now, formats),
    closingRank: closingRank(closesAt, now),
    access: toAccessList(item.permissions),
    permissions: item.permissions,
  };
}

export function matchesSubmissionForm(
  row: SubmissionFormRow,
  filter: SubmissionFormFilter,
): boolean {
  if (filter.contentType && row.contentType !== filter.contentType) {
    return false;
  }
  const term = filter.query.trim().toLowerCase();
  return !term || [row.name, row.formCode].some((value) => value.toLowerCase().includes(term));
}

function compareNullsLast(left: number | null, right: number | null): number {
  if (left === null || right === null) {
    return Number(left === null) - Number(right === null);
  }
  return left - right;
}

export function compareByAttention(a: SubmissionFormRow, b: SubmissionFormRow): number {
  return (
    a.closingRank - b.closingRank ||
    compareNullsLast(a.closesAt, b.closesAt) ||
    a.name.localeCompare(b.name, undefined, { numeric: true })
  );
}

export function compareSubmissionForms(
  a: SubmissionFormRow,
  b: SubmissionFormRow,
  key: SubmissionFormSortKey,
): number {
  switch (key) {
    case 'opensAt':
    case 'closesAt':
      return compareNullsLast(a[key], b[key]);
    case 'type':
      return `${a.type} ${a.mode}`.localeCompare(`${b.type} ${b.mode}`);
    case 'name':
      return a.name.localeCompare(b.name, undefined, { numeric: true });
  }
}

export function readListState(read: (key: string) => string | null): SubmissionFormListState {
  const type = read('type');
  const active = SORT_KEYS.find((key) => key === read('sort'));
  const direction = read('dir');
  const size = Number(read('size'));
  const page = Number(read('page'));
  return {
    filter: {
      query: read('q') ?? '',
      contentType: CONTENT_TYPE_OPTIONS.find((option) => option.value === type)?.value ?? '',
    },
    sort:
      active && (direction === 'asc' || direction === 'desc') ? { active, direction } : NO_SORT,
    pageIndex: Number.isInteger(page) && page > 1 ? page - 1 : 0,
    pageSize: PAGE_SIZE_OPTIONS.includes(size) ? size : DEFAULT_PAGE_SIZE,
  };
}

export function toListQuery(state: SubmissionFormListState): string {
  const params = new URLSearchParams();
  const query = state.filter.query.trim();
  if (query) {
    params.set('q', query);
  }
  if (state.filter.contentType) {
    params.set('type', state.filter.contentType);
  }
  if (state.sort.active && state.sort.direction) {
    params.set('sort', state.sort.active);
    params.set('dir', state.sort.direction);
  }
  if (state.pageIndex > 0) {
    params.set('page', String(state.pageIndex + 1));
  }
  if (state.pageSize !== DEFAULT_PAGE_SIZE) {
    params.set('size', String(state.pageSize));
  }
  return params.toString();
}

export function describeMoment(
  value: string | null,
  edge: 'start' | 'end',
  formats: DeadlineFormats,
): string {
  const timestamp = toTimestamp(value);
  const time = formatTime(timestamp, edge === 'start' ? START_OF_DAY : END_OF_DAY, formats);
  const date = formatDate(timestamp, formats);
  return time ? `${date}, ${time}` : date;
}

export function placeholderRows(count: number): SubmissionFormRow[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `placeholder-${index}`,
    name: 'Form name',
    formCode: 'CODE',
    contentType: 'Order',
    type: 'Type',
    mode: 'Mode',
    opensAt: null,
    closesAt: null,
    opens: 'Date',
    opensTime: '',
    closes: 'Date',
    closesTime: '',
    closingNote: '',
    closingRank: 0,
    access: toAccessList([{ id: 'placeholder', standRole: 'StandAdmin', permissions: [] }]),
    permissions: [],
  }));
}
