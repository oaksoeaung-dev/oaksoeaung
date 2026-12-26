export interface ColorRole {
  name: string;
  token: string;
}

export type ColorPart = 'fill' | 'content' | 'border';

export interface ColorSwatchSpec {
  title: string;
  fill: ColorRole;
  content?: ColorRole;
  border?: ColorRole;
  listed: ColorPart[];
  usage: string;
  areas: string[];
}

export interface ColorGroup {
  title: string;
  description: string;
  swatches: ColorSwatchSpec[];
}

export interface StateLayer {
  name: string;
  utility: string;
  token: string;
}
