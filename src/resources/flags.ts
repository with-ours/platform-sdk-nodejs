// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Flags extends APIResource {
  /**
   * List feature flags, most recently changed first. Each flag includes its
   * variants, targeting, rollout, folder, and change log. Filter by `status`,
   * `folder`, and free-text `search` on ID, key, name, and description; filters
   * combine with AND. Experiments are listed under `GET /experiments`. Requires
   * API-key scope or current OAuth user permission: experiment:list
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const flagListResponse of client.flags.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: FlagListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<FlagListResponsesCursor, FlagListResponse> {
    return this._client.getAPIList('/rest/v1/flags', Cursor<FlagListResponse>, { query, ...options });
  }

  /**
   * Create a feature flag in `draft`. A `boolean` flag gets one variant, `on`, with
   * value `true`; a `multivariate` flag needs 2 to 20 variants whose weights
   * total 100. A draft serves nothing until `POST /flags/{id}/start`. Invalid keys,
   * variants, or weights return 400; a key already used by a flag or experiment
   * returns 409 with code `FLAG_KEY_IN_USE`. Requires API-key scope or current OAuth
   * user permission: experiment:create
   *
   * @example
   * ```ts
   * const flag = await client.flags.create({
   *   experimentSettingsId: 'x',
   *   key: 'new-checkout',
   *   kind: 'boolean',
   *   name: 'New checkout',
   * });
   * ```
   */
  create(body: FlagCreateParams, options?: RequestOptions): APIPromise<FlagCreateResponse> {
    return this._client.post('/rest/v1/flags', { body, ...options });
  }

  /**
   * Retrieve one feature flag with its variants, targeting, rollout, released
   * variant, folder, and change log. Missing IDs and IDs this credential cannot
   * access return the same 404. Requires API-key scope or current OAuth user
   * permission: experiment:find
   *
   * @example
   * ```ts
   * const flag = await client.flags.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<FlagRetrieveResponse> {
    return this._client.get(path`/rest/v1/flags/${id}`, options);
  }

  /**
   * Partially update a feature flag. Only the fields you send change;
   * `targetingRules` and `variants` replace the saved value as a whole. Edits to a
   * flag that is `on` go live immediately and are recorded in the change log. While
   * a flag is `on`, variant keys cannot be added, removed, or renamed (409
   * `FLAG_VARIANTS_LOCKED`); archived flags cannot be edited (409 `FLAG_ARCHIVED`).
   * Missing IDs and IDs this credential cannot access return the same 404. Requires
   * API-key scope or current OAuth user permission: experiment:update
   *
   * @example
   * ```ts
   * const flag = await client.flags.update('id');
   * ```
   */
  update(id: string, body: FlagUpdateParams, options?: RequestOptions): APIPromise<FlagUpdateResponse> {
    return this._client.patch(path`/rest/v1/flags/${id}`, { body, ...options });
  }

  /**
   * Delete a `draft` flag. A flag that has left draft returns 409 `FLAG_NOT_DRAFT`;
   * archive it with `POST /flags/{id}/archive` so it keeps its history. Missing IDs
   * and IDs this credential cannot access return the same 404. Requires API-key
   * scope or current OAuth user permission: experiment:delete
   *
   * @example
   * ```ts
   * const flag = await client.flags.delete('id');
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<FlagDeleteResponse> {
    return this._client.delete(path`/rest/v1/flags/${id}`, options);
  }

  /**
   * Turn a flag on so it serves variants to eligible visitors. Publishes
   * immediately. Starting a flag that is already on changes nothing. Missing IDs and
   * IDs this credential cannot access return the same 404. Requires API-key scope or
   * current OAuth user permission: experiment:start
   *
   * @example
   * ```ts
   * const response = await client.flags.start('id');
   * ```
   */
  start(id: string, options?: RequestOptions): APIPromise<FlagStartResponse> {
    return this._client.post(path`/rest/v1/flags/${id}/start`, options);
  }

  /**
   * Turn a flag off so it serves nothing and keeps its setup. Publishes when the
   * flag was on. Stopping an archived or draft flag moves it to `off`, which is how
   * an archived flag comes back. Missing IDs and IDs this credential cannot access
   * return the same 404. Requires API-key scope or current OAuth user permission:
   * experiment:stop
   *
   * @example
   * ```ts
   * const response = await client.flags.stop('id');
   * ```
   */
  stop(id: string, options?: RequestOptions): APIPromise<FlagStopResponse> {
    return this._client.post(path`/rest/v1/flags/${id}/stop`, options);
  }

  /**
   * Retire a flag: it serves nothing, clears any released variant, and keeps its
   * history. Publishes when the flag was on. Bring it back as `off` with
   * `POST /flags/{id}/stop`. Missing IDs and IDs this credential cannot access
   * return the same 404. Requires API-key scope or current OAuth user permission:
   * experiment:stop
   *
   * @example
   * ```ts
   * const response = await client.flags.archive('id');
   * ```
   */
  archive(id: string, options?: RequestOptions): APIPromise<FlagArchiveResponse> {
    return this._client.post(path`/rest/v1/flags/${id}/archive`, options);
  }

  /**
   * Serve one variant to every eligible visitor, ignoring the rollout percentage.
   * Goes live immediately when the flag is `on`; otherwise it is saved for when the
   * flag starts. Reverse with `POST /flags/{id}/end-rollout`. A variant from another
   * flag returns 400; an archived flag returns 409 `FLAG_ARCHIVED`. Missing IDs and
   * IDs this credential cannot access return the same 404. Requires API-key scope or
   * current OAuth user permission: experiment:update
   *
   * @example
   * ```ts
   * const response = await client.flags.rollout('id', {
   *   variantId: 'x',
   * });
   * ```
   */
  rollout(id: string, body: FlagRolloutParams, options?: RequestOptions): APIPromise<FlagRolloutResponse> {
    return this._client.post(path`/rest/v1/flags/${id}/rollout`, { body, ...options });
  }

  /**
   * Count the distinct visitors who got each variant of a flag, in total and per
   * day. Send `goalEvent` to also count how many of them did that event after they
   * first got the variant in the window. These are counts, not a significance test;
   * use an experiment to compare variants. Missing IDs and IDs this credential
   * cannot access return the same 404. Requires API-key scope or current OAuth user
   * permission: experiment:find
   *
   * @example
   * ```ts
   * const response = await client.flags.results('id');
   * ```
   */
  results(
    id: string,
    query: FlagResultsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlagResultsResponse> {
    return this._client.get(path`/rest/v1/flags/${id}/results`, { query, ...options });
  }

  /**
   * Stop serving the released variant so visitors return to their own variants under
   * the rollout percentage. Ending when nothing is released changes nothing. Missing
   * IDs and IDs this credential cannot access return the same 404. Requires API-key
   * scope or current OAuth user permission: experiment:update
   *
   * @example
   * ```ts
   * const response = await client.flags.endRollout('id');
   * ```
   */
  endRollout(id: string, options?: RequestOptions): APIPromise<FlagEndRolloutResponse> {
    return this._client.post(path`/rest/v1/flags/${id}/end-rollout`, options);
  }
}

export type FlagListResponsesCursor = Cursor<FlagListResponse>;

export interface FlagListResponse {
  /**
   * Flag ID.
   */
  id: string;

  /**
   * Changes made after the flag left draft, oldest first.
   */
  changeLog: Array<FlagListResponse.ChangeLog>;

  /**
   * ISO 8601 creation time.
   */
  createdAt: string;

  /**
   * Stable code-facing key passed to `getFlag(key)` and `isFlagEnabled(key)`.
   */
  key: string;

  /**
   * `boolean` flags have one variant, `on`, with value `true`. Every other flag is
   * `multivariate`.
   */
  kind: 'boolean' | 'multivariate';

  /**
   * Human-readable name.
   */
  name: string;

  /**
   * Percentage of eligible visitors (0 to 100) who receive a variant. A visitor
   * keeps the same variant as the rollout grows; lowering it drops visitors from the
   * flag.
   */
  rolloutPercentage: number;

  /**
   * Lifecycle state. `draft` is being set up and serves nothing. `on` serves
   * variants to eligible visitors. `off` serves nothing and keeps its setup.
   * `archived` is retired and serves nothing until it is unarchived.
   */
  status: 'archived' | 'draft' | 'off' | 'on';

  /**
   * Variants a visitor can receive, in creation order.
   */
  variants: Array<FlagListResponse.Variant>;

  /**
   * What the flag does, if described.
   */
  description?: string | null;

  /**
   * Organization folder this flag is filed in, or `null` when unassigned. Filter the
   * list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * True while visitors still get the version before the latest change, because that
   * change is saved but not published. Null when this could not be checked.
   */
  isPendingPublish?: boolean | null;

  /**
   * When set, every eligible visitor receives this variant regardless of the
   * rollout. Set it with `POST /flags/{id}/rollout`; clear it with
   * `POST /flags/{id}/end-rollout`.
   */
  releasedVariantId?: string | null;

  /**
   * Who is eligible. Visitors who do not match receive no variant.
   */
  targetingRules?: FlagListResponse.TargetingRules | null;

  /**
   * ISO 8601 time of the last update, if any.
   */
  updatedAt?: string | null;
}

export namespace FlagListResponse {
  export interface ChangeLog {
    /**
     * ISO 8601 time of the change.
     */
    at: string;

    /**
     * What changed.
     */
    note: string;

    /**
     * User who made the change, when known.
     */
    userId?: string | null;

    /**
     * Display name of that user; null for API-key changes and unknown users.
     */
    userName?: string | null;
  }

  export interface Variant {
    /**
     * Variant ID. Pass it to `POST /flags/{id}/rollout` to serve this variant to
     * everyone.
     */
    id: string;

    /**
     * Code-facing variant key, returned as `getFlag(key).variant` in the browser.
     */
    key: string;

    /**
     * Share of the flag's rollout, as a whole-number percentage. Weights total 100.
     */
    weight: number;

    /**
     * JSON value your code receives with this variant: a string, number, boolean,
     * array, object, or null. At most 4096 bytes as JSON.
     */
    value?:
      | string
      | null
      | number
      | boolean
      | Array<string | null | number | boolean | Array<unknown> | { [key: string]: unknown }>
      | { [key: string]: unknown };
  }

  /**
   * Who is eligible. Visitors who do not match receive no variant.
   */
  export interface TargetingRules {
    /**
     * Glob-style URL patterns that must match for the experiment to be eligible. Each
     * pattern is either a path (`/pricing`, matched on any domain) or a host-qualified
     * pattern (`get.example.com/pricing` or `https://get.example.com/pricing`, matched
     * against the full URL so a single domain or subdomain can be targeted). Use `*`
     * to match within a path segment and `**` to match across segments. Up to 200
     * patterns; each pattern up to 2000 characters. An empty array (or omitting the
     * field) matches all URLs — equivalent to `['**']`. The host(s) targeted here must
     * also appear in the parent experiment settings' `whitelistDomains` — that
     * allowlist is what limits which domains can load your experiments (see
     * `GET /experiment-settings`). If the host is missing, the SDK refuses to load
     * there and the experiment never runs, even after `POST /experiments/{id}/start`
     * succeeds.
     */
    urlPatterns: Array<string>;

    /**
     * Reserved audience identifier. It is stored with the experiment but is not
     * evaluated by the browser or server-side experiment runtime. Use
     * `visitorProperties`, URL patterns, query parameters, or visitor status for
     * runtime eligibility.
     */
    audienceId?: string | null;

    /**
     * Additional query-string conditions that must all match for the visitor to
     * qualify.
     */
    queryParams?: Array<TargetingRules.QueryParam> | null;

    /**
     * Optional runtime targeting rules. Recognized namespaced keys read visitor
     * context (`geo.*`, `utm.*`, `initial_utm.*`, `device.*`, `time.*`,
     * `query_params.*`, `visitor_status`, and `referrer`); any other bare key reads an
     * accumulated personalization property.
     */
    visitorProperties?: unknown | null;

    /**
     * Whether the experiment should target new visitors, returning visitors, or any
     * visitor.
     */
    visitorStatus?: 'any' | 'new' | 'returning' | null;
  }

  export namespace TargetingRules {
    export interface QueryParam {
      /**
       * Query string key to inspect on the current page URL.
       */
      key: string;

      /**
       * Comparison operator applied to the query string value.
       */
      operator: 'contains' | 'equals' | 'exists' | 'not_equals' | 'not_exists' | 'regex';

      /**
       * Comparison value used by operators that require one. Omit for `exists` and
       * `not_exists`.
       */
      value?: string | null;
    }
  }
}

export interface FlagCreateResponse {
  /**
   * Flag ID.
   */
  id: string;

  /**
   * Changes made after the flag left draft, oldest first.
   */
  changeLog: Array<FlagCreateResponse.ChangeLog>;

  /**
   * ISO 8601 creation time.
   */
  createdAt: string;

  /**
   * Stable code-facing key passed to `getFlag(key)` and `isFlagEnabled(key)`.
   */
  key: string;

  /**
   * `boolean` flags have one variant, `on`, with value `true`. Every other flag is
   * `multivariate`.
   */
  kind: 'boolean' | 'multivariate';

  /**
   * Human-readable name.
   */
  name: string;

  /**
   * Percentage of eligible visitors (0 to 100) who receive a variant. A visitor
   * keeps the same variant as the rollout grows; lowering it drops visitors from the
   * flag.
   */
  rolloutPercentage: number;

  /**
   * Lifecycle state. `draft` is being set up and serves nothing. `on` serves
   * variants to eligible visitors. `off` serves nothing and keeps its setup.
   * `archived` is retired and serves nothing until it is unarchived.
   */
  status: 'archived' | 'draft' | 'off' | 'on';

  /**
   * Variants a visitor can receive, in creation order.
   */
  variants: Array<FlagCreateResponse.Variant>;

  /**
   * What the flag does, if described.
   */
  description?: string | null;

  /**
   * Organization folder this flag is filed in, or `null` when unassigned. Filter the
   * list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * True while visitors still get the version before the latest change, because that
   * change is saved but not published. Null when this could not be checked.
   */
  isPendingPublish?: boolean | null;

  /**
   * When set, every eligible visitor receives this variant regardless of the
   * rollout. Set it with `POST /flags/{id}/rollout`; clear it with
   * `POST /flags/{id}/end-rollout`.
   */
  releasedVariantId?: string | null;

  /**
   * Who is eligible. Visitors who do not match receive no variant.
   */
  targetingRules?: FlagCreateResponse.TargetingRules | null;

  /**
   * ISO 8601 time of the last update, if any.
   */
  updatedAt?: string | null;
}

export namespace FlagCreateResponse {
  export interface ChangeLog {
    /**
     * ISO 8601 time of the change.
     */
    at: string;

    /**
     * What changed.
     */
    note: string;

    /**
     * User who made the change, when known.
     */
    userId?: string | null;

    /**
     * Display name of that user; null for API-key changes and unknown users.
     */
    userName?: string | null;
  }

  export interface Variant {
    /**
     * Variant ID. Pass it to `POST /flags/{id}/rollout` to serve this variant to
     * everyone.
     */
    id: string;

    /**
     * Code-facing variant key, returned as `getFlag(key).variant` in the browser.
     */
    key: string;

    /**
     * Share of the flag's rollout, as a whole-number percentage. Weights total 100.
     */
    weight: number;

    /**
     * JSON value your code receives with this variant: a string, number, boolean,
     * array, object, or null. At most 4096 bytes as JSON.
     */
    value?:
      | string
      | null
      | number
      | boolean
      | Array<string | null | number | boolean | Array<unknown> | { [key: string]: unknown }>
      | { [key: string]: unknown };
  }

  /**
   * Who is eligible. Visitors who do not match receive no variant.
   */
  export interface TargetingRules {
    /**
     * Glob-style URL patterns that must match for the experiment to be eligible. Each
     * pattern is either a path (`/pricing`, matched on any domain) or a host-qualified
     * pattern (`get.example.com/pricing` or `https://get.example.com/pricing`, matched
     * against the full URL so a single domain or subdomain can be targeted). Use `*`
     * to match within a path segment and `**` to match across segments. Up to 200
     * patterns; each pattern up to 2000 characters. An empty array (or omitting the
     * field) matches all URLs — equivalent to `['**']`. The host(s) targeted here must
     * also appear in the parent experiment settings' `whitelistDomains` — that
     * allowlist is what limits which domains can load your experiments (see
     * `GET /experiment-settings`). If the host is missing, the SDK refuses to load
     * there and the experiment never runs, even after `POST /experiments/{id}/start`
     * succeeds.
     */
    urlPatterns: Array<string>;

    /**
     * Reserved audience identifier. It is stored with the experiment but is not
     * evaluated by the browser or server-side experiment runtime. Use
     * `visitorProperties`, URL patterns, query parameters, or visitor status for
     * runtime eligibility.
     */
    audienceId?: string | null;

    /**
     * Additional query-string conditions that must all match for the visitor to
     * qualify.
     */
    queryParams?: Array<TargetingRules.QueryParam> | null;

    /**
     * Optional runtime targeting rules. Recognized namespaced keys read visitor
     * context (`geo.*`, `utm.*`, `initial_utm.*`, `device.*`, `time.*`,
     * `query_params.*`, `visitor_status`, and `referrer`); any other bare key reads an
     * accumulated personalization property.
     */
    visitorProperties?: unknown | null;

    /**
     * Whether the experiment should target new visitors, returning visitors, or any
     * visitor.
     */
    visitorStatus?: 'any' | 'new' | 'returning' | null;
  }

  export namespace TargetingRules {
    export interface QueryParam {
      /**
       * Query string key to inspect on the current page URL.
       */
      key: string;

      /**
       * Comparison operator applied to the query string value.
       */
      operator: 'contains' | 'equals' | 'exists' | 'not_equals' | 'not_exists' | 'regex';

      /**
       * Comparison value used by operators that require one. Omit for `exists` and
       * `not_exists`.
       */
      value?: string | null;
    }
  }
}

export interface FlagRetrieveResponse {
  /**
   * Flag ID.
   */
  id: string;

  /**
   * Changes made after the flag left draft, oldest first.
   */
  changeLog: Array<FlagRetrieveResponse.ChangeLog>;

  /**
   * ISO 8601 creation time.
   */
  createdAt: string;

  /**
   * Stable code-facing key passed to `getFlag(key)` and `isFlagEnabled(key)`.
   */
  key: string;

  /**
   * `boolean` flags have one variant, `on`, with value `true`. Every other flag is
   * `multivariate`.
   */
  kind: 'boolean' | 'multivariate';

  /**
   * Human-readable name.
   */
  name: string;

  /**
   * Percentage of eligible visitors (0 to 100) who receive a variant. A visitor
   * keeps the same variant as the rollout grows; lowering it drops visitors from the
   * flag.
   */
  rolloutPercentage: number;

  /**
   * Lifecycle state. `draft` is being set up and serves nothing. `on` serves
   * variants to eligible visitors. `off` serves nothing and keeps its setup.
   * `archived` is retired and serves nothing until it is unarchived.
   */
  status: 'archived' | 'draft' | 'off' | 'on';

  /**
   * Variants a visitor can receive, in creation order.
   */
  variants: Array<FlagRetrieveResponse.Variant>;

  /**
   * What the flag does, if described.
   */
  description?: string | null;

  /**
   * Organization folder this flag is filed in, or `null` when unassigned. Filter the
   * list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * True while visitors still get the version before the latest change, because that
   * change is saved but not published. Null when this could not be checked.
   */
  isPendingPublish?: boolean | null;

  /**
   * When set, every eligible visitor receives this variant regardless of the
   * rollout. Set it with `POST /flags/{id}/rollout`; clear it with
   * `POST /flags/{id}/end-rollout`.
   */
  releasedVariantId?: string | null;

  /**
   * Who is eligible. Visitors who do not match receive no variant.
   */
  targetingRules?: FlagRetrieveResponse.TargetingRules | null;

  /**
   * ISO 8601 time of the last update, if any.
   */
  updatedAt?: string | null;
}

export namespace FlagRetrieveResponse {
  export interface ChangeLog {
    /**
     * ISO 8601 time of the change.
     */
    at: string;

    /**
     * What changed.
     */
    note: string;

    /**
     * User who made the change, when known.
     */
    userId?: string | null;

    /**
     * Display name of that user; null for API-key changes and unknown users.
     */
    userName?: string | null;
  }

  export interface Variant {
    /**
     * Variant ID. Pass it to `POST /flags/{id}/rollout` to serve this variant to
     * everyone.
     */
    id: string;

    /**
     * Code-facing variant key, returned as `getFlag(key).variant` in the browser.
     */
    key: string;

    /**
     * Share of the flag's rollout, as a whole-number percentage. Weights total 100.
     */
    weight: number;

    /**
     * JSON value your code receives with this variant: a string, number, boolean,
     * array, object, or null. At most 4096 bytes as JSON.
     */
    value?:
      | string
      | null
      | number
      | boolean
      | Array<string | null | number | boolean | Array<unknown> | { [key: string]: unknown }>
      | { [key: string]: unknown };
  }

  /**
   * Who is eligible. Visitors who do not match receive no variant.
   */
  export interface TargetingRules {
    /**
     * Glob-style URL patterns that must match for the experiment to be eligible. Each
     * pattern is either a path (`/pricing`, matched on any domain) or a host-qualified
     * pattern (`get.example.com/pricing` or `https://get.example.com/pricing`, matched
     * against the full URL so a single domain or subdomain can be targeted). Use `*`
     * to match within a path segment and `**` to match across segments. Up to 200
     * patterns; each pattern up to 2000 characters. An empty array (or omitting the
     * field) matches all URLs — equivalent to `['**']`. The host(s) targeted here must
     * also appear in the parent experiment settings' `whitelistDomains` — that
     * allowlist is what limits which domains can load your experiments (see
     * `GET /experiment-settings`). If the host is missing, the SDK refuses to load
     * there and the experiment never runs, even after `POST /experiments/{id}/start`
     * succeeds.
     */
    urlPatterns: Array<string>;

    /**
     * Reserved audience identifier. It is stored with the experiment but is not
     * evaluated by the browser or server-side experiment runtime. Use
     * `visitorProperties`, URL patterns, query parameters, or visitor status for
     * runtime eligibility.
     */
    audienceId?: string | null;

    /**
     * Additional query-string conditions that must all match for the visitor to
     * qualify.
     */
    queryParams?: Array<TargetingRules.QueryParam> | null;

    /**
     * Optional runtime targeting rules. Recognized namespaced keys read visitor
     * context (`geo.*`, `utm.*`, `initial_utm.*`, `device.*`, `time.*`,
     * `query_params.*`, `visitor_status`, and `referrer`); any other bare key reads an
     * accumulated personalization property.
     */
    visitorProperties?: unknown | null;

    /**
     * Whether the experiment should target new visitors, returning visitors, or any
     * visitor.
     */
    visitorStatus?: 'any' | 'new' | 'returning' | null;
  }

  export namespace TargetingRules {
    export interface QueryParam {
      /**
       * Query string key to inspect on the current page URL.
       */
      key: string;

      /**
       * Comparison operator applied to the query string value.
       */
      operator: 'contains' | 'equals' | 'exists' | 'not_equals' | 'not_exists' | 'regex';

      /**
       * Comparison value used by operators that require one. Omit for `exists` and
       * `not_exists`.
       */
      value?: string | null;
    }
  }
}

export interface FlagUpdateResponse {
  /**
   * The flag after the change.
   */
  flag: FlagUpdateResponse.Flag;

  /**
   * Unpublished changes found when publishing, this one included. Only this flag
   * goes live, so above 1 means other changes are still waiting to be published.
   * Null when nothing was published.
   */
  concurrentVersionChanges?: number | null;

  /**
   * `published` when the change went live. `pending_publish` means it is saved but
   * not live yet, for example because the credential cannot publish. Null when the
   * change does not affect what visitors are served.
   */
  publishStatus?: 'pending_publish' | 'published' | null;
}

export namespace FlagUpdateResponse {
  /**
   * The flag after the change.
   */
  export interface Flag {
    /**
     * Flag ID.
     */
    id: string;

    /**
     * Changes made after the flag left draft, oldest first.
     */
    changeLog: Array<Flag.ChangeLog>;

    /**
     * ISO 8601 creation time.
     */
    createdAt: string;

    /**
     * Stable code-facing key passed to `getFlag(key)` and `isFlagEnabled(key)`.
     */
    key: string;

    /**
     * `boolean` flags have one variant, `on`, with value `true`. Every other flag is
     * `multivariate`.
     */
    kind: 'boolean' | 'multivariate';

    /**
     * Human-readable name.
     */
    name: string;

    /**
     * Percentage of eligible visitors (0 to 100) who receive a variant. A visitor
     * keeps the same variant as the rollout grows; lowering it drops visitors from the
     * flag.
     */
    rolloutPercentage: number;

    /**
     * Lifecycle state. `draft` is being set up and serves nothing. `on` serves
     * variants to eligible visitors. `off` serves nothing and keeps its setup.
     * `archived` is retired and serves nothing until it is unarchived.
     */
    status: 'archived' | 'draft' | 'off' | 'on';

    /**
     * Variants a visitor can receive, in creation order.
     */
    variants: Array<Flag.Variant>;

    /**
     * What the flag does, if described.
     */
    description?: string | null;

    /**
     * Organization folder this flag is filed in, or `null` when unassigned. Filter the
     * list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * True while visitors still get the version before the latest change, because that
     * change is saved but not published. Null when this could not be checked.
     */
    isPendingPublish?: boolean | null;

    /**
     * When set, every eligible visitor receives this variant regardless of the
     * rollout. Set it with `POST /flags/{id}/rollout`; clear it with
     * `POST /flags/{id}/end-rollout`.
     */
    releasedVariantId?: string | null;

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    targetingRules?: Flag.TargetingRules | null;

    /**
     * ISO 8601 time of the last update, if any.
     */
    updatedAt?: string | null;
  }

  export namespace Flag {
    export interface ChangeLog {
      /**
       * ISO 8601 time of the change.
       */
      at: string;

      /**
       * What changed.
       */
      note: string;

      /**
       * User who made the change, when known.
       */
      userId?: string | null;

      /**
       * Display name of that user; null for API-key changes and unknown users.
       */
      userName?: string | null;
    }

    export interface Variant {
      /**
       * Variant ID. Pass it to `POST /flags/{id}/rollout` to serve this variant to
       * everyone.
       */
      id: string;

      /**
       * Code-facing variant key, returned as `getFlag(key).variant` in the browser.
       */
      key: string;

      /**
       * Share of the flag's rollout, as a whole-number percentage. Weights total 100.
       */
      weight: number;

      /**
       * JSON value your code receives with this variant: a string, number, boolean,
       * array, object, or null. At most 4096 bytes as JSON.
       */
      value?:
        | string
        | null
        | number
        | boolean
        | Array<string | null | number | boolean | Array<unknown> | { [key: string]: unknown }>
        | { [key: string]: unknown };
    }

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    export interface TargetingRules {
      /**
       * Glob-style URL patterns that must match for the experiment to be eligible. Each
       * pattern is either a path (`/pricing`, matched on any domain) or a host-qualified
       * pattern (`get.example.com/pricing` or `https://get.example.com/pricing`, matched
       * against the full URL so a single domain or subdomain can be targeted). Use `*`
       * to match within a path segment and `**` to match across segments. Up to 200
       * patterns; each pattern up to 2000 characters. An empty array (or omitting the
       * field) matches all URLs — equivalent to `['**']`. The host(s) targeted here must
       * also appear in the parent experiment settings' `whitelistDomains` — that
       * allowlist is what limits which domains can load your experiments (see
       * `GET /experiment-settings`). If the host is missing, the SDK refuses to load
       * there and the experiment never runs, even after `POST /experiments/{id}/start`
       * succeeds.
       */
      urlPatterns: Array<string>;

      /**
       * Reserved audience identifier. It is stored with the experiment but is not
       * evaluated by the browser or server-side experiment runtime. Use
       * `visitorProperties`, URL patterns, query parameters, or visitor status for
       * runtime eligibility.
       */
      audienceId?: string | null;

      /**
       * Additional query-string conditions that must all match for the visitor to
       * qualify.
       */
      queryParams?: Array<TargetingRules.QueryParam> | null;

      /**
       * Optional runtime targeting rules. Recognized namespaced keys read visitor
       * context (`geo.*`, `utm.*`, `initial_utm.*`, `device.*`, `time.*`,
       * `query_params.*`, `visitor_status`, and `referrer`); any other bare key reads an
       * accumulated personalization property.
       */
      visitorProperties?: unknown | null;

      /**
       * Whether the experiment should target new visitors, returning visitors, or any
       * visitor.
       */
      visitorStatus?: 'any' | 'new' | 'returning' | null;
    }

    export namespace TargetingRules {
      export interface QueryParam {
        /**
         * Query string key to inspect on the current page URL.
         */
        key: string;

        /**
         * Comparison operator applied to the query string value.
         */
        operator: 'contains' | 'equals' | 'exists' | 'not_equals' | 'not_exists' | 'regex';

        /**
         * Comparison value used by operators that require one. Omit for `exists` and
         * `not_exists`.
         */
        value?: string | null;
      }
    }
  }
}

/**
 * Always `true` when the request succeeds.
 */
export type FlagDeleteResponse = boolean;

export interface FlagStartResponse {
  /**
   * The flag after the change.
   */
  flag: FlagStartResponse.Flag;

  /**
   * Unpublished changes found when publishing, this one included. Only this flag
   * goes live, so above 1 means other changes are still waiting to be published.
   * Null when nothing was published.
   */
  concurrentVersionChanges?: number | null;

  /**
   * `published` when the change went live. `pending_publish` means it is saved but
   * not live yet, for example because the credential cannot publish. Null when the
   * change does not affect what visitors are served.
   */
  publishStatus?: 'pending_publish' | 'published' | null;
}

export namespace FlagStartResponse {
  /**
   * The flag after the change.
   */
  export interface Flag {
    /**
     * Flag ID.
     */
    id: string;

    /**
     * Changes made after the flag left draft, oldest first.
     */
    changeLog: Array<Flag.ChangeLog>;

    /**
     * ISO 8601 creation time.
     */
    createdAt: string;

    /**
     * Stable code-facing key passed to `getFlag(key)` and `isFlagEnabled(key)`.
     */
    key: string;

    /**
     * `boolean` flags have one variant, `on`, with value `true`. Every other flag is
     * `multivariate`.
     */
    kind: 'boolean' | 'multivariate';

    /**
     * Human-readable name.
     */
    name: string;

    /**
     * Percentage of eligible visitors (0 to 100) who receive a variant. A visitor
     * keeps the same variant as the rollout grows; lowering it drops visitors from the
     * flag.
     */
    rolloutPercentage: number;

    /**
     * Lifecycle state. `draft` is being set up and serves nothing. `on` serves
     * variants to eligible visitors. `off` serves nothing and keeps its setup.
     * `archived` is retired and serves nothing until it is unarchived.
     */
    status: 'archived' | 'draft' | 'off' | 'on';

    /**
     * Variants a visitor can receive, in creation order.
     */
    variants: Array<Flag.Variant>;

    /**
     * What the flag does, if described.
     */
    description?: string | null;

    /**
     * Organization folder this flag is filed in, or `null` when unassigned. Filter the
     * list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * True while visitors still get the version before the latest change, because that
     * change is saved but not published. Null when this could not be checked.
     */
    isPendingPublish?: boolean | null;

    /**
     * When set, every eligible visitor receives this variant regardless of the
     * rollout. Set it with `POST /flags/{id}/rollout`; clear it with
     * `POST /flags/{id}/end-rollout`.
     */
    releasedVariantId?: string | null;

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    targetingRules?: Flag.TargetingRules | null;

    /**
     * ISO 8601 time of the last update, if any.
     */
    updatedAt?: string | null;
  }

  export namespace Flag {
    export interface ChangeLog {
      /**
       * ISO 8601 time of the change.
       */
      at: string;

      /**
       * What changed.
       */
      note: string;

      /**
       * User who made the change, when known.
       */
      userId?: string | null;

      /**
       * Display name of that user; null for API-key changes and unknown users.
       */
      userName?: string | null;
    }

    export interface Variant {
      /**
       * Variant ID. Pass it to `POST /flags/{id}/rollout` to serve this variant to
       * everyone.
       */
      id: string;

      /**
       * Code-facing variant key, returned as `getFlag(key).variant` in the browser.
       */
      key: string;

      /**
       * Share of the flag's rollout, as a whole-number percentage. Weights total 100.
       */
      weight: number;

      /**
       * JSON value your code receives with this variant: a string, number, boolean,
       * array, object, or null. At most 4096 bytes as JSON.
       */
      value?:
        | string
        | null
        | number
        | boolean
        | Array<string | null | number | boolean | Array<unknown> | { [key: string]: unknown }>
        | { [key: string]: unknown };
    }

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    export interface TargetingRules {
      /**
       * Glob-style URL patterns that must match for the experiment to be eligible. Each
       * pattern is either a path (`/pricing`, matched on any domain) or a host-qualified
       * pattern (`get.example.com/pricing` or `https://get.example.com/pricing`, matched
       * against the full URL so a single domain or subdomain can be targeted). Use `*`
       * to match within a path segment and `**` to match across segments. Up to 200
       * patterns; each pattern up to 2000 characters. An empty array (or omitting the
       * field) matches all URLs — equivalent to `['**']`. The host(s) targeted here must
       * also appear in the parent experiment settings' `whitelistDomains` — that
       * allowlist is what limits which domains can load your experiments (see
       * `GET /experiment-settings`). If the host is missing, the SDK refuses to load
       * there and the experiment never runs, even after `POST /experiments/{id}/start`
       * succeeds.
       */
      urlPatterns: Array<string>;

      /**
       * Reserved audience identifier. It is stored with the experiment but is not
       * evaluated by the browser or server-side experiment runtime. Use
       * `visitorProperties`, URL patterns, query parameters, or visitor status for
       * runtime eligibility.
       */
      audienceId?: string | null;

      /**
       * Additional query-string conditions that must all match for the visitor to
       * qualify.
       */
      queryParams?: Array<TargetingRules.QueryParam> | null;

      /**
       * Optional runtime targeting rules. Recognized namespaced keys read visitor
       * context (`geo.*`, `utm.*`, `initial_utm.*`, `device.*`, `time.*`,
       * `query_params.*`, `visitor_status`, and `referrer`); any other bare key reads an
       * accumulated personalization property.
       */
      visitorProperties?: unknown | null;

      /**
       * Whether the experiment should target new visitors, returning visitors, or any
       * visitor.
       */
      visitorStatus?: 'any' | 'new' | 'returning' | null;
    }

    export namespace TargetingRules {
      export interface QueryParam {
        /**
         * Query string key to inspect on the current page URL.
         */
        key: string;

        /**
         * Comparison operator applied to the query string value.
         */
        operator: 'contains' | 'equals' | 'exists' | 'not_equals' | 'not_exists' | 'regex';

        /**
         * Comparison value used by operators that require one. Omit for `exists` and
         * `not_exists`.
         */
        value?: string | null;
      }
    }
  }
}

export interface FlagStopResponse {
  /**
   * The flag after the change.
   */
  flag: FlagStopResponse.Flag;

  /**
   * Unpublished changes found when publishing, this one included. Only this flag
   * goes live, so above 1 means other changes are still waiting to be published.
   * Null when nothing was published.
   */
  concurrentVersionChanges?: number | null;

  /**
   * `published` when the change went live. `pending_publish` means it is saved but
   * not live yet, for example because the credential cannot publish. Null when the
   * change does not affect what visitors are served.
   */
  publishStatus?: 'pending_publish' | 'published' | null;
}

export namespace FlagStopResponse {
  /**
   * The flag after the change.
   */
  export interface Flag {
    /**
     * Flag ID.
     */
    id: string;

    /**
     * Changes made after the flag left draft, oldest first.
     */
    changeLog: Array<Flag.ChangeLog>;

    /**
     * ISO 8601 creation time.
     */
    createdAt: string;

    /**
     * Stable code-facing key passed to `getFlag(key)` and `isFlagEnabled(key)`.
     */
    key: string;

    /**
     * `boolean` flags have one variant, `on`, with value `true`. Every other flag is
     * `multivariate`.
     */
    kind: 'boolean' | 'multivariate';

    /**
     * Human-readable name.
     */
    name: string;

    /**
     * Percentage of eligible visitors (0 to 100) who receive a variant. A visitor
     * keeps the same variant as the rollout grows; lowering it drops visitors from the
     * flag.
     */
    rolloutPercentage: number;

    /**
     * Lifecycle state. `draft` is being set up and serves nothing. `on` serves
     * variants to eligible visitors. `off` serves nothing and keeps its setup.
     * `archived` is retired and serves nothing until it is unarchived.
     */
    status: 'archived' | 'draft' | 'off' | 'on';

    /**
     * Variants a visitor can receive, in creation order.
     */
    variants: Array<Flag.Variant>;

    /**
     * What the flag does, if described.
     */
    description?: string | null;

    /**
     * Organization folder this flag is filed in, or `null` when unassigned. Filter the
     * list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * True while visitors still get the version before the latest change, because that
     * change is saved but not published. Null when this could not be checked.
     */
    isPendingPublish?: boolean | null;

    /**
     * When set, every eligible visitor receives this variant regardless of the
     * rollout. Set it with `POST /flags/{id}/rollout`; clear it with
     * `POST /flags/{id}/end-rollout`.
     */
    releasedVariantId?: string | null;

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    targetingRules?: Flag.TargetingRules | null;

    /**
     * ISO 8601 time of the last update, if any.
     */
    updatedAt?: string | null;
  }

  export namespace Flag {
    export interface ChangeLog {
      /**
       * ISO 8601 time of the change.
       */
      at: string;

      /**
       * What changed.
       */
      note: string;

      /**
       * User who made the change, when known.
       */
      userId?: string | null;

      /**
       * Display name of that user; null for API-key changes and unknown users.
       */
      userName?: string | null;
    }

    export interface Variant {
      /**
       * Variant ID. Pass it to `POST /flags/{id}/rollout` to serve this variant to
       * everyone.
       */
      id: string;

      /**
       * Code-facing variant key, returned as `getFlag(key).variant` in the browser.
       */
      key: string;

      /**
       * Share of the flag's rollout, as a whole-number percentage. Weights total 100.
       */
      weight: number;

      /**
       * JSON value your code receives with this variant: a string, number, boolean,
       * array, object, or null. At most 4096 bytes as JSON.
       */
      value?:
        | string
        | null
        | number
        | boolean
        | Array<string | null | number | boolean | Array<unknown> | { [key: string]: unknown }>
        | { [key: string]: unknown };
    }

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    export interface TargetingRules {
      /**
       * Glob-style URL patterns that must match for the experiment to be eligible. Each
       * pattern is either a path (`/pricing`, matched on any domain) or a host-qualified
       * pattern (`get.example.com/pricing` or `https://get.example.com/pricing`, matched
       * against the full URL so a single domain or subdomain can be targeted). Use `*`
       * to match within a path segment and `**` to match across segments. Up to 200
       * patterns; each pattern up to 2000 characters. An empty array (or omitting the
       * field) matches all URLs — equivalent to `['**']`. The host(s) targeted here must
       * also appear in the parent experiment settings' `whitelistDomains` — that
       * allowlist is what limits which domains can load your experiments (see
       * `GET /experiment-settings`). If the host is missing, the SDK refuses to load
       * there and the experiment never runs, even after `POST /experiments/{id}/start`
       * succeeds.
       */
      urlPatterns: Array<string>;

      /**
       * Reserved audience identifier. It is stored with the experiment but is not
       * evaluated by the browser or server-side experiment runtime. Use
       * `visitorProperties`, URL patterns, query parameters, or visitor status for
       * runtime eligibility.
       */
      audienceId?: string | null;

      /**
       * Additional query-string conditions that must all match for the visitor to
       * qualify.
       */
      queryParams?: Array<TargetingRules.QueryParam> | null;

      /**
       * Optional runtime targeting rules. Recognized namespaced keys read visitor
       * context (`geo.*`, `utm.*`, `initial_utm.*`, `device.*`, `time.*`,
       * `query_params.*`, `visitor_status`, and `referrer`); any other bare key reads an
       * accumulated personalization property.
       */
      visitorProperties?: unknown | null;

      /**
       * Whether the experiment should target new visitors, returning visitors, or any
       * visitor.
       */
      visitorStatus?: 'any' | 'new' | 'returning' | null;
    }

    export namespace TargetingRules {
      export interface QueryParam {
        /**
         * Query string key to inspect on the current page URL.
         */
        key: string;

        /**
         * Comparison operator applied to the query string value.
         */
        operator: 'contains' | 'equals' | 'exists' | 'not_equals' | 'not_exists' | 'regex';

        /**
         * Comparison value used by operators that require one. Omit for `exists` and
         * `not_exists`.
         */
        value?: string | null;
      }
    }
  }
}

export interface FlagArchiveResponse {
  /**
   * The flag after the change.
   */
  flag: FlagArchiveResponse.Flag;

  /**
   * Unpublished changes found when publishing, this one included. Only this flag
   * goes live, so above 1 means other changes are still waiting to be published.
   * Null when nothing was published.
   */
  concurrentVersionChanges?: number | null;

  /**
   * `published` when the change went live. `pending_publish` means it is saved but
   * not live yet, for example because the credential cannot publish. Null when the
   * change does not affect what visitors are served.
   */
  publishStatus?: 'pending_publish' | 'published' | null;
}

export namespace FlagArchiveResponse {
  /**
   * The flag after the change.
   */
  export interface Flag {
    /**
     * Flag ID.
     */
    id: string;

    /**
     * Changes made after the flag left draft, oldest first.
     */
    changeLog: Array<Flag.ChangeLog>;

    /**
     * ISO 8601 creation time.
     */
    createdAt: string;

    /**
     * Stable code-facing key passed to `getFlag(key)` and `isFlagEnabled(key)`.
     */
    key: string;

    /**
     * `boolean` flags have one variant, `on`, with value `true`. Every other flag is
     * `multivariate`.
     */
    kind: 'boolean' | 'multivariate';

    /**
     * Human-readable name.
     */
    name: string;

    /**
     * Percentage of eligible visitors (0 to 100) who receive a variant. A visitor
     * keeps the same variant as the rollout grows; lowering it drops visitors from the
     * flag.
     */
    rolloutPercentage: number;

    /**
     * Lifecycle state. `draft` is being set up and serves nothing. `on` serves
     * variants to eligible visitors. `off` serves nothing and keeps its setup.
     * `archived` is retired and serves nothing until it is unarchived.
     */
    status: 'archived' | 'draft' | 'off' | 'on';

    /**
     * Variants a visitor can receive, in creation order.
     */
    variants: Array<Flag.Variant>;

    /**
     * What the flag does, if described.
     */
    description?: string | null;

    /**
     * Organization folder this flag is filed in, or `null` when unassigned. Filter the
     * list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * True while visitors still get the version before the latest change, because that
     * change is saved but not published. Null when this could not be checked.
     */
    isPendingPublish?: boolean | null;

    /**
     * When set, every eligible visitor receives this variant regardless of the
     * rollout. Set it with `POST /flags/{id}/rollout`; clear it with
     * `POST /flags/{id}/end-rollout`.
     */
    releasedVariantId?: string | null;

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    targetingRules?: Flag.TargetingRules | null;

    /**
     * ISO 8601 time of the last update, if any.
     */
    updatedAt?: string | null;
  }

  export namespace Flag {
    export interface ChangeLog {
      /**
       * ISO 8601 time of the change.
       */
      at: string;

      /**
       * What changed.
       */
      note: string;

      /**
       * User who made the change, when known.
       */
      userId?: string | null;

      /**
       * Display name of that user; null for API-key changes and unknown users.
       */
      userName?: string | null;
    }

    export interface Variant {
      /**
       * Variant ID. Pass it to `POST /flags/{id}/rollout` to serve this variant to
       * everyone.
       */
      id: string;

      /**
       * Code-facing variant key, returned as `getFlag(key).variant` in the browser.
       */
      key: string;

      /**
       * Share of the flag's rollout, as a whole-number percentage. Weights total 100.
       */
      weight: number;

      /**
       * JSON value your code receives with this variant: a string, number, boolean,
       * array, object, or null. At most 4096 bytes as JSON.
       */
      value?:
        | string
        | null
        | number
        | boolean
        | Array<string | null | number | boolean | Array<unknown> | { [key: string]: unknown }>
        | { [key: string]: unknown };
    }

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    export interface TargetingRules {
      /**
       * Glob-style URL patterns that must match for the experiment to be eligible. Each
       * pattern is either a path (`/pricing`, matched on any domain) or a host-qualified
       * pattern (`get.example.com/pricing` or `https://get.example.com/pricing`, matched
       * against the full URL so a single domain or subdomain can be targeted). Use `*`
       * to match within a path segment and `**` to match across segments. Up to 200
       * patterns; each pattern up to 2000 characters. An empty array (or omitting the
       * field) matches all URLs — equivalent to `['**']`. The host(s) targeted here must
       * also appear in the parent experiment settings' `whitelistDomains` — that
       * allowlist is what limits which domains can load your experiments (see
       * `GET /experiment-settings`). If the host is missing, the SDK refuses to load
       * there and the experiment never runs, even after `POST /experiments/{id}/start`
       * succeeds.
       */
      urlPatterns: Array<string>;

      /**
       * Reserved audience identifier. It is stored with the experiment but is not
       * evaluated by the browser or server-side experiment runtime. Use
       * `visitorProperties`, URL patterns, query parameters, or visitor status for
       * runtime eligibility.
       */
      audienceId?: string | null;

      /**
       * Additional query-string conditions that must all match for the visitor to
       * qualify.
       */
      queryParams?: Array<TargetingRules.QueryParam> | null;

      /**
       * Optional runtime targeting rules. Recognized namespaced keys read visitor
       * context (`geo.*`, `utm.*`, `initial_utm.*`, `device.*`, `time.*`,
       * `query_params.*`, `visitor_status`, and `referrer`); any other bare key reads an
       * accumulated personalization property.
       */
      visitorProperties?: unknown | null;

      /**
       * Whether the experiment should target new visitors, returning visitors, or any
       * visitor.
       */
      visitorStatus?: 'any' | 'new' | 'returning' | null;
    }

    export namespace TargetingRules {
      export interface QueryParam {
        /**
         * Query string key to inspect on the current page URL.
         */
        key: string;

        /**
         * Comparison operator applied to the query string value.
         */
        operator: 'contains' | 'equals' | 'exists' | 'not_equals' | 'not_exists' | 'regex';

        /**
         * Comparison value used by operators that require one. Omit for `exists` and
         * `not_exists`.
         */
        value?: string | null;
      }
    }
  }
}

export interface FlagRolloutResponse {
  /**
   * The flag after the change.
   */
  flag: FlagRolloutResponse.Flag;

  /**
   * Unpublished changes found when publishing, this one included. Only this flag
   * goes live, so above 1 means other changes are still waiting to be published.
   * Null when nothing was published.
   */
  concurrentVersionChanges?: number | null;

  /**
   * `published` when the change went live. `pending_publish` means it is saved but
   * not live yet, for example because the credential cannot publish. Null when the
   * change does not affect what visitors are served.
   */
  publishStatus?: 'pending_publish' | 'published' | null;
}

export namespace FlagRolloutResponse {
  /**
   * The flag after the change.
   */
  export interface Flag {
    /**
     * Flag ID.
     */
    id: string;

    /**
     * Changes made after the flag left draft, oldest first.
     */
    changeLog: Array<Flag.ChangeLog>;

    /**
     * ISO 8601 creation time.
     */
    createdAt: string;

    /**
     * Stable code-facing key passed to `getFlag(key)` and `isFlagEnabled(key)`.
     */
    key: string;

    /**
     * `boolean` flags have one variant, `on`, with value `true`. Every other flag is
     * `multivariate`.
     */
    kind: 'boolean' | 'multivariate';

    /**
     * Human-readable name.
     */
    name: string;

    /**
     * Percentage of eligible visitors (0 to 100) who receive a variant. A visitor
     * keeps the same variant as the rollout grows; lowering it drops visitors from the
     * flag.
     */
    rolloutPercentage: number;

    /**
     * Lifecycle state. `draft` is being set up and serves nothing. `on` serves
     * variants to eligible visitors. `off` serves nothing and keeps its setup.
     * `archived` is retired and serves nothing until it is unarchived.
     */
    status: 'archived' | 'draft' | 'off' | 'on';

    /**
     * Variants a visitor can receive, in creation order.
     */
    variants: Array<Flag.Variant>;

    /**
     * What the flag does, if described.
     */
    description?: string | null;

    /**
     * Organization folder this flag is filed in, or `null` when unassigned. Filter the
     * list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * True while visitors still get the version before the latest change, because that
     * change is saved but not published. Null when this could not be checked.
     */
    isPendingPublish?: boolean | null;

    /**
     * When set, every eligible visitor receives this variant regardless of the
     * rollout. Set it with `POST /flags/{id}/rollout`; clear it with
     * `POST /flags/{id}/end-rollout`.
     */
    releasedVariantId?: string | null;

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    targetingRules?: Flag.TargetingRules | null;

    /**
     * ISO 8601 time of the last update, if any.
     */
    updatedAt?: string | null;
  }

  export namespace Flag {
    export interface ChangeLog {
      /**
       * ISO 8601 time of the change.
       */
      at: string;

      /**
       * What changed.
       */
      note: string;

      /**
       * User who made the change, when known.
       */
      userId?: string | null;

      /**
       * Display name of that user; null for API-key changes and unknown users.
       */
      userName?: string | null;
    }

    export interface Variant {
      /**
       * Variant ID. Pass it to `POST /flags/{id}/rollout` to serve this variant to
       * everyone.
       */
      id: string;

      /**
       * Code-facing variant key, returned as `getFlag(key).variant` in the browser.
       */
      key: string;

      /**
       * Share of the flag's rollout, as a whole-number percentage. Weights total 100.
       */
      weight: number;

      /**
       * JSON value your code receives with this variant: a string, number, boolean,
       * array, object, or null. At most 4096 bytes as JSON.
       */
      value?:
        | string
        | null
        | number
        | boolean
        | Array<string | null | number | boolean | Array<unknown> | { [key: string]: unknown }>
        | { [key: string]: unknown };
    }

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    export interface TargetingRules {
      /**
       * Glob-style URL patterns that must match for the experiment to be eligible. Each
       * pattern is either a path (`/pricing`, matched on any domain) or a host-qualified
       * pattern (`get.example.com/pricing` or `https://get.example.com/pricing`, matched
       * against the full URL so a single domain or subdomain can be targeted). Use `*`
       * to match within a path segment and `**` to match across segments. Up to 200
       * patterns; each pattern up to 2000 characters. An empty array (or omitting the
       * field) matches all URLs — equivalent to `['**']`. The host(s) targeted here must
       * also appear in the parent experiment settings' `whitelistDomains` — that
       * allowlist is what limits which domains can load your experiments (see
       * `GET /experiment-settings`). If the host is missing, the SDK refuses to load
       * there and the experiment never runs, even after `POST /experiments/{id}/start`
       * succeeds.
       */
      urlPatterns: Array<string>;

      /**
       * Reserved audience identifier. It is stored with the experiment but is not
       * evaluated by the browser or server-side experiment runtime. Use
       * `visitorProperties`, URL patterns, query parameters, or visitor status for
       * runtime eligibility.
       */
      audienceId?: string | null;

      /**
       * Additional query-string conditions that must all match for the visitor to
       * qualify.
       */
      queryParams?: Array<TargetingRules.QueryParam> | null;

      /**
       * Optional runtime targeting rules. Recognized namespaced keys read visitor
       * context (`geo.*`, `utm.*`, `initial_utm.*`, `device.*`, `time.*`,
       * `query_params.*`, `visitor_status`, and `referrer`); any other bare key reads an
       * accumulated personalization property.
       */
      visitorProperties?: unknown | null;

      /**
       * Whether the experiment should target new visitors, returning visitors, or any
       * visitor.
       */
      visitorStatus?: 'any' | 'new' | 'returning' | null;
    }

    export namespace TargetingRules {
      export interface QueryParam {
        /**
         * Query string key to inspect on the current page URL.
         */
        key: string;

        /**
         * Comparison operator applied to the query string value.
         */
        operator: 'contains' | 'equals' | 'exists' | 'not_equals' | 'not_exists' | 'regex';

        /**
         * Comparison value used by operators that require one. Omit for `exists` and
         * `not_exists`.
         */
        value?: string | null;
      }
    }
  }
}

export interface FlagResultsResponse {
  /**
   * Visitors per day and variant, oldest first. Days with no visitors are omitted.
   */
  daily: Array<FlagResultsResponse.Daily>;

  /**
   * ISO 8601 start of the window.
   */
  from: string;

  /**
   * Time zone the days are counted in.
   */
  timeZone: string;

  /**
   * ISO 8601 end of the window.
   */
  to: string;

  /**
   * Each of the flag's current variants, including those nobody got.
   */
  variants: Array<FlagResultsResponse.Variant>;

  /**
   * Distinct visitors who got the flag. A visitor who got several variants counts
   * once here, so this can be less than the sum of `variants`.
   */
  visitors: number;

  /**
   * Distinct visitors who did `goalEvent` after they first got the variant in the
   * window. Null without a `goalEvent`.
   */
  conversions?: number | null;

  /**
   * The goal event the conversions count, if you sent one.
   */
  goalEvent?: string | null;

  /**
   * ISO 8601 time a visitor last got the flag in the window. Null when no one did.
   */
  lastServedAt?: string | null;
}

export namespace FlagResultsResponse {
  export interface Daily {
    /**
     * Calendar day in `timeZone`.
     */
    date: string;

    /**
     * Variant ID.
     */
    variantId: string;

    /**
     * Distinct visitors who got this variant that day.
     */
    visitors: number;
  }

  export interface Variant {
    /**
     * Variant ID.
     */
    variantId: string;

    /**
     * Code-facing variant key.
     */
    variantKey: string;

    /**
     * Distinct visitors who got this variant.
     */
    visitors: number;

    /**
     * Visitors who did `goalEvent` after they first got the variant in the window.
     * Null without a `goalEvent`.
     */
    conversions?: number | null;
  }
}

export interface FlagEndRolloutResponse {
  /**
   * The flag after the change.
   */
  flag: FlagEndRolloutResponse.Flag;

  /**
   * Unpublished changes found when publishing, this one included. Only this flag
   * goes live, so above 1 means other changes are still waiting to be published.
   * Null when nothing was published.
   */
  concurrentVersionChanges?: number | null;

  /**
   * `published` when the change went live. `pending_publish` means it is saved but
   * not live yet, for example because the credential cannot publish. Null when the
   * change does not affect what visitors are served.
   */
  publishStatus?: 'pending_publish' | 'published' | null;
}

export namespace FlagEndRolloutResponse {
  /**
   * The flag after the change.
   */
  export interface Flag {
    /**
     * Flag ID.
     */
    id: string;

    /**
     * Changes made after the flag left draft, oldest first.
     */
    changeLog: Array<Flag.ChangeLog>;

    /**
     * ISO 8601 creation time.
     */
    createdAt: string;

    /**
     * Stable code-facing key passed to `getFlag(key)` and `isFlagEnabled(key)`.
     */
    key: string;

    /**
     * `boolean` flags have one variant, `on`, with value `true`. Every other flag is
     * `multivariate`.
     */
    kind: 'boolean' | 'multivariate';

    /**
     * Human-readable name.
     */
    name: string;

    /**
     * Percentage of eligible visitors (0 to 100) who receive a variant. A visitor
     * keeps the same variant as the rollout grows; lowering it drops visitors from the
     * flag.
     */
    rolloutPercentage: number;

    /**
     * Lifecycle state. `draft` is being set up and serves nothing. `on` serves
     * variants to eligible visitors. `off` serves nothing and keeps its setup.
     * `archived` is retired and serves nothing until it is unarchived.
     */
    status: 'archived' | 'draft' | 'off' | 'on';

    /**
     * Variants a visitor can receive, in creation order.
     */
    variants: Array<Flag.Variant>;

    /**
     * What the flag does, if described.
     */
    description?: string | null;

    /**
     * Organization folder this flag is filed in, or `null` when unassigned. Filter the
     * list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * True while visitors still get the version before the latest change, because that
     * change is saved but not published. Null when this could not be checked.
     */
    isPendingPublish?: boolean | null;

    /**
     * When set, every eligible visitor receives this variant regardless of the
     * rollout. Set it with `POST /flags/{id}/rollout`; clear it with
     * `POST /flags/{id}/end-rollout`.
     */
    releasedVariantId?: string | null;

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    targetingRules?: Flag.TargetingRules | null;

    /**
     * ISO 8601 time of the last update, if any.
     */
    updatedAt?: string | null;
  }

  export namespace Flag {
    export interface ChangeLog {
      /**
       * ISO 8601 time of the change.
       */
      at: string;

      /**
       * What changed.
       */
      note: string;

      /**
       * User who made the change, when known.
       */
      userId?: string | null;

      /**
       * Display name of that user; null for API-key changes and unknown users.
       */
      userName?: string | null;
    }

    export interface Variant {
      /**
       * Variant ID. Pass it to `POST /flags/{id}/rollout` to serve this variant to
       * everyone.
       */
      id: string;

      /**
       * Code-facing variant key, returned as `getFlag(key).variant` in the browser.
       */
      key: string;

      /**
       * Share of the flag's rollout, as a whole-number percentage. Weights total 100.
       */
      weight: number;

      /**
       * JSON value your code receives with this variant: a string, number, boolean,
       * array, object, or null. At most 4096 bytes as JSON.
       */
      value?:
        | string
        | null
        | number
        | boolean
        | Array<string | null | number | boolean | Array<unknown> | { [key: string]: unknown }>
        | { [key: string]: unknown };
    }

    /**
     * Who is eligible. Visitors who do not match receive no variant.
     */
    export interface TargetingRules {
      /**
       * Glob-style URL patterns that must match for the experiment to be eligible. Each
       * pattern is either a path (`/pricing`, matched on any domain) or a host-qualified
       * pattern (`get.example.com/pricing` or `https://get.example.com/pricing`, matched
       * against the full URL so a single domain or subdomain can be targeted). Use `*`
       * to match within a path segment and `**` to match across segments. Up to 200
       * patterns; each pattern up to 2000 characters. An empty array (or omitting the
       * field) matches all URLs — equivalent to `['**']`. The host(s) targeted here must
       * also appear in the parent experiment settings' `whitelistDomains` — that
       * allowlist is what limits which domains can load your experiments (see
       * `GET /experiment-settings`). If the host is missing, the SDK refuses to load
       * there and the experiment never runs, even after `POST /experiments/{id}/start`
       * succeeds.
       */
      urlPatterns: Array<string>;

      /**
       * Reserved audience identifier. It is stored with the experiment but is not
       * evaluated by the browser or server-side experiment runtime. Use
       * `visitorProperties`, URL patterns, query parameters, or visitor status for
       * runtime eligibility.
       */
      audienceId?: string | null;

      /**
       * Additional query-string conditions that must all match for the visitor to
       * qualify.
       */
      queryParams?: Array<TargetingRules.QueryParam> | null;

      /**
       * Optional runtime targeting rules. Recognized namespaced keys read visitor
       * context (`geo.*`, `utm.*`, `initial_utm.*`, `device.*`, `time.*`,
       * `query_params.*`, `visitor_status`, and `referrer`); any other bare key reads an
       * accumulated personalization property.
       */
      visitorProperties?: unknown | null;

      /**
       * Whether the experiment should target new visitors, returning visitors, or any
       * visitor.
       */
      visitorStatus?: 'any' | 'new' | 'returning' | null;
    }

    export namespace TargetingRules {
      export interface QueryParam {
        /**
         * Query string key to inspect on the current page URL.
         */
        key: string;

        /**
         * Comparison operator applied to the query string value.
         */
        operator: 'contains' | 'equals' | 'exists' | 'not_equals' | 'not_exists' | 'regex';

        /**
         * Comparison value used by operators that require one. Omit for `exists` and
         * `not_exists`.
         */
        value?: string | null;
      }
    }
  }
}

export interface FlagListParams extends CursorParams {
  /**
   * Optional folder filter: a folder ID lists only the flags in that folder, and
   * `__unassigned` lists the flags in no folder. Empty values apply no filter.
   */
  folder?: '__unassigned' | '' | (string & {});

  /**
   * Case-insensitive text matched against flag ID, key, name, and description.
   */
  search?: string;

  /**
   * Order of the whole list. Names ignore case and accents and read digits as
   * numbers. Empty or omitted sorts by most recently changed. Keep it the same while
   * paging.
   */
  sort?: 'CREATED_ASC' | 'CREATED_DESC' | 'NAME_ASC' | 'NAME_DESC' | 'UPDATED_ASC' | 'UPDATED_DESC' | '';

  /**
   * Only flags in this status. Empty values apply no filter.
   */
  status?: 'archived' | 'draft' | 'off' | 'on' | '';
}

export interface FlagCreateParams {
  /**
   * Experiment settings that own the flag. Find it with `GET /experiment-settings`.
   */
  experimentSettingsId: string;

  /**
   * Stable key your code reads the flag by. Lowercase letters, digits, `-` and `_`,
   * starting with a letter or digit; at most 100 characters. Unique across the
   * account's flags and experiments; it cannot change later.
   */
  key: string;

  /**
   * `boolean` for an on/off flag (one variant, `on`, with value `true`), or
   * `multivariate` to serve one of several variants.
   */
  kind: 'boolean' | 'multivariate';

  /**
   * Human-readable name.
   */
  name: string;

  /**
   * What the flag does.
   */
  description?: string | null;

  /**
   * Percentage of eligible visitors (0 to 100) who receive a variant. A visitor
   * keeps the same variant as the rollout grows; lowering it drops visitors from the
   * flag. Defaults to 100.
   */
  rolloutPercentage?: number | null;

  /**
   * Who is eligible. Omit to target every visitor on every page.
   */
  targetingRules?: FlagCreateParams.TargetingRules | null;

  /**
   * Required for `multivariate` flags: 2 to 20 variants whose weights total 100.
   * Omit for `boolean` flags.
   */
  variants?: Array<FlagCreateParams.Variant> | null;
}

export namespace FlagCreateParams {
  /**
   * Who is eligible. Omit to target every visitor on every page.
   */
  export interface TargetingRules {
    /**
     * Glob-style URL patterns that must match for the experiment to be eligible. Each
     * pattern is either a path (`/pricing`, matched on any domain) or a host-qualified
     * pattern (`get.example.com/pricing` or `https://get.example.com/pricing`, matched
     * against the full URL so a single domain or subdomain can be targeted). Use `*`
     * to match within a path segment and `**` to match across segments. Up to 200
     * patterns; each pattern up to 2000 characters. An empty array (or omitting the
     * field) matches all URLs — equivalent to `['**']`. The host(s) targeted here must
     * also appear in the parent experiment settings' `whitelistDomains` — that
     * allowlist is what limits which domains can load your experiments (see
     * `GET /experiment-settings`). If the host is missing, the SDK refuses to load
     * there and the experiment never runs, even after `POST /experiments/{id}/start`
     * succeeds.
     */
    urlPatterns: Array<string>;

    /**
     * Reserved audience identifier. It is stored with the experiment but is not
     * evaluated by the browser or server-side experiment runtime. Use
     * `visitorProperties`, URL patterns, query parameters, or visitor status for
     * runtime eligibility.
     */
    audienceId?: string | null;

    /**
     * Additional query-string conditions that must all match for the visitor to
     * qualify.
     */
    queryParams?: Array<TargetingRules.QueryParam> | null;

    /**
     * Optional runtime targeting rules. Recognized namespaced keys read visitor
     * context (`geo.*`, `utm.*`, `initial_utm.*`, `device.*`, `time.*`,
     * `query_params.*`, `visitor_status`, and `referrer`); any other bare key reads an
     * accumulated personalization property.
     */
    visitorProperties?: unknown | null;

    /**
     * Whether the experiment should target new visitors, returning visitors, or any
     * visitor.
     */
    visitorStatus?: 'any' | 'new' | 'returning' | null;
  }

  export namespace TargetingRules {
    export interface QueryParam {
      /**
       * Query string key to inspect on the current page URL.
       */
      key: string;

      /**
       * Comparison operator applied to the query string value.
       */
      operator: 'contains' | 'equals' | 'exists' | 'not_equals' | 'not_exists' | 'regex';

      /**
       * Comparison value used by operators that require one. Omit for `exists` and
       * `not_exists`.
       */
      value?: string | null;
    }
  }

  export interface Variant {
    /**
     * Code-facing variant key, unique within the flag. Lowercase letters, digits, `-`
     * and `_`, starting with a letter or digit; at most 100 characters.
     */
    key: string;

    /**
     * Share of the flag's rollout, as a whole-number percentage. Weights must
     * total 100.
     */
    weight: number;

    /**
     * JSON value your code receives with this variant: a string, number, boolean,
     * array, object, or null. At most 4096 bytes as JSON.
     */
    value?:
      | string
      | null
      | number
      | boolean
      | Array<string | null | number | boolean | Array<unknown> | { [key: string]: unknown }>
      | { [key: string]: unknown };
  }
}

export interface FlagUpdateParams {
  /**
   * New description. Send null to clear it.
   */
  description?: string | null;

  /**
   * New name. Omit to keep it.
   */
  name?: string | null;

  /**
   * Percentage of eligible visitors (0 to 100) who receive a variant. A visitor
   * keeps the same variant as the rollout grows; lowering it drops visitors from the
   * flag. Omit to keep it.
   */
  rolloutPercentage?: number | null;

  /**
   * Replaces the targeting rules as a whole. Send null to target every visitor.
   */
  targetingRules?: FlagUpdateParams.TargetingRules | null;

  /**
   * Replaces the variant set, matched by key so existing variants keep their IDs and
   * visitors keep their assignments. While the flag is `on`, only values and weights
   * can change; stop it to add, remove, or rename variants.
   */
  variants?: Array<FlagUpdateParams.Variant> | null;
}

export namespace FlagUpdateParams {
  /**
   * Replaces the targeting rules as a whole. Send null to target every visitor.
   */
  export interface TargetingRules {
    /**
     * Glob-style URL patterns that must match for the experiment to be eligible. Each
     * pattern is either a path (`/pricing`, matched on any domain) or a host-qualified
     * pattern (`get.example.com/pricing` or `https://get.example.com/pricing`, matched
     * against the full URL so a single domain or subdomain can be targeted). Use `*`
     * to match within a path segment and `**` to match across segments. Up to 200
     * patterns; each pattern up to 2000 characters. An empty array (or omitting the
     * field) matches all URLs — equivalent to `['**']`. The host(s) targeted here must
     * also appear in the parent experiment settings' `whitelistDomains` — that
     * allowlist is what limits which domains can load your experiments (see
     * `GET /experiment-settings`). If the host is missing, the SDK refuses to load
     * there and the experiment never runs, even after `POST /experiments/{id}/start`
     * succeeds.
     */
    urlPatterns: Array<string>;

    /**
     * Reserved audience identifier. It is stored with the experiment but is not
     * evaluated by the browser or server-side experiment runtime. Use
     * `visitorProperties`, URL patterns, query parameters, or visitor status for
     * runtime eligibility.
     */
    audienceId?: string | null;

    /**
     * Additional query-string conditions that must all match for the visitor to
     * qualify.
     */
    queryParams?: Array<TargetingRules.QueryParam> | null;

    /**
     * Optional runtime targeting rules. Recognized namespaced keys read visitor
     * context (`geo.*`, `utm.*`, `initial_utm.*`, `device.*`, `time.*`,
     * `query_params.*`, `visitor_status`, and `referrer`); any other bare key reads an
     * accumulated personalization property.
     */
    visitorProperties?: unknown | null;

    /**
     * Whether the experiment should target new visitors, returning visitors, or any
     * visitor.
     */
    visitorStatus?: 'any' | 'new' | 'returning' | null;
  }

  export namespace TargetingRules {
    export interface QueryParam {
      /**
       * Query string key to inspect on the current page URL.
       */
      key: string;

      /**
       * Comparison operator applied to the query string value.
       */
      operator: 'contains' | 'equals' | 'exists' | 'not_equals' | 'not_exists' | 'regex';

      /**
       * Comparison value used by operators that require one. Omit for `exists` and
       * `not_exists`.
       */
      value?: string | null;
    }
  }

  export interface Variant {
    /**
     * Code-facing variant key, unique within the flag. Lowercase letters, digits, `-`
     * and `_`, starting with a letter or digit; at most 100 characters.
     */
    key: string;

    /**
     * Share of the flag's rollout, as a whole-number percentage. Weights must
     * total 100.
     */
    weight: number;

    /**
     * JSON value your code receives with this variant: a string, number, boolean,
     * array, object, or null. At most 4096 bytes as JSON.
     */
    value?:
      | string
      | null
      | number
      | boolean
      | Array<string | null | number | boolean | Array<unknown> | { [key: string]: unknown }>
      | { [key: string]: unknown };
  }
}

export interface FlagRolloutParams {
  /**
   * Variant to serve to every eligible visitor, from the flag's `variants`.
   */
  variantId: string;
}

export interface FlagResultsParams {
  /**
   * Calendar days to count, ending today, in the organization's reporting time zone.
   * Defaults to 30.
   */
  days?: number;

  /**
   * Event name that counts as a conversion, for example a booking. Without it, every
   * `conversions` is null.
   */
  goalEvent?: string;
}

export declare namespace Flags {
  export {
    type FlagListResponse as FlagListResponse,
    type FlagCreateResponse as FlagCreateResponse,
    type FlagRetrieveResponse as FlagRetrieveResponse,
    type FlagUpdateResponse as FlagUpdateResponse,
    type FlagDeleteResponse as FlagDeleteResponse,
    type FlagStartResponse as FlagStartResponse,
    type FlagStopResponse as FlagStopResponse,
    type FlagArchiveResponse as FlagArchiveResponse,
    type FlagRolloutResponse as FlagRolloutResponse,
    type FlagResultsResponse as FlagResultsResponse,
    type FlagEndRolloutResponse as FlagEndRolloutResponse,
    type FlagListResponsesCursor as FlagListResponsesCursor,
    type FlagListParams as FlagListParams,
    type FlagCreateParams as FlagCreateParams,
    type FlagUpdateParams as FlagUpdateParams,
    type FlagRolloutParams as FlagRolloutParams,
    type FlagResultsParams as FlagResultsParams,
  };
}
