const TAB_STOPS =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function isTabLeaving(container: HTMLElement, event: KeyboardEvent): boolean {
  const stops = [...container.querySelectorAll<HTMLElement>(TAB_STOPS)];
  const edge = event.shiftKey ? stops[0] : stops[stops.length - 1];
  return event.target === edge;
}
