export type TypeFamily = 'Brand' | 'Plain';

export interface TypeStyle {
  name: string;
  token: string;
  utility: string;
  family: TypeFamily;
  sample: string;
  usage: string;
  compact: boolean;
}

export interface TypeRole {
  name: string;
  purpose: string;
  styles: TypeStyle[];
}

export interface TypeMetrics {
  size: string;
  lineHeight: string;
  weight: string;
  tracking: string;
}

export interface FontFamily {
  name: string;
  utility: string;
  token: string;
  usage: string;
}

export interface FontWeight {
  name: string;
  utility: string;
  token: string;
  usage: string;
}
