/**
 * Door-specific utility functions for Web Development.
 * Isolated to this feature.
 */

export function formatTagList(tags: string[]): string[] {
  return tags.map((t) => t.trim());
}

export function getDomainFromUrl(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace('www.', '');
  } catch {
    return url;
  }
}

