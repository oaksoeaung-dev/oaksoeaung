type ArrayItem<T> = { [K in keyof T]: T[K] extends readonly (infer U)[] ? U : never }[keyof T];

export type OptionKey<T> = Extract<keyof T, string>;

export type GroupChildrenKey<T> = Extract<
  { [K in keyof T]: T[K] extends readonly unknown[] ? K : never }[keyof T],
  string
>;

export type SelectOptionKey<T> =
  OptionKey<T> | ([ArrayItem<T>] extends [never] ? never : OptionKey<ArrayItem<T>>);

export interface OptionGroup<T> {
  label: string;
  options: readonly T[];
  source: unknown;
}

function readKey(option: unknown, key?: string): unknown {
  return key && typeof option === 'object' && option !== null
    ? (option as Record<string, unknown>)[key]
    : option;
}

export function getOptionLabel(option: unknown, key?: string): string {
  return String(readKey(option, key));
}

export function getOptionValue<V>(option: unknown, key?: string): V {
  return readKey(option, key) as V;
}

export function isOptionDisabled(option: unknown, key?: string): boolean {
  return key ? Boolean(readKey(option, key)) : false;
}

export function filterOptions<T>(
  options: readonly T[],
  query: string,
  label: (option: T) => string,
): readonly T[] {
  const normalized = query.trim().toLocaleLowerCase();
  return normalized
    ? options.filter((option) => label(option).toLocaleLowerCase().includes(normalized))
    : options;
}

export function groupOptions<T>(
  options: readonly unknown[],
  grouped: boolean,
  labelKey: string,
  childrenKey: string,
): OptionGroup<T>[] {
  if (!grouped) {
    return [{ label: '', options: options as readonly T[], source: null }];
  }
  return options.map((group) => ({
    source: group,
    label: getOptionLabel(group, labelKey),
    options: (readKey(group, childrenKey) as readonly T[] | undefined) ?? [],
  }));
}

export function filterGroups<T>(
  groups: readonly OptionGroup<T>[],
  query: string,
  label: (option: T) => string,
): OptionGroup<T>[] {
  return groups
    .map((group) => ({ ...group, options: filterOptions(group.options, query, label) }))
    .filter((group) => group.options.length > 0);
}

export function toValueList<V>(value: V | readonly V[] | null, multiple: boolean): readonly V[] {
  if (value === null) {
    return [];
  }
  return multiple && Array.isArray(value) ? (value as readonly V[]) : [value as V];
}
