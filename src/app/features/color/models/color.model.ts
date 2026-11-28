import { Type } from '@angular/core';

export type ColorScheme = 'light' | 'dark';

export type ColorMisuse = {
  use: string;
  instead: string;
};

export type ColorSection = {
  id: string;
  title: string;
  rule: string;
  classes: string[];
  sample: string;
  misuses: ColorMisuse[];
  component: Type<unknown>;
};
