import { SpringConfig } from '@/types';

export interface SpringController {
  set: (targetValue: number) => void;
  snap: (targetValue: number) => void;
  get: () => number;
  stop: () => void;
}

export function createSpring(
  config: SpringConfig,
  onUpdate: (value: number) => void
): SpringController {
  const tension = config.tension;
  const friction = config.friction;
  const mass = config.mass ?? 1;

  let current = 0;
  let target = 0;
  let velocity = 0;
  let running = false;
  let lastTime = 0;

  function step(now: number) {
    if (!running) return;
    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.064);
    lastTime = now;

    const force = -tension * (current - target);
    const damping = -friction * velocity;
    const acceleration = (force + damping) / mass;

    velocity += acceleration * dt;
    current += velocity * dt;

    onUpdate(current);

    if (Math.abs(velocity) < 0.001 && Math.abs(current - target) < 0.001) {
      current = target;
      velocity = 0;
      running = false;
      onUpdate(current);
      return;
    }

    requestAnimationFrame(step);
  }

  return {
    set(targetVal: number) {
      target = targetVal;
      if (!running) {
        running = true;
        lastTime = 0;
        requestAnimationFrame(step);
      }
    },
    snap(targetVal: number) {
      target = targetVal;
      current = targetVal;
      velocity = 0;
      running = false;
      onUpdate(current);
    },
    get() {
      return current;
    },
    stop() {
      running = false;
    },
  };
}
