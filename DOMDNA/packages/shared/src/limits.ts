import { PlanTier } from './enums';
import {
  FREE_PLAN_MAX_MEDIA_FILES,
  FREE_PLAN_MAX_PAGES,
  PAID_PLAN_MAX_MEDIA_FILES_PER_ROLLING_WINDOW,
  PAID_PLAN_MEDIA_ROLLING_WINDOW_MS,
  UNLIMITED_QUOTA,
} from './constants';

/**
 * Typed, {@link PlanTier}-keyed usage limit configuration, assembled
 * from the raw values in `./constants.ts`. Business logic (in
 * particular `packages/usage-engine`) should depend on this file, not
 * on `./constants.ts` directly, so quota decisions are always made
 * against a single typed shape rather than scattered primitive values.
 *
 * FOUNDATION-tier: depends only on `./enums` and `./constants`.
 */

/**
 * Usage limits for a single plan tier.
 *
 * `maxPages` and `maxMediaFiles` both use `number | null`, but a `null`
 * means something different in each of the two nullable fields below:
 *
 * - `maxPages: null` means the tier has no page cap at all (see
 *   {@link UNLIMITED_QUOTA}).
 * - `mediaRollingWindowMs: null` does NOT mean "unlimited" — it means
 *   `maxMediaFiles` is a fixed, non-resetting total, not a count that
 *   rolls off after a time window. Use {@link hasRollingWindow} rather
 *   than checking this field directly, to keep that distinction
 *   explicit at call sites.
 */
export interface PlanUsageLimits {
  /** Maximum total pages exportable under this tier, or `null` for unlimited. */
  readonly maxPages: number | null;
  /**
   * Maximum media files (images + videos combined) exportable under
   * this tier. Always a finite number — no plan tier has unlimited
   * media in V1.
   */
  readonly maxMediaFiles: number;
  /**
   * Duration, in milliseconds, of the rolling window `maxMediaFiles` is
   * evaluated against, or `null` if this tier's media cap is a fixed
   * total rather than a rolling-window count.
   */
  readonly mediaRollingWindowMs: number | null;
}

/**
 * Canonical, immutable usage limits for every {@link PlanTier}. The
 * single source of truth for quota enforcement across the repository.
 */
export const PLAN_USAGE_LIMITS: Readonly<Record<PlanTier, PlanUsageLimits>> = Object.freeze({
  [PlanTier.FREE]: Object.freeze({
    maxPages: FREE_PLAN_MAX_PAGES,
    maxMediaFiles: FREE_PLAN_MAX_MEDIA_FILES,
    mediaRollingWindowMs: null,
  }),
  [PlanTier.PAID]: Object.freeze({
    maxPages: UNLIMITED_QUOTA,
    maxMediaFiles: PAID_PLAN_MAX_MEDIA_FILES_PER_ROLLING_WINDOW,
    mediaRollingWindowMs: PAID_PLAN_MEDIA_ROLLING_WINDOW_MS,
  }),
});

/** Returns the usage limits for a given plan tier. */
export function getPlanUsageLimits(tier: PlanTier): PlanUsageLimits {
  return PLAN_USAGE_LIMITS[tier];
}

/**
 * True if a nullable quota value represents "no limit". Use this
 * instead of a bare `=== null` check so intent is explicit at call
 * sites (e.g. `isUnlimited(limits.maxPages)`).
 */
export function isUnlimited(value: number | null): value is null {
  return value === null;
}

/**
 * True if a plan's media limit is enforced via a rolling time window
 * (as opposed to a fixed, non-resetting total). Narrows
 * `mediaRollingWindowMs` to `number` when true, so callers can pass it
 * directly to `usage-engine/rolling-window.ts` without an additional
 * null check.
 */
export function hasRollingWindow(
  limits: PlanUsageLimits,
): limits is PlanUsageLimits & { readonly mediaRollingWindowMs: number } {
  return limits.mediaRollingWindowMs !== null;
}