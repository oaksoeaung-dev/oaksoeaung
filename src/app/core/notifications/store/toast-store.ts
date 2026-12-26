import { computed, DOCUMENT, inject, Service, signal } from '@angular/core';
import { ToastPosition } from '@ngxpert/hot-toast';

@Service()
export class ToastStore {
  private readonly document = inject(DOCUMENT);
  private readonly hovering = signal(0);
  private readonly focusing = signal(0);
  private readonly hidden = signal(this.document.hidden);
  private readonly stacks = signal<Partial<Record<ToastPosition, number[]>>>({});
  private nextId = 0;

  readonly expanded = computed(() => this.hovering() > 0);
  readonly paused = computed(() => this.hovering() > 0 || this.focusing() > 0 || this.hidden());

  constructor() {
    this.document.addEventListener('visibilitychange', () =>
      this.hidden.set(this.document.hidden),
    );
  }

  hover(active: boolean): void {
    this.hovering.update((count) => Math.max(0, count + (active ? 1 : -1)));
  }

  focus(active: boolean): void {
    this.focusing.update((count) => Math.max(0, count + (active ? 1 : -1)));
  }

  join(position: ToastPosition): number {
    const id = this.nextId++;
    this.stacks.update((stacks) => ({ ...stacks, [position]: [...(stacks[position] ?? []), id] }));
    return id;
  }

  quit(position: ToastPosition, id: number): void {
    this.stacks.update((stacks) => ({
      ...stacks,
      [position]: (stacks[position] ?? []).filter((entry) => entry !== id),
    }));
  }

  size(position: ToastPosition): number {
    return (this.stacks()[position] ?? []).length;
  }

  depth(position: ToastPosition, id: number): number {
    const stack = this.stacks()[position] ?? [];
    const index = stack.indexOf(id);
    return index < 0 ? 0 : stack.length - 1 - index;
  }
}
