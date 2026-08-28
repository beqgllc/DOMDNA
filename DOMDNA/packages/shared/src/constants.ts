import { MediaType } from './enums';

/**
 * Shared numeric/string constants used across the DOMDNA monorepo.
 *
 * This module is the single source of truth for the literal values
 * below. Do not duplicate these numbers or strings elsewhere in the
 * codebase — import from here instead, so a change to a limit or a
 * filename only ever needs to happen in one place.
 *
 * FOUNDATION-tier: depends only on `./enums`, for the `MediaType`-keyed
 * export directory mapping. Holds only raw data — no typed
 * configuration shapes (see `./limits.ts` for that) and no behavior.
 */

// ---------------------------------------------------------------------------
// Usage limits
// ---------------------------------------------------------------------------

/**
 * Maximum number of pages a free-tier user may export, total. Not a
 * rolling window — this is a fixed cap.
 */
export const FREE_PLAN_MAX_PAGES = 3;

/**
 * Maximum number of media files (images + videos combined) a free-tier
 * user may export, total. Not a rolling window — this is a fixed cap.
 */
export const FREE_PLAN_MAX_MEDIA_FILES = 6;

/**
 * Maximum number of media files (images + videos combined) a paid-tier
 * user may export within any {@link PAID_PLAN_MEDIA_ROLLING_WINDOW_MS}
 * window. This is a rolling window, not a calendar-day reset: the
 * window is evaluated relative to "now minus the window duration", not
 * relative to midnight.
 */
export const PAID_PLAN_MAX_MEDIA_FILES_PER_ROLLING_WINDOW = 25;

/**
 * Duration, in milliseconds, of the rolling window used to enforce
 * {@link PAID_PLAN_MAX_MEDIA_FILES_PER_ROLLING_WINDOW}. Exactly 24 hours.
 */
export const PAID_PLAN_MEDIA_ROLLING_WINDOW_MS = 24 * 60 * 60 * 1000;

/**
 * Sentinel value representing "no limit" for a numeric quota field.
 * Used in place of `Infinity` because `Infinity` does not survive
 * `JSON.stringify` (it serializes to `null` anyway) — using `null`
 * directly makes that behavior explicit and intentional rather than an
 * accident of serialization. Paid-tier page exports are unlimited and
 * should use this value.
 */
export const UNLIMITED_QUOTA = null;

// ---------------------------------------------------------------------------
// Export file naming
// ---------------------------------------------------------------------------

/** Filename for the exported HTML document, relative to the export root. */
export const EXPORT_HTML_FILENAME = 'index.html';

/** Filename for the exported consolidated stylesheet, relative to the export root. */
export const EXPORT_CSS_FILENAME = 'styles.css';

/** Filename for the exported consolidated script, relative to the export root. */
export const EXPORT_JS_FILENAME = 'scripts.js';

/** Name of the root directory an export is written into. */
export const EXPORT_ROOT_DIRECTORY_NAME = 'export';

// ---------------------------------------------------------------------------
// Export directory naming
// ---------------------------------------------------------------------------

/**
 * Maps each exportable {@link MediaType} to the directory (relative to
 * {@link EXPORT_ROOT_DIRECTORY_NAME}) its files are written into.
 * `MediaType.UNKNOWN` is intentionally excluded at the type level: an
 * unclassified media asset has no export directory, and any code
 * indexing this map with a `MediaType` value must first narrow away
 * `UNKNOWN` (e.g. via `isMediaType` plus an explicit check) before the
 * type checker will allow the lookup.
 *
 * Frozen at runtime, not just typed as `readonly`, since this is
 * imported by nearly every package and must not be mutated by any
 * consumer.
 */
export const MEDIA_EXPORT_DIRECTORY_NAMES: Readonly<Record<Exclude<MediaType, MediaType.UNKNOWN>, string>> =
  Object.freeze({
    [MediaType.IMAGE]: 'images',
    [MediaType.VIDEO]: 'videos',
  });

/** Directory (relative to {@link EXPORT_ROOT_DIRECTORY_NAME}) that exported images are written into. */
export const EXPORT_IMAGES_DIRECTORY_NAME = MEDIA_EXPORT_DIRECTORY_NAMES[MediaType.IMAGE];

/** Directory (relative to {@link EXPORT_ROOT_DIRECTORY_NAME}) that exported videos are written into. */
export const EXPORT_VIDEOS_DIRECTORY_NAME = MEDIA_EXPORT_DIRECTORY_NAMES[MediaType.VIDEO];