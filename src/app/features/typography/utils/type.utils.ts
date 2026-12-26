import { TypeEmphasis, TypeMetrics, TypeStyle } from '../models/typography.model';

const EMPHASIS_CLASSES: Record<TypeEmphasis, string> = {
  medium: 'font-medium',
  bold: 'font-bold',
};

const EMPHASIS_TOKENS: Record<TypeEmphasis, string> = {
  medium: '--mat-sys-label-large-weight',
  bold: '--mat-sys-label-large-weight-prominent',
};

function toPixels(value: string, rootSize: number, precision = 10): string {
  if (!value.endsWith('rem')) {
    return value;
  }
  return `${Math.round(parseFloat(value) * rootSize * precision) / precision}px`;
}

export function emphasisClass(emphasis: TypeEmphasis): string {
  return EMPHASIS_CLASSES[emphasis];
}

export function readTypeMetrics(root: HTMLElement, style: TypeStyle): TypeMetrics {
  const styles = root.ownerDocument.defaultView?.getComputedStyle(root);
  const rootSize = parseFloat(styles?.fontSize ?? '') || 16;
  const read = (name: string) => styles?.getPropertyValue(name).trim() ?? '';
  return {
    size: toPixels(read(`${style.token}-size`), rootSize),
    lineHeight: toPixels(read(`${style.token}-line-height`), rootSize),
    weight: read(`${style.token}-weight`),
    emphasizedWeight: read(EMPHASIS_TOKENS[style.emphasis]),
    tracking: toPixels(read(`${style.token}-tracking`), rootSize, 100),
  };
}
