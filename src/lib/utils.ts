
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatTimecode(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '0:00';
  const seconds = Math.floor(totalSeconds % 60);
  const minutes = Math.floor((totalSeconds / 60) % 60);
  const hours = Math.floor(totalSeconds / 3600);
  const pad = (n: number) => String(n).padStart(2, '0');
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`;
}

export function isGalleryAuthenticated(slug: string): boolean {
  if (typeof window === 'undefined') return false;
  const key = `gallery_auth_${slug}`;
  return sessionStorage.getItem(key) === 'true';
}

export function setGalleryAuthenticated(slug: string): void {
  if (typeof window === 'undefined') return;
  const key = `gallery_auth_${slug}`;
  sessionStorage.setItem(key, 'true');
}

export function clearGalleryAuth(slug: string): void {
  if (typeof window === 'undefined') return;
  const key = `gallery_auth_${slug}`;
  sessionStorage.removeItem(key);
}
