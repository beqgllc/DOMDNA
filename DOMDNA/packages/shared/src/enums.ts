/**
 * Canonical enums shared across the entire DOMDNA monorepo.
 *
 * This module is foundation-tier: it must never import from any other
 * DOMDNA package or application. Every other package (`schemas`, `parser`,
 * `media`, `dna-engine`, `components`, `exporter`, `security`,
 * `usage-engine`) and both applications (`extension`, `web`) depend on
 * these definitions either directly or transitively, so changes here are
 * breaking changes for the whole repository.
 *
 * Enums are declared as plain (non-`const`) TypeScript enums rather than
 * `const enum`s. `const enum`s are erased at compile time and are not
 * reliably supported by esbuild/SWC-based toolchains (Vite, Next.js),
 * which this repository uses for both the extension and the web app.
 * Plain enums produce a real runtime object, which also allows the
 * `Object.values` reflection used below for validation helpers.
 */

/**
 * The kind of media asset discovered on a page. Distinct from
 * {@link ResourceType}: `MediaType` only ever describes the two asset
 * kinds that count against export usage quotas (see
 * `packages/usage-engine/src/media-limit.ts`) and that are written to the
 * `/images` or `/videos` export directories.
 */
export enum MediaType {
  IMAGE = 'image',
  VIDEO = 'video',
  /**
   * A discovered resource that could not be confidently classified as an
   * image or video (e.g. an ambiguous or unresolvable URL). Callers must
   * decide whether to exclude it from export or surface it as a warning;
   * it deliberately does not count toward media quotas.
   */
  UNKNOWN = 'unknown',
}

/**
 * The broad category of any resource encountered while parsing or
 * exporting a page. Used by the parser and security packages to decide
 * how a piece of content should be handled (e.g. routed through
 * `credential-filter` vs. left untouched), independent of whether that
 * resource is quota-counted media.
 */
export enum ResourceType {
  HTML = 'html',
  CSS = 'css',
  JAVASCRIPT = 'javascript',
  IMAGE = 'image',
  VIDEO = 'video',
  /**
   * Web fonts (e.g. referenced via `@font-face` or a `<link>` stylesheet).
   * Fonts are not written to their own export directory in V1, but they
   * must still be classified distinctly so typography analysis
   * (`dna-engine/typography/font-analysis.ts`) can detect web-font usage
   * and so the exporter does not mistakenly treat a font URL as an image.
   */
  FONT = 'font',
  OTHER = 'other',
}

/**
 * Classification of a failure surfaced anywhere in the system. This list
 * is intentionally exhaustive and fixed — every thrown/caught error in
 * the repository must map to exactly one of these categories so error
 * handling stays consistent across the extension, the web app, and all
 * shared packages. See `packages/shared/src/errors.ts` for the typed
 * error classes built on top of this enum.
 */
export enum ErrorCategory {
  /** A network request failed (timeout, DNS failure, connection reset, non-2xx response, etc.). */
  NETWORK_ERROR = 'network_error',
  /** Captured HTML, CSS, or JavaScript could not be parsed into a valid internal representation. */
  PARSE_ERROR = 'parse_error',
  /** A required browser permission (host permission, storage, etc.) was missing or denied. */
  PERMISSION_ERROR = 'permission_error',
  /** A URL was malformed, unsafe, or otherwise rejected by validation. */
  INVALID_URL = 'invalid_url',
  /** A discovered resource type is not supported by the current version of DOMDNA. */
  UNSUPPORTED_RESOURCE = 'unsupported_resource',
  /** Reading from or writing to extension/browser storage failed. */
  STORAGE_ERROR = 'storage_error',
  /** The export pipeline failed at some stage (transform, build, or zip generation). */
  EXPORT_ERROR = 'export_error',
  /** An operation was rejected because it would exceed the caller's usage quota. */
  QUOTA_ERROR = 'quota_error',
  /** A security control rejected the operation (e.g. secret detected, SSRF attempt, unsafe path). */
  SECURITY_ERROR = 'security_error',
  /** A failure occurred that does not fit any other defined category. */
  UNKNOWN_ERROR = 'unknown_error',
}

/**
 * Lifecycle state of an export job, mirroring the exporter pipeline
 * stages (`prepare` → `analyze` → `transform` → `build` → `finalize`).
 */
export enum ExportStatus {
  /** The job has been accepted but the pipeline has not started processing it yet. */
  PENDING = 'pending',
  /** The pipeline is actively running one of its stages. */
  IN_PROGRESS = 'in_progress',
  /** The pipeline finished successfully and output is available. */
  COMPLETED = 'completed',
  /** The pipeline failed at some stage; see the associated {@link ErrorCategory} for why. */
  FAILED = 'failed',
  /**
   * The job was stopped before completion without a pipeline failure
   * (e.g. the user closed the tab or cancelled the export from the
   * popup). Necessary because export jobs run in a browser context
   * where the initiating tab or extension UI can disappear mid-flight.
   */
  CANCELLED = 'cancelled',
}

/**
 * A user's billing plan tier, used to determine which usage limits apply
 * (see `packages/usage-engine/src/quotas.ts`).
 */
export enum PlanTier {
  FREE = 'free',
  PAID = 'paid',
}

/** All {@link MediaType} values, for iteration and runtime validation. */
export const MEDIA_TYPES: readonly MediaType[] = Object.values(MediaType);

/** All {@link ResourceType} values, for iteration and runtime validation. */
export const RESOURCE_TYPES: readonly ResourceType[] = Object.values(ResourceType);

/** All {@link ErrorCategory} values, for iteration and runtime validation. */
export const ERROR_CATEGORIES: readonly ErrorCategory[] = Object.values(ErrorCategory);

/** All {@link ExportStatus} values, for iteration and runtime validation. */
export const EXPORT_STATUSES: readonly ExportStatus[] = Object.values(ExportStatus);

/** All {@link PlanTier} values, for iteration and runtime validation. */
export const PLAN_TIERS: readonly PlanTier[] = Object.values(PlanTier);

/**
 * Type guard confirming an unknown value is a valid {@link MediaType}.
 * Use this at any boundary where the value did not originate from
 * trusted, already-typed code (e.g. deserialized storage, messages
 * crossing the content-script/background boundary, API request bodies).
 */
export function isMediaType(value: unknown): value is MediaType {
  return typeof value === 'string' && (MEDIA_TYPES as readonly string[]).includes(value);
}

/** Type guard confirming an unknown value is a valid {@link ResourceType}. */
export function isResourceType(value: unknown): value is ResourceType {
  return typeof value === 'string' && (RESOURCE_TYPES as readonly string[]).includes(value);
}

/** Type guard confirming an unknown value is a valid {@link ErrorCategory}. */
export function isErrorCategory(value: unknown): value is ErrorCategory {
  return typeof value === 'string' && (ERROR_CATEGORIES as readonly string[]).includes(value);
}

/** Type guard confirming an unknown value is a valid {@link ExportStatus}. */
export function isExportStatus(value: unknown): value is ExportStatus {
  return typeof value === 'string' && (EXPORT_STATUSES as readonly string[]).includes(value);
}

/**
 * Type guard confirming an unknown value is a valid {@link PlanTier}.
 * Intended primarily for validating plan-tier strings arriving from
 * external sources (e.g. a Stripe webhook payload) before they are
 * trusted for entitlement decisions.
 */
export function isPlanTier(value: unknown): value is PlanTier {
  return typeof value === 'string' && (PLAN_TIERS as readonly string[]).includes(value);
}