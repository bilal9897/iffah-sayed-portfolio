export interface VerletPoint {
  x: number;
  y: number;
  px: number;
  py: number;
  w: number;
}

export interface VerletRopeOptions {
  segments?: number;
  gravity?: number;
  iterations?: number;
  damping?: number;
  dragDamping?: number;
}

export class VerletRope {
  public points: VerletPoint[] = [];
  public segments: number;
  public gravity: number;
  public iterations: number;
  public damping: number;
  public dragDamping: number;
  public segLength: number = 10;
  public anchorX: number = 0;
  public anchorY: number = 0;
  public ext: number = 0;
  public extV: number = 0;
  public armed: boolean = true;
  public grab: number = -1;
  public target: { x: number; y: number } | null = null;
  private time: number = 0;

  constructor(options: VerletRopeOptions = {}) {
    this.segments = options.segments ?? 26;
    this.gravity = options.gravity ?? 4600;
    this.iterations = options.iterations ?? 16;
    this.damping = options.damping ?? 0.9875;
    this.dragDamping = options.dragDamping ?? 0.992;
  }

  public init(anchorX: number, startY: number, totalLength: number): void {
    this.anchorX = anchorX;
    this.anchorY = startY;
    this.segLength = totalLength / this.segments;
    this.points = [];

    for (let i = 0; i <= this.segments; i++) {
      const x = anchorX;
      const y = startY + i * this.segLength;
      this.points.push({
        x,
        y,
        px: x,
        py: y,
        w: i === 0 ? 0 : i === this.segments ? 0.28 : 1,
      });
    }
  }

  public setAnchorX(newAx: number): void {
    const dx = newAx - this.anchorX;
    this.anchorX = newAx;
    for (const p of this.points) {
      p.x += dx;
      p.px += dx;
    }
  }

  public step(
    dt: number,
    hiddenOffset: number,
    extMax: number,
    reducedMotion: boolean,
    onToggle?: () => void
  ): void {
    this.time += dt;

    // Anchor spring physics when not grabbed
    if (this.grab < 0) {
      const K = 760;
      const C = 21;
      this.extV += (-K * this.ext - C * this.extV) * dt;
      this.ext += this.extV * dt;
    }

    if (this.ext > extMax * 0.8 && this.armed) {
      this.armed = false;
      onToggle?.();
    }
    if (this.ext < extMax * 0.22) {
      this.armed = true;
    }

    if (!this.points.length) return;

    // Fixed anchor
    const a = this.points[0];
    a.x = a.px = this.anchorX;
    a.y = a.py = -hiddenOffset + this.ext;

    const wind = reducedMotion
      ? 0
      : Math.sin(this.time * 0.63) * 16 + Math.sin(this.time * 1.71 + 1.3) * 7;
    const damp = this.grab >= 0 ? this.dragDamping : this.damping;

    // Verlet integration
    for (let i = 1; i <= this.segments; i++) {
      if (i === this.grab) continue;
      const p = this.points[i];
      const vx = (p.x - p.px) * damp;
      const vy = (p.y - p.py) * damp;
      p.px = p.x;
      p.py = p.y;
      p.x += vx + wind * dt * dt * (i / this.segments);
      p.y += vy + this.gravity * dt * dt;
    }

    if (this.grab >= 0 && this.target) {
      const g = this.points[this.grab];
      g.px = g.x;
      g.py = g.y;
      g.x = this.target.x;
      g.y = this.target.y;
    }

    // Constraint relaxation pass
    for (let k = 0; k < this.iterations; k++) {
      for (let i = 0; i < this.segments; i++) {
        const p1 = this.points[i];
        const p2 = this.points[i + 1];
        const w1 = i === this.grab ? 0 : p1.w;
        const w2 = i + 1 === this.grab ? 0 : p2.w;
        const sw = w1 + w2;
        if (!sw) continue;

        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const d = Math.hypot(dx, dy) || 1e-6;
        const diff = (d - this.segLength) / d / sw;

        p1.x += dx * diff * w1;
        p1.y += dy * diff * w1;
        p2.x -= dx * diff * w2;
        p2.y -= dy * diff * w2;
      }
    }
  }

  public tug(extMax: number): void {
    this.extV = extMax * 44;
    if (this.points.length > this.segments) {
      this.points[this.segments].px = this.points[this.segments].x + 1.5;
    }
  }
}
