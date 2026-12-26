import { TypeMetrics } from '../models/type-style.model';

function withPixels(value: string, rootSize: number): string {
  if (!value.endsWith('rem')) {
    return value;
  }
  const pixels = Math.round(parseFloat(value) * rootSize * 10) / 10;
  return `${pixels}px (${value})`;
}

export function readToken(root: HTMLElement, name: string): string {
  const styles = root.ownerDocument.defaultView?.getComputedStyle(root);
  return styles?.getPropertyValue(name).trim() ?? '';
}

export function readTypeMetrics(root: HTMLElement, token: string): TypeMetrics {
  const styles = root.ownerDocument.defaultView?.getComputedStyle(root);
  const rootSize = parseFloat(styles?.fontSize ?? '') || 16;
  return {
    size: withPixels(readToken(root, `${token}-size`), rootSize),
    lineHeight: withPixels(readToken(root, `${token}-line-height`), rootSize),
    weight: readToken(root, `${token}-weight`),
    tracking: readToken(root, `${token}-tracking`),
  };
}
