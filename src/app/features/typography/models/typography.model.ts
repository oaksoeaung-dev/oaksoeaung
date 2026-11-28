import { Type } from '@angular/core';

export type TypographySection = {
  id: string;
  title: string;
  summary: string;
  component: Type<unknown>;
};

export type TypeRole = {
  token: string;
  metrics: string;
  classes: string;
  sample: string;
};

export type TypeRoleGroup = {
  name: string;
  usage: string;
  roles: TypeRole[];
};

export type PlanUsage = {
  plan: string;
  seats: string;
  storage: string;
  price: string;
};
