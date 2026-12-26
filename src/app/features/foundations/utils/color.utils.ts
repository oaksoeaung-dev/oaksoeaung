function toHex(channel: number): string {
  return Math.round(Math.min(Math.max(channel, 0), 255))
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();
}

export function describeColor(value: string): string {
  const fromColorFunction = value.startsWith('color(srgb');
  if (!fromColorFunction && !value.startsWith('rgb')) {
    return value;
  }
  const numbers = (value.match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number);
  if (numbers.length < 3) {
    return value;
  }
  const scale = fromColorFunction ? 255 : 1;
  const hex = `#${numbers
    .slice(0, 3)
    .map((channel) => toHex(channel * scale))
    .join('')}`;
  const alpha = numbers[3] ?? 1;
  return alpha < 1 ? `${hex} at ${Math.round(alpha * 100)}%` : hex;
}

export function resolveColor(probe: HTMLElement, token: string): string {
  probe.style.setProperty('color', `var(${token})`);
  const computed = probe.ownerDocument.defaultView?.getComputedStyle(probe).color ?? '';
  return describeColor(computed);
}
