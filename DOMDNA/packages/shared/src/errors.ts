import { ErrorCategory, isErrorCategory } from './enums';

/**
 * Typed error hierarchy for the entire DOMDNA monorepo, built on
 * {@link ErrorCategory}. Every thrown/caught error anywhere in the
 * repository should be, or should be normalized into, a {@link DomdnaError}
 * subclass so downstream handling (logging, UI messaging, retry logic)
 * can be driven off a single, exhaustive `category` field instead of
 * fragile `instanceof` checks against arbitrary error types.
 *
 * FOUNDATION-tier: depends only on `./enums`. Does not depend on
 * `./types.ts`, which is not yet implemented — this file is intentionally
 * self-contained until that file exists.
 *
 * Cross-context note: errors constructed here often need to cross the
 * Chrome extension messaging boundary (content script -> background ->
 * popup) via `chrome.runtime.sendMessage`. Structured cloning across
 * that boundary strips the prototype chain, so a `NetworkError` sent
 * from a content script arrives at the background as a plain object,
 * not an `instanceof NetworkError`. Use {@link DomdnaError.prototype.toJSON}
 * before sending and {@link fromSerialized} after receiving to preserve
 * the error's identity and category across that boundary.
 */

/**
 * Wire-safe representation of a {@link DomdnaError}. Deliberately omits
 * `cause` and any stack trace: `cause` may wrap a raw underlying error
 * (e.g. a fetch Response, a raw exception from a third-party library)
 * that has not been through `security/credential-filter.ts`, and stack
 * traces can leak internal file paths. Only `context` is carried over,
 * and callers constructing a `DomdnaError` are responsible for ensuring
 * `context` never contains captured page content, tokens, or other
 * sensitive values.
 */
export interface SerializedDomdnaError {
  readonly category: ErrorCategory;
  readonly message: string;
  readonly code?: string;
  readonly context?: Readonly<Record<string, unknown>>;
}

/** Options accepted by every {@link DomdnaError} subclass constructor. */
export interface DomdnaErrorOptions {
  /**
   * A fine-grained, machine-readable code beyond the broad
   * {@link ErrorCategory} (e.g. `'ERR_FETCH_TIMEOUT'`). Optional.
   */
  readonly code?: string;
  /**
   * Additional structured context for logging/debugging. Must never
   * contain secrets, tokens, cookies, or raw captured page content —
   * this is not re-validated here; callers are responsible. Prefer
   * passing identifiers (a URL, an element selector, a stage name)
   * rather than raw values.
   */
  readonly context?: Readonly<Record<string, unknown>>;
  /**
   * The underlying error/value that caused this one, if any. Kept for
   * local debugging only; never included in {@link DomdnaError.toJSON}.
   */
  readonly cause?: unknown;
}

/**
 * Base class for every typed error in the repository. Not intended to
 * be thrown directly — throw one of the category-specific subclasses
 * below instead.
 */
export abstract class DomdnaError extends Error {
  public readonly category: ErrorCategory;
  public readonly code: string | undefined;
  public readonly context: Readonly<Record<string, unknown>> | undefined;
  public override readonly cause: unknown;

  protected constructor(category: ErrorCategory, message: string, options: DomdnaErrorOptions = {}) {
    super(message);

    // Restores the correct prototype chain for `instanceof` checks when
    // extending a built-in like `Error`, regardless of the target/lib
    // the final build configuration transpiles to.
    Object.setPrototypeOf(this, new.target.prototype);

    this.name = new.target.name;
    this.category = category;
    this.code = options.code;
    this.context = options.context;
    this.cause = options.cause;
  }

  /**
   * Produces a wire-safe, JSON-serializable representation of this
   * error. Use this before sending an error across `postMessage`,
   * `chrome.runtime.sendMessage`, or an HTTP response boundary. Does
   * NOT include `cause` or the stack trace — see {@link SerializedDomdnaError}.
   */
  public toJSON(): SerializedDomdnaError {
    const serialized: SerializedDomdnaError = {
      category: this.category,
      message: this.message,
      ...(this.code !== undefined ? { code: this.code } : {}),
      ...(this.context !== undefined ? { context: this.context } : {}),
    };
    return serialized;
  }
}

/** A network request failed (timeout, DNS failure, connection reset, non-2xx response, etc.). */
export class NetworkError extends DomdnaError {
  public constructor(message: string, options: DomdnaErrorOptions = {}) {
    super(ErrorCategory.NETWORK_ERROR, message, options);
  }
}

/** Captured HTML, CSS, or JavaScript could not be parsed into a valid internal representation. */
export class ParseError extends DomdnaError {
  public constructor(message: string, options: DomdnaErrorOptions = {}) {
    super(ErrorCategory.PARSE_ERROR, message, options);
  }
}

/** A required browser permission (host permission, storage, etc.) was missing or denied. */
export class PermissionError extends DomdnaError {
  public constructor(message: string, options: DomdnaErrorOptions = {}) {
    super(ErrorCategory.PERMISSION_ERROR, message, options);
  }
}

/** A URL was malformed, unsafe, or otherwise rejected by validation. */
export class InvalidUrlError extends DomdnaError {
  public constructor(message: string, options: DomdnaErrorOptions = {}) {
    super(ErrorCategory.INVALID_URL, message, options);
  }
}

/** A discovered resource type is not supported by the current version of DOMDNA. */
export class UnsupportedResourceError extends DomdnaError {
  public constructor(message: string, options: DomdnaErrorOptions = {}) {
    super(ErrorCategory.UNSUPPORTED_RESOURCE, message, options);
  }
}

/** Reading from or writing to extension/browser storage failed. */
export class StorageError extends DomdnaError {
  public constructor(message: string, options: DomdnaErrorOptions = {}) {
    super(ErrorCategory.STORAGE_ERROR, message, options);
  }
}

/** The export pipeline failed at some stage (transform, build, or zip generation). */
export class ExportError extends DomdnaError {
  public constructor(message: string, options: DomdnaErrorOptions = {}) {
    super(ErrorCategory.EXPORT_ERROR, message, options);
  }
}

/** An operation was rejected because it would exceed the caller's usage quota. */
export class QuotaError extends DomdnaError {
  public constructor(message: string, options: DomdnaErrorOptions = {}) {
    super(ErrorCategory.QUOTA_ERROR, message, options);
  }
}

/** A security control rejected the operation (e.g. secret detected, SSRF attempt, unsafe path). */
export class SecurityError extends DomdnaError {
  public constructor(message: string, options: DomdnaErrorOptions = {}) {
    super(ErrorCategory.SECURITY_ERROR, message, options);
  }
}

/** A failure occurred that does not fit any other defined category. */
export class UnknownError extends DomdnaError {
  public constructor(message: string, options: DomdnaErrorOptions = {}) {
    super(ErrorCategory.UNKNOWN_ERROR, message, options);
  }
}

/**
 * Lookup from {@link ErrorCategory} to its corresponding {@link DomdnaError}
 * subclass constructor. Used by {@link fromSerialized} to reconstruct the
 * correct subclass after an error crosses a serialization boundary.
 */
const CATEGORY_TO_ERROR_CLASS: Readonly<
  Record<ErrorCategory, new (message: string, options?: DomdnaErrorOptions) => DomdnaError>
> = {
  [ErrorCategory.NETWORK_ERROR]: NetworkError,
  [ErrorCategory.PARSE_ERROR]: ParseError,
  [ErrorCategory.PERMISSION_ERROR]: PermissionError,
  [ErrorCategory.INVALID_URL]: InvalidUrlError,
  [ErrorCategory.UNSUPPORTED_RESOURCE]: UnsupportedResourceError,
  [ErrorCategory.STORAGE_ERROR]: StorageError,
  [ErrorCategory.EXPORT_ERROR]: ExportError,
  [ErrorCategory.QUOTA_ERROR]: QuotaError,
  [ErrorCategory.SECURITY_ERROR]: SecurityError,
  [ErrorCategory.UNKNOWN_ERROR]: UnknownError,
};

/** Type guard confirming an unknown value is a {@link DomdnaError} instance. */
export function isDomdnaError(value: unknown): value is DomdnaError {
  return value instanceof DomdnaError;
}

/**
 * Type guard confirming an unknown value has the shape of a
 * {@link SerializedDomdnaError} (e.g. an object received across a
 * messaging or HTTP boundary that has lost its prototype chain).
 */
export function isSerializedDomdnaError(value: unknown): value is SerializedDomdnaError {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return typeof candidate['message'] === 'string' && isErrorCategory(candidate['category']);
}

/**
 * Reconstructs a proper {@link DomdnaError} subclass instance from a
 * {@link SerializedDomdnaError}. Use this on the receiving side of any
 * messaging or HTTP boundary (e.g. inside `messaging/receiver.ts`) to
 * restore `instanceof` checks and the correct `category` after
 * structured cloning has stripped the original prototype chain.
 */
export function fromSerialized(serialized: SerializedDomdnaError): DomdnaError {
  const ErrorClass = CATEGORY_TO_ERROR_CLASS[serialized.category];
  return new ErrorClass(serialized.message, {
    ...(serialized.code !== undefined ? { code: serialized.code } : {}),
    ...(serialized.context !== undefined ? { context: serialized.context } : {}),
  });
}

/**
 * Normalizes an arbitrary caught value (which may or may not already be
 * a {@link DomdnaError}) into a {@link DomdnaError}. Use this at any
 * catch boundary where the thrown value's origin isn't guaranteed to be
 * one of this repository's own error classes — e.g. wrapping a native
 * `fetch` rejection, a third-party library exception, or a non-Error
 * thrown value (`throw 'a string'` is legal JavaScript).
 *
 * Never silently swallows the original error: it is always preserved
 * as `cause` on the returned {@link DomdnaError} for local debugging,
 * even though `cause` is excluded from {@link DomdnaError.toJSON}.
 */
export function toDomdnaError(
  error: unknown,
  fallbackCategory: ErrorCategory = ErrorCategory.UNKNOWN_ERROR,
): DomdnaError {
  if (isDomdnaError(error)) {
    return error;
  }

  const message = error instanceof Error ? error.message : String(error);
  const ErrorClass = CATEGORY_TO_ERROR_CLASS[fallbackCategory];
  return new ErrorClass(message, { cause: error });
}