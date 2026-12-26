export type TypeEmphasis = 'medium' | 'bold';

export interface TypeStyle {
  name: string;
  className: string;
  token: string;
  brand: boolean;
  emphasis: TypeEmphasis;
}

export interface TypeRole {
  name: string;
  description: string;
  styles: TypeStyle[];
}

export interface TypeMetrics {
  size: string;
  lineHeight: string;
  weight: string;
  emphasizedWeight: string;
  tracking: string;
}

export interface UsageRow {
  plan: string;
  seats: number;
  storage: number;
  price: string;
}

export interface Shortcut {
  keys: string[];
  action: string;
}
