const NECK = 14;
const MAX_CORNER = 16;
const CORNER_RATIO = 0.45;
const MIN_BODY_HEIGHT = 8;
const SIDE_THRESHOLD = 0.5;

function pillPath(left: number, width: number, height: number): string {
  const radius = height / 2;
  const right = left + width;
  return [
    `M ${left},${radius}`,
    `A ${radius},${radius} 0 0 1 ${left + radius},0`,
    `H ${right - radius}`,
    `A ${radius},${radius} 0 0 1 ${right},${radius}`,
    `A ${radius},${radius} 0 0 1 ${right - radius},${height}`,
    `H ${left + radius}`,
    `A ${radius},${radius} 0 0 1 ${left},${radius}`,
    'Z',
  ].join(' ');
}

export function toastShapePath(
  pillWidth: number,
  pillHeight: number,
  bodyWidth: number,
  totalHeight: number,
  progress: number,
  centered: boolean,
): string {
  const pill = Math.min(pillWidth, bodyWidth);
  const height = pillHeight + (totalHeight - pillHeight) * progress;
  const pillLeft = centered ? (bodyWidth - pill) / 2 : 0;
  if (progress <= 0 || height - pillHeight < MIN_BODY_HEIGHT) {
    return pillPath(pillLeft, pill, pillHeight);
  }

  const radius = pillHeight / 2;
  const width = pill + (bodyWidth - pill) * progress;
  const left = centered ? (bodyWidth - width) / 2 : 0;
  const right = left + width;
  const pillRight = pillLeft + pill;
  const curve = NECK * progress;
  const corner = Math.min(MAX_CORNER, (height - pillHeight) * CORNER_RATIO);
  const neckTop = pillHeight - curve;

  const commands = [
    `M ${pillLeft},${radius}`,
    `A ${radius},${radius} 0 0 1 ${pillLeft + radius},0`,
    `H ${pillRight - radius}`,
    `A ${radius},${radius} 0 0 1 ${pillRight},${radius}`,
    `L ${pillRight},${neckTop}`,
    `Q ${pillRight},${pillHeight} ${Math.min(pillRight + curve, right - corner)},${pillHeight}`,
    `H ${right - corner}`,
    `A ${corner},${corner} 0 0 1 ${right},${pillHeight + corner}`,
    `L ${right},${height - corner}`,
    `A ${corner},${corner} 0 0 1 ${right - corner},${height}`,
    `H ${left + corner}`,
    `A ${corner},${corner} 0 0 1 ${left},${height - corner}`,
  ];

  if (pillLeft - left > SIDE_THRESHOLD) {
    commands.push(
      `L ${left},${pillHeight + corner}`,
      `A ${corner},${corner} 0 0 1 ${left + corner},${pillHeight}`,
      `H ${Math.max(pillLeft - curve, left + corner)}`,
      `Q ${pillLeft},${pillHeight} ${pillLeft},${neckTop}`,
    );
  }

  commands.push('Z');
  return commands.join(' ');
}
