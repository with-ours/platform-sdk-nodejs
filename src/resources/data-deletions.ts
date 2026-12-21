// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class DataDeletions extends APIResource {
  /**
   * Queue a permanent deletion of everything Ours stores about the people these
   * visitor IDs, emails, or external IDs identify: events, dispatches, visitor
   * profiles, sessions, session replays, and caches. Up to 2,000 identifiers,
   * matched inside your account only and never by IP address. Send a unique
   * `clientRequestKey`: retrying with the same key and body returns the original
   * deletion, and the same key with a different body returns 409. Set `dryRun` to
   * see what would be deleted without deleting anything. Poll
   * `GET /rest/v1/data-deletions/{id}` for progress. Requires the
   * privacy:delete-subject-data scope, which only admins hold by default. Requires
   * API-key scope or current OAuth user permission: privacy:delete-subject-data
   */
  create(body: DataDeletionCreateParams, options?: RequestOptions): APIPromise<DataDeletionCreateResponse> {
    return this._client.post('/rest/v1/data-deletions', { body, ...options });
  }

  /**
   * Retrieve a deletion's state, its Mixpanel-style task status, how many visitors
   * it matched, and its progress in each store. It never returns the identifiers you
   * sent. Another account's deletion returns 404. Requires API-key scope or current
   * OAuth user permission: privacy:delete-subject-data
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<DataDeletionRetrieveResponse> {
    return this._client.get(path`/rest/v1/data-deletions/${id}`, options);
  }

  /**
   * Stop a deletion before anything is deleted. A pending deletion becomes
   * `canceled` at once. One a run has picked up but not started deleting keeps its
   * state with `cancelRequested: true` until the run stops, then becomes `canceled`.
   * Canceling a canceled deletion returns it again. Poll
   * `GET /rest/v1/data-deletions/{id}` to see it end. Another account's deletion
   * returns 404. Requires API-key scope or current OAuth user permission:
   * privacy:delete-subject-data
   */
  cancel(id: string, options?: RequestOptions): APIPromise<DataDeletionCancelResponse> {
    return this._client.post(path`/rest/v1/data-deletions/${id}/cancel`, options);
  }
}

export interface DataDeletionCreateResponse {
  /**
   * Data deletion ID.
   */
  id: string;

  /**
   * Whether a cancel can still stop it before anything is deleted.
   */
  cancelable: boolean;

  /**
   * Whether a cancel was requested.
   */
  cancelRequested: boolean;

  /**
   * The regulation the request was made under.
   */
  complianceType: 'GDPR' | 'CCPA';

  /**
   * ISO 8601 timestamp when the request was created.
   */
  createdAt: string;

  /**
   * Whether this request only reports what it would delete.
   */
  dryRun: boolean;

  /**
   * A fixed message when the deletion failed or is retrying, or null.
   */
  error: string | null;

  /**
   * ISO 8601 timestamp when it reached a final state, or null.
   */
  finishedAt: string | null;

  /**
   * Distinct visitors the identifiers resolved to. A request that matched no
   * visitors completes at once.
   */
  matchedVisitorCount: number;

  /**
   * Whether a failed attempt will be retried automatically.
   */
  retrying: boolean;

  /**
   * ISO 8601 timestamp when a run started on it, or null.
   */
  startedAt: string | null;

  /**
   * pending until a run picks it up, planning while it finds the rows, running while
   * it deletes, verifying while it re-reads every store, then completed, failed, or
   * canceled.
   */
  state: 'pending' | 'planning' | 'running' | 'verifying' | 'completed' | 'failed' | 'canceled';

  /**
   * The same state as a Mixpanel GDPR API task status.
   */
  status: 'PENDING' | 'STAGING' | 'STARTED' | 'SUCCESS' | 'FAILURE' | 'REVOKED';

  /**
   * Progress in each store. Empty until the deletion is planned.
   */
  stores: Array<DataDeletionCreateResponse.Store>;

  /**
   * ISO 8601 timestamp of the last change.
   */
  updatedAt: string;
}

export namespace DataDeletionCreateResponse {
  export interface Store {
    /**
     * planned before deletion, deleted once removed, verified once a re-read found
     * nothing left, skipped when the store held nothing, failed on error.
     */
    status: 'planned' | 'skipped' | 'deleted' | 'verified' | 'failed';

    /**
     * Where Ours keeps this copy of the data.
     */
    store: 'events' | 'dispatches' | 'visitorProfiles' | 'sessions' | 'sessionReplays' | 'caches';
  }
}

export interface DataDeletionRetrieveResponse {
  /**
   * Data deletion ID.
   */
  id: string;

  /**
   * Whether a cancel can still stop it before anything is deleted.
   */
  cancelable: boolean;

  /**
   * Whether a cancel was requested.
   */
  cancelRequested: boolean;

  /**
   * The regulation the request was made under.
   */
  complianceType: 'GDPR' | 'CCPA';

  /**
   * ISO 8601 timestamp when the request was created.
   */
  createdAt: string;

  /**
   * Whether this request only reports what it would delete.
   */
  dryRun: boolean;

  /**
   * A fixed message when the deletion failed or is retrying, or null.
   */
  error: string | null;

  /**
   * ISO 8601 timestamp when it reached a final state, or null.
   */
  finishedAt: string | null;

  /**
   * Distinct visitors the identifiers resolved to. A request that matched no
   * visitors completes at once.
   */
  matchedVisitorCount: number;

  /**
   * Whether a failed attempt will be retried automatically.
   */
  retrying: boolean;

  /**
   * ISO 8601 timestamp when a run started on it, or null.
   */
  startedAt: string | null;

  /**
   * pending until a run picks it up, planning while it finds the rows, running while
   * it deletes, verifying while it re-reads every store, then completed, failed, or
   * canceled.
   */
  state: 'pending' | 'planning' | 'running' | 'verifying' | 'completed' | 'failed' | 'canceled';

  /**
   * The same state as a Mixpanel GDPR API task status.
   */
  status: 'PENDING' | 'STAGING' | 'STARTED' | 'SUCCESS' | 'FAILURE' | 'REVOKED';

  /**
   * Progress in each store. Empty until the deletion is planned.
   */
  stores: Array<DataDeletionRetrieveResponse.Store>;

  /**
   * ISO 8601 timestamp of the last change.
   */
  updatedAt: string;
}

export namespace DataDeletionRetrieveResponse {
  export interface Store {
    /**
     * planned before deletion, deleted once removed, verified once a re-read found
     * nothing left, skipped when the store held nothing, failed on error.
     */
    status: 'planned' | 'skipped' | 'deleted' | 'verified' | 'failed';

    /**
     * Where Ours keeps this copy of the data.
     */
    store: 'events' | 'dispatches' | 'visitorProfiles' | 'sessions' | 'sessionReplays' | 'caches';
  }
}

export interface DataDeletionCancelResponse {
  /**
   * Data deletion ID.
   */
  id: string;

  /**
   * Whether a cancel can still stop it before anything is deleted.
   */
  cancelable: boolean;

  /**
   * Whether a cancel was requested.
   */
  cancelRequested: boolean;

  /**
   * The regulation the request was made under.
   */
  complianceType: 'GDPR' | 'CCPA';

  /**
   * ISO 8601 timestamp when the request was created.
   */
  createdAt: string;

  /**
   * Whether this request only reports what it would delete.
   */
  dryRun: boolean;

  /**
   * A fixed message when the deletion failed or is retrying, or null.
   */
  error: string | null;

  /**
   * ISO 8601 timestamp when it reached a final state, or null.
   */
  finishedAt: string | null;

  /**
   * Distinct visitors the identifiers resolved to. A request that matched no
   * visitors completes at once.
   */
  matchedVisitorCount: number;

  /**
   * Whether a failed attempt will be retried automatically.
   */
  retrying: boolean;

  /**
   * ISO 8601 timestamp when a run started on it, or null.
   */
  startedAt: string | null;

  /**
   * pending until a run picks it up, planning while it finds the rows, running while
   * it deletes, verifying while it re-reads every store, then completed, failed, or
   * canceled.
   */
  state: 'pending' | 'planning' | 'running' | 'verifying' | 'completed' | 'failed' | 'canceled';

  /**
   * The same state as a Mixpanel GDPR API task status.
   */
  status: 'PENDING' | 'STAGING' | 'STARTED' | 'SUCCESS' | 'FAILURE' | 'REVOKED';

  /**
   * Progress in each store. Empty until the deletion is planned.
   */
  stores: Array<DataDeletionCancelResponse.Store>;

  /**
   * ISO 8601 timestamp of the last change.
   */
  updatedAt: string;
}

export namespace DataDeletionCancelResponse {
  export interface Store {
    /**
     * planned before deletion, deleted once removed, verified once a re-read found
     * nothing left, skipped when the store held nothing, failed on error.
     */
    status: 'planned' | 'skipped' | 'deleted' | 'verified' | 'failed';

    /**
     * Where Ours keeps this copy of the data.
     */
    store: 'events' | 'dispatches' | 'visitorProfiles' | 'sessions' | 'sessionReplays' | 'caches';
  }
}

export interface DataDeletionCreateParams {
  /**
   * Your unique key for this request, such as a UUID. Retrying with the same key and
   * body returns the original request; the same key with a different body
   * returns 409.
   */
  clientRequestKey: string;

  /**
   * The regulation the request is made under. Recorded with the request.
   */
  complianceType: 'GDPR' | 'CCPA';

  /**
   * Resolve the identifiers and report what would be deleted without deleting
   * anything. Defaults to false.
   */
  dryRun?: boolean;

  /**
   * Email addresses whose visitors to delete. Matched case-insensitively against the
   * emails your sources sent. Up to 2,000 across visitorIds, emails, and externalIds
   * together.
   */
  emails?: Array<string>;

  /**
   * External user IDs whose visitors to delete, as your sources sent them (ingest
   * trims and keeps up to 2,000 characters). Up to 2,000 across visitorIds, emails,
   * and externalIds together.
   */
  externalIds?: Array<string>;

  /**
   * Exact Ours visitor IDs to delete. Leading and trailing spaces are significant.
   * Up to 2,000 across visitorIds, emails, and externalIds together.
   */
  visitorIds?: Array<string>;
}

export declare namespace DataDeletions {
  export {
    type DataDeletionCreateResponse as DataDeletionCreateResponse,
    type DataDeletionRetrieveResponse as DataDeletionRetrieveResponse,
    type DataDeletionCancelResponse as DataDeletionCancelResponse,
    type DataDeletionCreateParams as DataDeletionCreateParams,
  };
}
