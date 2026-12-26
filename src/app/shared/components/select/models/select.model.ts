import { IconSvgObject } from '@hugeicons/angular';

export interface SelectTemplateContext<T> {
  $implicit: T;
  selected: boolean;
  disabled: boolean;
}

export interface SelectFooterContext {
  $implicit: string;
  close: () => void;
}

export interface SelectGroupContext<G> {
  $implicit: G;
  label: string;
  count: number;
}

export interface SelectAction {
  id: string;
  label: string;
  icon: IconSvgObject;
  disabled?: boolean;
}

export type SelectActions =
  readonly [] | readonly [SelectAction] | readonly [SelectAction, SelectAction];
