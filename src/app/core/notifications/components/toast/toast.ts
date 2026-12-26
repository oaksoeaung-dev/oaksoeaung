import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { HugeiconsIconComponent, IconSvgObject } from '@hugeicons/angular';
import {
  Alert02Icon,
  Cancel01Icon,
  CancelCircleIcon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
} from '@hugeicons/core-free-icons';
import { HotToastRef } from '@ngxpert/hot-toast';
import { ToastAction, ToastData, ToastType } from '../../models/toast.model';
import { ToastStore } from '../../store/toast-store';
import { animateSpring, Spring, springFor } from '../../utils/spring.utils';
import { toastShapePath } from '../../utils/toast-shape.utils';

const ICONS: Partial<Record<ToastType, IconSvgObject>> = {
  success: CheckmarkCircle02Icon,
  error: CancelCircleIcon,
  warning: Alert02Icon,
  info: InformationCircleIcon,
};

const BOUNCE = 0.4;
const EXPAND_SECONDS = 0.6;
const COLLAPSE_SECONDS = 0.9;
const RESIZE_SECONDS = 0.5;
const EXPAND_SPRING = springFor(BOUNCE, EXPAND_SECONDS, EXPAND_SECONDS);
const COLLAPSE_SPRING = springFor(BOUNCE, COLLAPSE_SECONDS, COLLAPSE_SECONDS);
const RESIZE_SPRING = springFor(BOUNCE, RESIZE_SECONDS, EXPAND_SECONDS);

const SQUISH_DELAY = 45;
const EXPAND_DELAY = 330;
const EXPAND_SQUISH_DELAY = 80;
const BODY_FADE = 120;
const CLOSE_DELAY = 300;
const SQUISH_X = 0.06;
const SQUISH_Y = 0.12;
const OPEN_AT = 0.5;

const DEFAULT_DURATION = 4000;
const ERROR_DURATION = 6000;

const BODY_MIN_WIDTH = 320;
const BODY_EXTRA_WIDTH = 64;
const VIEWPORT_MARGIN = 32;
const DEPTH_SCALE_STEP = 0.05;
const MAX_DEPTH = 2;
const STACK_STEP = 9;
const HOVER_SURFACE = '.hot-toast-bar-base-wrapper';

let nextId = 0;

@Component({
  host: {
    '[attr.data-type]': 'content().type',
    '[class.is-end]': 'end',
    '[class.is-center]': 'centered',
    '[class.is-top]': 'top',
    '[class.is-open]': 'open()',
    '[class.is-paused]': 'paused()',
    '[class.is-closed]': 'closed()',
    '[class.is-buried]': 'buried()',
    '[attr.inert]': 'buried() ? "" : null',
    '[style.--osa-toast-frame-width]': 'frameWidth()',
    '[style.--osa-toast-scale-x]': 'scaleX()',
    '[style.--osa-toast-scale-y]': 'scaleY()',
    '[style.--osa-toast-depth-scale]': 'depthScale()',
    '[style.--osa-toast-stack-shift]': 'stackShift()',
    '[style.display]': 'skipped ? "none" : null',
    '(focusin)': 'setFocused(true)',
    '(focusout)': 'setFocused(false)',
    '(keydown.escape)': 'dismiss()',
    '(window:resize)': 'fitViewport()',
  },
  imports: [HugeiconsIconComponent],
  selector: 'app-toast',
  styleUrl: './toast.scss',
  templateUrl: './toast.html',
})
export class Toast {
  private readonly ref = inject<HotToastRef<ToastData>>(HotToastRef);
  private readonly store = inject(ToastStore);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly data = this.ref.data;
  private readonly reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  protected readonly content = this.data.content;
  protected readonly persistent = this.data.persistent;
  protected readonly skipped = this.data.dismissed();
  protected readonly end = this.data.position.endsWith('right');
  protected readonly centered = this.data.position.endsWith('center');
  protected readonly top = this.data.position.startsWith('top');
  protected readonly closeIcon = Cancel01Icon;
  protected readonly gradientId = `app-toast-sheen-${nextId++}`;
  protected readonly gradientFill = `url(#${this.gradientId})`;

  protected readonly icon = computed(() => ICONS[this.content().type]);
  protected readonly hasBody = computed(() => {
    const content = this.content();
    return !!(content.description || content.action);
  });
  protected readonly timed = computed(() => !this.persistent && this.content().type !== 'loading');
  private readonly duration = computed(
    () =>
      this.data.duration ?? (this.content().type === 'error' ? ERROR_DURATION : DEFAULT_DURATION),
  );

  private readonly header = viewChild.required<ElementRef<HTMLElement>>('header');
  private readonly body = viewChild<ElementRef<HTMLElement>>('body');
  private readonly bar = viewChild<ElementRef<HTMLElement>>('bar');

  private readonly measuredPill = signal(0);
  private readonly pillWidth = signal(0);
  private readonly pillHeight = signal(0);
  private readonly bodyHeight = signal(0);
  private readonly progress = signal(0);
  private readonly viewportWidth = signal(innerWidth);
  protected readonly open = signal(false);
  protected readonly closed = signal(false);
  protected readonly paused = this.store.paused;
  private readonly stackId = this.store.join(this.data.position);
  private readonly depth = computed(() => this.store.depth(this.data.position, this.stackId));
  protected readonly buried = computed(() => !this.store.expanded() && this.depth() > MAX_DEPTH);
  private readonly halted = computed(() => this.paused() || this.buried());
  protected readonly depthScale = computed(() =>
    this.store.expanded() ? 1 : 1 - DEPTH_SCALE_STEP * Math.min(MAX_DEPTH, this.depth()),
  );
  protected readonly stackShift = computed(() => {
    const hidden = this.store.size(this.data.position) - MAX_DEPTH - 1;
    if (this.store.expanded() || hidden <= 0) {
      return null;
    }
    return `${hidden * STACK_STEP * (this.top ? -1 : 1)}px`;
  });
  protected readonly scaleX = signal(1);
  protected readonly scaleY = signal(1);

  private readonly bodyWidth = computed(() =>
    Math.min(
      Math.max(BODY_MIN_WIDTH, this.measuredPill() + BODY_EXTRA_WIDTH),
      this.viewportWidth() - VIEWPORT_MARGIN,
    ),
  );
  protected readonly frameWidth = computed(() => (this.hasBody() ? `${this.bodyWidth()}px` : null));
  protected readonly shapeWidth = computed(() =>
    this.hasBody() ? this.bodyWidth() : this.measuredPill(),
  );
  protected readonly shapeHeight = computed(
    () => this.pillHeight() + (this.hasBody() ? this.bodyHeight() : 0),
  );
  protected readonly path = computed(() => {
    if (this.hasBody()) {
      return toastShapePath(
        this.pillWidth(),
        this.pillHeight(),
        this.bodyWidth(),
        this.shapeHeight(),
        this.progress(),
        this.centered,
      );
    }
    const width = this.centered ? this.measuredPill() : this.pillWidth();
    return toastShapePath(this.pillWidth(), this.pillHeight(), width, 0, 0, this.centered);
  });

  private started = false;
  private leaving = false;
  private hovered = false;
  private focused = false;
  private remaining: number | null = null;
  private timerStart = 0;
  private closeTimer?: ReturnType<typeof setTimeout>;
  private readonly timers = new Set<ReturnType<typeof setTimeout>>();
  private cancelMorph?: () => void;
  private cancelSquish?: () => void;
  private cancelResize?: () => void;
  private barAnimation?: Animation;

  constructor() {
    const observer = new ResizeObserver(() => this.measure());

    effect(() => {
      observer.observe(this.header().nativeElement);
      const body = this.body()?.nativeElement;
      if (body) {
        observer.observe(body);
      }
    });

    effect(() => {
      if (this.data.dismissed()) {
        untracked(() => this.close(false));
      }
    });

    effect(() => {
      this.content();
      if (this.started && !this.closed()) {
        untracked(() => this.settle(true));
      }
    });

    effect(() => {
      const halted = this.halted();
      untracked(() => {
        if (!halted) {
          this.startTimer();
        } else if (this.leaving) {
          this.revive();
        } else {
          this.pauseTimer();
        }
      });
    });

    effect(() => {
      const bar = this.bar()?.nativeElement;
      const duration = this.duration();
      untracked(() => {
        this.barAnimation?.cancel();
        this.barAnimation = bar?.animate(
          { scale: ['1 1', '0 1'] },
          { delay: EXPAND_DELAY, duration, fill: 'both' },
        );
        this.syncBar();
      });
    });

    const enter = (): void => this.setHovered(true);
    const leave = (): void => this.setHovered(false);
    let surface: HTMLElement | undefined;
    afterNextRender(() => {
      surface = this.element.closest<HTMLElement>(HOVER_SURFACE) ?? this.element;
      surface.addEventListener('mouseenter', enter);
      surface.addEventListener('mouseleave', leave);
      if (this.closed()) {
        this.close(false);
      }
    });

    inject(DestroyRef).onDestroy(() => {
      observer.disconnect();
      surface?.removeEventListener('mouseenter', enter);
      surface?.removeEventListener('mouseleave', leave);
      this.release();
      this.cancelMorph?.();
      this.cancelSquish?.();
      this.cancelResize?.();
      this.barAnimation?.cancel();
    });
  }

  private setHovered(hovered: boolean): void {
    if (hovered !== this.hovered && !(hovered && this.closed())) {
      this.hovered = hovered;
      this.store.hover(hovered);
    }
  }

  protected setFocused(focused: boolean): void {
    if (focused !== this.focused && !(focused && this.closed())) {
      this.focused = focused;
      this.store.focus(focused);
    }
  }

  protected fitViewport(): void {
    this.viewportWidth.set(innerWidth);
  }

  protected runAction(action: ToastAction): void {
    if (this.closed()) {
      return;
    }
    try {
      action.run();
    } finally {
      this.close(true);
    }
  }

  protected dismiss(): void {
    this.close(false);
  }

  private measure(): void {
    const header = this.header().nativeElement;
    this.pillHeight.set(header.offsetHeight);
    this.bodyHeight.set(this.body()?.nativeElement.offsetHeight ?? 0);

    const width = header.offsetWidth;
    if (width === 0 || width === this.measuredPill()) {
      return;
    }
    this.measuredPill.set(width);

    if (!this.started) {
      this.started = true;
      this.pillWidth.set(width);
      if (!this.closed()) {
        this.settle(false);
        this.later(SQUISH_DELAY, () => this.squish());
      }
      return;
    }

    this.cancelResize?.();
    this.cancelResize = this.spring(this.pillWidth(), width, RESIZE_SPRING, (value) =>
      this.pillWidth.set(value),
    );
  }

  private settle(changed: boolean): void {
    this.clearTimers();
    this.leaving = false;
    if (changed) {
      this.squish();
    }
    let delay = 0;
    if (!this.hasBody()) {
      this.cancelMorph?.();
      this.open.set(false);
      this.progress.set(0);
    } else if (!this.open()) {
      if (this.progress() > 0) {
        this.expand();
      } else {
        delay = EXPAND_DELAY;
        this.later(delay, () => this.expand());
      }
    }
    this.remaining = this.timed() ? this.duration() + delay : null;
    this.startTimer();
  }

  private expand(): void {
    this.cancelMorph?.();
    this.cancelMorph = this.spring(this.progress(), 1, EXPAND_SPRING, (value) => {
      this.progress.set(value);
      if (value >= OPEN_AT) {
        this.open.set(true);
      }
    });
    this.later(EXPAND_SQUISH_DELAY, () => this.squish());
  }

  private finish(): void {
    this.cancelMorph?.();
    if (!this.hasBody() || this.progress() <= 0) {
      this.leave();
      return;
    }
    this.leaving = true;
    this.open.set(false);
    this.later(BODY_FADE, () => {
      this.squish();
      this.cancelMorph = this.spring(
        this.progress(),
        0,
        COLLAPSE_SPRING,
        (value) => this.progress.set(value),
        () => this.later(CLOSE_DELAY, () => this.leave()),
      );
    });
  }

  private squish(): void {
    if (this.reducedMotion) {
      return;
    }
    this.cancelSquish?.();
    this.cancelSquish = animateSpring(
      0,
      1,
      EXPAND_SPRING,
      (value) => {
        const intensity = Math.sin(value * Math.PI);
        this.scaleX.set(1 + SQUISH_X * intensity);
        this.scaleY.set(1 - SQUISH_Y * intensity);
      },
      () => {
        this.scaleX.set(1);
        this.scaleY.set(1);
      },
    );
  }

  private spring(
    from: number,
    to: number,
    spring: Spring,
    update: (value: number) => void,
    done?: () => void,
  ): () => void {
    if (this.reducedMotion) {
      update(to);
      done?.();
      return () => undefined;
    }
    return animateSpring(from, to, spring, update, done);
  }

  private leave(): void {
    if (this.halted()) {
      this.revive();
    } else {
      this.close(false);
    }
  }

  private revive(): void {
    this.clearTimers();
    this.leaving = false;
    this.remaining = this.duration();
    if (this.hasBody()) {
      this.expand();
    }
    this.startTimer();
  }

  private release(): void {
    if (this.closed()) {
      return;
    }
    this.closed.set(true);
    this.leaving = false;
    this.clearTimers();
    this.barAnimation?.pause();
    this.setHovered(false);
    this.setFocused(false);
    this.store.quit(this.data.position, this.stackId);
  }

  private close(dismissedByAction: boolean): void {
    this.release();
    this.ref.close({ dismissedByAction });
  }

  private pauseTimer(): void {
    if (this.closeTimer === undefined || this.remaining === null) {
      return;
    }
    clearTimeout(this.closeTimer);
    this.closeTimer = undefined;
    this.remaining = Math.max(0, this.remaining - (performance.now() - this.timerStart));
    this.syncBar();
  }

  private startTimer(): void {
    if (this.closed()) {
      return;
    }
    if (this.remaining !== null && !this.halted() && this.closeTimer === undefined) {
      this.timerStart = performance.now();
      this.closeTimer = setTimeout(() => {
        this.closeTimer = undefined;
        this.remaining = null;
        this.syncBar();
        this.finish();
      }, this.remaining);
    }
    this.syncBar();
  }

  private syncBar(): void {
    const animation = this.barAnimation;
    if (!animation) {
      return;
    }
    const running = this.closeTimer !== undefined;
    const elapsed = running ? performance.now() - this.timerStart : 0;
    const left = this.remaining === null ? 0 : Math.max(0, this.remaining - elapsed);
    animation.currentTime = Math.max(0, EXPAND_DELAY + this.duration() - left);
    if (running && left > 0) {
      animation.play();
    } else {
      animation.pause();
    }
  }

  private later(delay: number, run: () => void): void {
    const timer = setTimeout(() => {
      this.timers.delete(timer);
      run();
    }, delay);
    this.timers.add(timer);
  }

  private clearTimers(): void {
    for (const timer of this.timers) {
      clearTimeout(timer);
    }
    this.timers.clear();
    if (this.closeTimer !== undefined) {
      clearTimeout(this.closeTimer);
      this.closeTimer = undefined;
    }
  }
}
