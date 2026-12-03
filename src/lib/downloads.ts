/**
 * Client video downloads.
 *
 * The site is a static export (no server), so files are linked directly from
 * wherever they are hosted. Two things matter for a good experience:
 *
 * 1. Direct file URLs (…/clip.mp4) can carry the `download` attribute. That
 *    only forces a save for same-origin files or hosts that send
 *    `Content-Disposition: attachment`; other hosts may play the file instead.
 * 2. Share/page URLs (Vimeo, Google Drive, Dropbox) cannot be forced, so they
 *    open in a new tab and the client saves from there.
 */

import { ClientGallery, Clip } from '@/types';

const DIRECT_FILE_RE = /\.(mp4|m4v|mov|webm|mkv|avi|zip|rar|7z|m4a|mp3|wav|jpe?g|png)(\?|#|$)/i;

/** True when the URL looks like a file rather than a web page. */
export function isDirectFileUrl(url: string): boolean {
  return DIRECT_FILE_RE.test(url.trim());
}

/** True when the URL is served from the site's own origin (e.g. /videos/x.mp4). */
export function isSameOriginUrl(url: string): boolean {
  if (typeof window === 'undefined') return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) return true;
  try {
    return new URL(trimmed, window.location.href).origin === window.location.origin;
  } catch {
    return false;
  }
}

/** Best-effort filename from a URL, falling back to a supplied title. */
export function suggestFilename(url: string, fallbackTitle?: string): string {
  try {
    const parsed = new URL(url, typeof window === 'undefined' ? 'https://example.com' : window.location.href);
    const base = decodeURIComponent(parsed.pathname.split('/').filter(Boolean).pop() ?? '');
    if (base && base.includes('.')) return base;
  } catch {
    /* ignore malformed URLs */
  }
  if (!fallbackTitle) return '';
  const safe = fallbackTitle.trim().replace(/[\\/:*?"<>|]+/g, '-').replace(/\s+/g, '-');
  return safe ? `${safe}.mp4` : '';
}

/** Props for rendering a download control as a real anchor (right-click friendly). */
export function downloadAnchorProps(url: string, filename?: string) {
  const direct = isDirectFileUrl(url);
  const sameOrigin = isSameOriginUrl(url);
  return {
    href: url,
    rel: 'noopener noreferrer',
    // Same-origin files download in place; everything else opens a tab so the
    // browser (or host) decides whether to save or play.
    ...(direct && sameOrigin ? {} : { target: '_blank' }),
    ...(direct ? { download: filename || suggestFilename(url) } : {}),
  };
}

/** Kick off one download. Returns false when there was nothing to fetch. */
export function startDownload(url: string | undefined, filename?: string): boolean {
  if (!url || typeof document === 'undefined') return false;

  const anchor = document.createElement('a');
  Object.assign(anchor, downloadAnchorProps(url, filename));
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  return true;
}

export interface BulkDownloadResult {
  /** Number of downloads that were started. */
  started: number;
  /** Clips that have no downloadUrl and were skipped. */
  missing: number;
  /** Short, human-readable status message for the UI. */
  message: string;
}

/** Stagger so browsers treat this as a multi-file download, not a pop-up storm. */
const STAGGER_MS = 800;

/**
 * Download a whole gallery: the prepared ZIP when there is one, otherwise every
 * clip that has a downloadUrl, one after another.
 */
export function downloadGallery(gallery: ClientGallery): BulkDownloadResult {
  const clips: Clip[] = gallery.clips ?? [];
  const downloadable = clips.filter((clip) => !!clip.downloadUrl);
  const missing = clips.length - downloadable.length;

  if (gallery.downloadAllUrl) {
    startDownload(gallery.downloadAllUrl, suggestFilename(gallery.downloadAllUrl, gallery.title));
    return {
      started: 1,
      missing,
      message: 'Your download has started. Nothing happening? Allow pop-ups for this site and try again.',
    };
  }

  if (downloadable.length === 0) {
    return {
      started: 0,
      missing,
      message: 'Download links are not available for this gallery yet. Please contact your photographer.',
    };
  }

  downloadable.forEach((clip, index) => {
    window.setTimeout(
      () => startDownload(clip.downloadUrl, clip.downloadFilename || suggestFilename(clip.downloadUrl!, clip.title)),
      index * STAGGER_MS
    );
  });

  return {
    started: downloadable.length,
    missing,
    message: `Starting ${downloadable.length} download${downloadable.length === 1 ? '' : 's'}… Your browser may ask to allow multiple files — please accept.${
      missing > 0 ? ` ${missing} clip${missing === 1 ? '' : 's'} ha${missing === 1 ? 's' : 've'} no download link yet.` : ''
    }`,
  };
}
