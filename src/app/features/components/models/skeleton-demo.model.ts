import { IconSvgObject } from '@hugeicons/angular';
import { BadgeVariant } from '../../../shared/components/badge/badge';

export interface Report {
  icon: IconSvgObject;
  title: string;
  summary: string;
  status: string;
  variant: BadgeVariant;
}

export interface Teammate {
  initials: string;
  name: string;
  email: string;
  role: string;
}
