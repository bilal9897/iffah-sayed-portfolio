export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(' ');
}

export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

const UAE_TZ = 'Asia/Dubai';

export function formatTime(d: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: UAE_TZ,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
      .format(d)
      .replace(' ', '')
      .toLowerCase();
  } catch {
    const h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    const period = h < 12 ? 'am' : 'pm';
    return `${h % 12 || 12}:${m}${period}`;
  }
}

export function formatDate(d: Date = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: UAE_TZ,
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).formatToParts(d);
    const day = parts.find((p) => p.type === 'day')?.value || '';
    const month = parts.find((p) => p.type === 'month')?.value || '';
    const year = parts.find((p) => p.type === 'year')?.value || '';
    return `${day} ${month}, ${year}`;
  } catch {
    return d.toDateString();
  }
}

export function formatShortDate(d: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: UAE_TZ,
      day: 'numeric',
      month: 'short',
    }).format(d);
  } catch {
    return d.toDateString();
  }
}

export function getLuminance(rgb: [number, number, number]): number {
  return (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
}

export function scrollToSection(id: string): void {
  if (typeof window === 'undefined') return;
  const target = document.getElementById(id.replace(/^#/, ''));
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
    try {
      window.history.pushState(null, '', `#${id.replace(/^#/, '')}`);
    } catch (_) {}
  }
}
