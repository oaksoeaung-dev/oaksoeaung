export interface TypeStyle {
  name: string;
  className: string;
  brand: boolean;
  size: number;
  lineHeight: number;
  weight: number;
  tracking: number;
  emphasizedClass: string;
  emphasizedWeight: number;
}

export interface TypeRole {
  name: string;
  description: string;
  styles: TypeStyle[];
}
