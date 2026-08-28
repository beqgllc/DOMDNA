/**
 * Cross-cutting TypeScript utility types shared across the DOMDNA
 * monorepo. These are not tied to any single domain schema (see
 * `packages/schemas` for those) — they're generic building blocks used
 * by many packages.
 *
 * FOUNDATION-tier: zero runtime dependencies on any other DOMDNA module.
 */

// ---------------------------------------------------------------------------
// Result<T, E> — explicit success/failure without throwing
// ---------------------------------------------------------------------------

/**
 * A discriminated union representing either a successful outcome
 * (`data`) or a failure (`error`), without requiring a `throw`/`catch`.
 * Prefer this over throwing for expected, recoverable failure paths
 * (e.g. "this URL failed validation") and reserve actual exceptions
 * (see `./errors.ts`) for failures that should unwind the call stack.
 */
export type Result<T, E = Error> = ResultOk<T> | ResultErr<E>;

/** The success variant of {@link Result}. */
export interface ResultOk<T> {
  readonly success: true;
  readonly data: T;
}

/** The failure variant of {@link Result}. */
export interface ResultErr<E> {
  readonly success: false;
  readonly error: E;
}

/** Constructs a successful {@link Result}. */
export function ok<T>(data: T): Result<T, never> {
  return { success: true, data };
}

/** Constructs a failed {@link Result}. */
export function err<E>(error: E): Result<never, E> {
  return { success: false, error };
}

/** Type guard narrowing a {@link Result} to its success variant. */
export function isOk<T, E>(result: Result<T, E>): result is ResultOk<T> {
  return result.success;
}

/** Type guard narrowing a {@link Result} to its failure variant. */
export function isErr<T, E>(result: Result<T, E>): result is ResultErr<E> {
  return !result.success;
}

/**
 * Transforms the success value of a {@link Result}, leaving a failure
 * untouched. Mirrors `Array.prototype.map` semantics for `Result`.
 */
export function mapResult<T, U, E>(result: Result<T, E>, fn: (data: T) => U): Result<U, E> {
  return isOk(result) ? ok(fn(result.data)) : result;
}

/**
 * Transforms the failure value of a {@link Result}, leaving a success
 * untouched. Useful for translating a low-level error into a
 * higher-level one as it propagates up through layers.
 */
export function mapResultError<T, E, F>(result: Result<T, E>, fn: (error: E) => F): Result<T, F> {
  return isErr(result) ? err(fn(result.error)) : result;
}

/**
 * Returns the success value of a {@link Result}, or `fallback` if it
 * failed. Never throws.
 */
export function unwrapOr<T, E>(result: Result<T, E>, fallback: T): T {
  return isOk(result) ? result.data : fallback;
}

// ---------------------------------------------------------------------------
// Nullable<T>
// ---------------------------------------------------------------------------

/** A value that may be `null`. Distinct from `T | undefined`. */
export type Nullable<T> = T | null;

/**
 * Type guard confirming a value is neither `null` nor `undefined`.
 * Commonly used as `array.filter(isNonNull)` to narrow an array's
 * element type while dropping empty slots.
 */
export function isNonNull<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

// ---------------------------------------------------------------------------
// Brand<T, BrandName> — nominal typing for otherwise-structural types
// ---------------------------------------------------------------------------

/**
 * Produces a nominally-typed version of `T`, distinguishable at compile
 * time from a plain `T` even though the runtime representation is
 * identical. Used to prevent, for example, an unvalidated raw URL
 * string from being passed anywhere a `SanitizedUrl` is expected.
 *
 * This is a compile-time-only construct: the `__brand` field does not
 * exist at runtime, and {@link toBranded} performs no validation of its
 * own. The caller is responsible for only branding a value after it has
 * actually passed the relevant validation (e.g.
 * `security/url-sanitizer.ts` branding a URL only after sanitizing it).
 */
export type Brand<T, BrandName extends string> = T & { readonly __brand: BrandName };

/**
 * Casts `value` to its branded type. Performs no runtime validation —
 * see {@link Brand}. Call sites must supply the brand name explicitly
 * as a type argument, since it cannot be inferred from `value` alone,
 * e.g. `toBranded<string, 'SanitizedUrl'>(url)`.
 */
export function toBranded<T, BrandName extends string>(value: T): Brand<T, BrandName> {
  return value as Brand<T, BrandName>;
}

// ---------------------------------------------------------------------------
// JSON-safe values
// ---------------------------------------------------------------------------

/** A JSON primitive value. */
export type JsonPrimitive = string | number | boolean | null;

/**
 * Any value that can be losslessly round-tripped through
 * `JSON.stringify`/`JSON.parse`. Prefer this over `unknown` or `any` for
 * data that crosses a serialization boundary — Chrome extension
 * messaging (`chrome.runtime.sendMessage`), API request/response
 * bodies, and database JSON columns all fall into this category.
 */
export type JsonValue = JsonPrimitive | readonly JsonValue[] | JsonObject;

/** A JSON object: a string-keyed record of {@link JsonValue}s. */
export type JsonObject = { readonly [key: string]: JsonValue };