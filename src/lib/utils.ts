/**
 * Utility functions for the drone portfolio
 */

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Check if a client gallery has been authenticated in session storage */
export function isGalleryAuthenticated(slug: string): boolean {
  if (typeof window === 'undefined') return false;
  const key = `gallery_auth_${slug}`;
  return sessionStorage.getItem(key) === 'true';
}

/** Mark a client gallery as authenticated in session storage */
export function setGalleryAuthenticated(slug: string): void {
  if (typeof window === 'undefined') return;
  const key = `gallery_auth_${slug}`;
  sessionStorage.setItem(key, 'true');
}

/** Clear gallery authentication */
export function clearGalleryAuth(slug: string): void {
  if (typeof window === 'undefined') return;
  const key = `gallery_auth_${slug}`;
  sessionStorage.removeItem(key);
}
