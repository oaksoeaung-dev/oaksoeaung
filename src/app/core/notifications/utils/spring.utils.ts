export interface Spring {
  stiffness: number;
  damping: number;
  mass: number;
}

const BASE_STIFFNESS = 200;
const STIFFNESS_PER_BOUNCE = 437.5;
const BASE_DAMPING = 24;
const DAMPING_PER_BOUNCE = 20;
const BASE_MASS = 0.7;
const MAX_FRAME_SECONDS = 0.064;
const STEP_SECONDS = 1 / 240;
const REST_DISTANCE = 0.001;
const REST_VELOCITY = 0.01;

export function springFor(bounce: number, duration: number, baseDuration: number): Spring {
  return {
    stiffness: BASE_STIFFNESS + bounce * STIFFNESS_PER_BOUNCE,
    damping: BASE_DAMPING - bounce * DAMPING_PER_BOUNCE,
    mass: BASE_MASS * (duration / baseDuration),
  };
}

export function animateSpring(
  from: number,
  to: number,
  spring: Spring,
  update: (value: number) => void,
  done?: () => void,
): () => void {
  const distance = Math.abs(to - from) || 1;
  let value = from;
  let velocity = 0;
  let last = performance.now();
  let frame = 0;

  const step = (now: number): void => {
    let elapsed = Math.min((now - last) / 1000, MAX_FRAME_SECONDS);
    last = now;
    while (elapsed > 0) {
      const delta = Math.min(elapsed, STEP_SECONDS);
      const force = -spring.stiffness * (value - to) - spring.damping * velocity;
      velocity += (force / spring.mass) * delta;
      value += velocity * delta;
      elapsed -= delta;
    }
    const resting =
      Math.abs(value - to) < REST_DISTANCE * distance &&
      Math.abs(velocity) < REST_VELOCITY * distance;
    if (resting) {
      update(to);
      done?.();
      return;
    }
    update(value);
    frame = requestAnimationFrame(step);
  };

  frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
}
