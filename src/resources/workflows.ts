// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Workflows extends APIResource {
  /**
   * List workflows, most recently updated first, with cursor pagination and optional
   * `search` (name) and `status` filters. Entries omit the definitions; fetch one
   * with `GET /rest/v1/workflows/{id}`. A workflow changed while you page moves to
   * the front, so it can be skipped; to change every workflow, collect the ids
   * first. Workflows need the Workflows plan feature. Requires API-key scope or
   * current OAuth user permission: workflow:list
   */
  list(
    query: WorkflowListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<WorkflowListResponsesCursor, WorkflowListResponse> {
    return this._client.getAPIList('/rest/v1/workflows', Cursor<WorkflowListResponse>, { query, ...options });
  }

  /**
   * Create a draft workflow with a name and an empty definition. Next, send its
   * trigger and steps as `definition` with `PATCH /rest/v1/workflows/{id}`, then set
   * it live with `POST /rest/v1/workflows/{id}/publish`. A `send_to_destination`
   * step needs a destination id from `GET /rest/v1/destinations`. Workflows need the
   * Workflows plan feature. Requires API-key scope or current OAuth user permission:
   * workflow:create
   */
  create(body: WorkflowCreateParams, options?: RequestOptions): APIPromise<WorkflowCreateResponse> {
    return this._client.post('/rest/v1/workflows', { body, ...options });
  }

  /**
   * Fetch a workflow with its working `definition`, the `publishedDefinition` new
   * runs use, its status, and `hasUnpublishedChanges`. Returns 404 when no workflow
   * matches the id. Workflows need the Workflows plan feature. Requires API-key
   * scope or current OAuth user permission: workflow:find
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<WorkflowRetrieveResponse> {
    return this._client.get(path`/rest/v1/workflows/${id}`, options);
  }

  /**
   * Edit a workflow name, description, or working `definition`. `definition`
   * replaces the whole working copy and is validated on save; steps that cannot run
   * yet still save, and publish reports them. A live workflow keeps running its
   * published definition until `POST /rest/v1/workflows/{id}/publish`. Workflows
   * need the Workflows plan feature. Requires API-key scope or current OAuth user
   * permission: workflow:update
   */
  update(
    id: string,
    body: WorkflowUpdateParams,
    options?: RequestOptions,
  ): APIPromise<WorkflowUpdateResponse> {
    return this._client.patch(path`/rest/v1/workflows/${id}`, { body, ...options });
  }

  /**
   * Delete a draft or paused workflow. A live workflow must be paused first with
   * `POST /rest/v1/workflows/{id}/pause`. Workflows need the Workflows plan feature.
   * Requires API-key scope or current OAuth user permission: workflow:delete
   */
  delete(id: string, options?: RequestOptions): APIPromise<WorkflowDeleteResponse> {
    return this._client.delete(path`/rest/v1/workflows/${id}`, options);
  }

  /**
   * Publish the working `definition` as the next published version and set the
   * workflow live, including a paused one. New runs start once a new org version is
   * published; by default this call publishes one right away (`publishAfter: true`),
   * together with any other unpublished changes. The request body is optional. Pause
   * it with `POST /rest/v1/workflows/{id}/pause`. Workflows need the Workflows plan
   * feature. Requires API-key scope or current OAuth user permission:
   * workflow:publish
   */
  publish(
    id: string,
    body: WorkflowPublishParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WorkflowPublishResponse> {
    return this._client.post(path`/rest/v1/workflows/${id}/publish`, { body, ...options });
  }

  /**
   * Pause a live workflow so it starts no new runs once a new org version is
   * published; by default this call publishes one right away (`publishAfter: true`).
   * It keeps its published definition; resume it with
   * `POST /rest/v1/workflows/{id}/resume`, or delete it with
   * `DELETE /rest/v1/workflows/{id}`. The request body is optional. Workflows need
   * the Workflows plan feature. Requires API-key scope or current OAuth user
   * permission: workflow:publish
   */
  pause(
    id: string,
    body: WorkflowPauseParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WorkflowPauseResponse> {
    return this._client.post(path`/rest/v1/workflows/${id}/pause`, { body, ...options });
  }

  /**
   * Set a paused workflow live again on its published definition, ignoring
   * unpublished edits; use `POST /rest/v1/workflows/{id}/publish` instead to go live
   * with them. By default this call publishes a new org version right away
   * (`publishAfter: true`). The request body is optional. Workflows need the
   * Workflows plan feature. Requires API-key scope or current OAuth user permission:
   * workflow:publish
   */
  resume(
    id: string,
    body: WorkflowResumeParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WorkflowResumeResponse> {
    return this._client.post(path`/rest/v1/workflows/${id}/resume`, { body, ...options });
  }
}

export type WorkflowListResponsesCursor = Cursor<WorkflowListResponse>;

export interface WorkflowListResponse {
  id: string;

  accountId: string;

  /**
   * True when `definition` differs from `publishedDefinition`. Always false before
   * the first publish.
   */
  hasUnpublishedChanges: boolean;

  name: string;

  /**
   * Increments on every publish; 0 until the first publish.
   */
  publishedVersion: number;

  /**
   * `draft` has never gone live; `live` starts runs when its trigger fires; `paused`
   * starts no new runs and keeps its published definition until resumed.
   */
  status: 'draft' | 'live' | 'paused';

  createdAt?: string | null;

  createdByUserId?: string | null;

  description?: string | null;

  /**
   * When the workflow was last published.
   */
  publishedAt?: string | null;

  publishedByUserId?: string | null;

  updatedAt?: string | null;

  updatedByUserId?: string | null;
}

export interface WorkflowCreateResponse {
  id: string;

  accountId: string;

  /**
   * The workflow graph: `trigger`, `entry`, optional `goal`, `startStepId`, and
   * `steps`. `trigger` is
   * `{ "type": "event", "eventName": "signup_completed", "where": <logic> }`;
   * audience, survey, and experiment triggers save but cannot publish yet. `entry`
   * is `{ "reentry": "once" | "after_exit" | "always", "who": <logic> }`. `steps`
   * holds up to 100 steps, each with a unique `id` (lowercase letters, digits, and
   * underscores) and a `type`; `next` names the following step, and null ends the
   * run. Steps that run today: `update_profile` (`set`:
   * `[{ "property", "value" }]`), `send_to_destination` (`destinationId` from
   * `GET /rest/v1/destinations`, `eventName` sent downstream), and `exit`. `delay`,
   * `wait_until`, `branch`, `split`, and `send_email` save but cannot publish yet. A
   * `<logic>` tree is
   * `{ "AND" | "OR": [...], "NOT": {...}, "condition": { "property", "operator", "value" } }`.
   * This is the working copy; edits reach new runs on the next publish.
   */
  definition: { [key: string]: unknown };

  /**
   * True when `definition` differs from `publishedDefinition`. Always false before
   * the first publish.
   */
  hasUnpublishedChanges: boolean;

  name: string;

  /**
   * Increments on every publish; 0 until the first publish.
   */
  publishedVersion: number;

  /**
   * `draft` has never gone live; `live` starts runs when its trigger fires; `paused`
   * starts no new runs and keeps its published definition until resumed.
   */
  status: 'draft' | 'live' | 'paused';

  createdAt?: string | null;

  createdByUserId?: string | null;

  description?: string | null;

  /**
   * When the workflow was last published.
   */
  publishedAt?: string | null;

  publishedByUserId?: string | null;

  /**
   * The definition new runs use. Null until the first publish.
   */
  publishedDefinition?: { [key: string]: unknown } | null;

  updatedAt?: string | null;

  updatedByUserId?: string | null;
}

export interface WorkflowRetrieveResponse {
  id: string;

  accountId: string;

  /**
   * The workflow graph: `trigger`, `entry`, optional `goal`, `startStepId`, and
   * `steps`. `trigger` is
   * `{ "type": "event", "eventName": "signup_completed", "where": <logic> }`;
   * audience, survey, and experiment triggers save but cannot publish yet. `entry`
   * is `{ "reentry": "once" | "after_exit" | "always", "who": <logic> }`. `steps`
   * holds up to 100 steps, each with a unique `id` (lowercase letters, digits, and
   * underscores) and a `type`; `next` names the following step, and null ends the
   * run. Steps that run today: `update_profile` (`set`:
   * `[{ "property", "value" }]`), `send_to_destination` (`destinationId` from
   * `GET /rest/v1/destinations`, `eventName` sent downstream), and `exit`. `delay`,
   * `wait_until`, `branch`, `split`, and `send_email` save but cannot publish yet. A
   * `<logic>` tree is
   * `{ "AND" | "OR": [...], "NOT": {...}, "condition": { "property", "operator", "value" } }`.
   * This is the working copy; edits reach new runs on the next publish.
   */
  definition: { [key: string]: unknown };

  /**
   * True when `definition` differs from `publishedDefinition`. Always false before
   * the first publish.
   */
  hasUnpublishedChanges: boolean;

  name: string;

  /**
   * Increments on every publish; 0 until the first publish.
   */
  publishedVersion: number;

  /**
   * `draft` has never gone live; `live` starts runs when its trigger fires; `paused`
   * starts no new runs and keeps its published definition until resumed.
   */
  status: 'draft' | 'live' | 'paused';

  createdAt?: string | null;

  createdByUserId?: string | null;

  description?: string | null;

  /**
   * When the workflow was last published.
   */
  publishedAt?: string | null;

  publishedByUserId?: string | null;

  /**
   * The definition new runs use. Null until the first publish.
   */
  publishedDefinition?: { [key: string]: unknown } | null;

  updatedAt?: string | null;

  updatedByUserId?: string | null;
}

export interface WorkflowUpdateResponse {
  id: string;

  accountId: string;

  /**
   * The workflow graph: `trigger`, `entry`, optional `goal`, `startStepId`, and
   * `steps`. `trigger` is
   * `{ "type": "event", "eventName": "signup_completed", "where": <logic> }`;
   * audience, survey, and experiment triggers save but cannot publish yet. `entry`
   * is `{ "reentry": "once" | "after_exit" | "always", "who": <logic> }`. `steps`
   * holds up to 100 steps, each with a unique `id` (lowercase letters, digits, and
   * underscores) and a `type`; `next` names the following step, and null ends the
   * run. Steps that run today: `update_profile` (`set`:
   * `[{ "property", "value" }]`), `send_to_destination` (`destinationId` from
   * `GET /rest/v1/destinations`, `eventName` sent downstream), and `exit`. `delay`,
   * `wait_until`, `branch`, `split`, and `send_email` save but cannot publish yet. A
   * `<logic>` tree is
   * `{ "AND" | "OR": [...], "NOT": {...}, "condition": { "property", "operator", "value" } }`.
   * This is the working copy; edits reach new runs on the next publish.
   */
  definition: { [key: string]: unknown };

  /**
   * True when `definition` differs from `publishedDefinition`. Always false before
   * the first publish.
   */
  hasUnpublishedChanges: boolean;

  name: string;

  /**
   * Increments on every publish; 0 until the first publish.
   */
  publishedVersion: number;

  /**
   * `draft` has never gone live; `live` starts runs when its trigger fires; `paused`
   * starts no new runs and keeps its published definition until resumed.
   */
  status: 'draft' | 'live' | 'paused';

  createdAt?: string | null;

  createdByUserId?: string | null;

  description?: string | null;

  /**
   * When the workflow was last published.
   */
  publishedAt?: string | null;

  publishedByUserId?: string | null;

  /**
   * The definition new runs use. Null until the first publish.
   */
  publishedDefinition?: { [key: string]: unknown } | null;

  updatedAt?: string | null;

  updatedByUserId?: string | null;
}

export interface WorkflowDeleteResponse {
  id: string;

  deleted: true;
}

export interface WorkflowPublishResponse {
  /**
   * `published` when a new version went out with this change; `pending_publish` when
   * it waits for the next version publish.
   */
  publishStatus: 'published' | 'pending_publish';

  workflow: WorkflowPublishResponse.Workflow;

  /**
   * Unpublished version changes found when the change was made, including this one.
   * Null when no publish was requested or the changes could not be counted.
   */
  concurrentVersionChanges?: number | null;

  /**
   * Why the change waits, when `publishStatus` is `pending_publish`: `not_requested`
   * (`publishAfter: false`), `impersonation` (a support session never publishes),
   * `no_publish_access` (the key lacks `version:publish`), `no_changes`,
   * `blocked_by_configuration` (your setup blocks publishing, most often a web
   * source with no allowed domains; fix it in Settings, then publish a version), or
   * `publish_failed` (try `POST /rest/v1/versions`). Null when published.
   */
  pendingReason?:
    | 'not_requested'
    | 'impersonation'
    | 'no_publish_access'
    | 'no_changes'
    | 'blocked_by_configuration'
    | 'publish_failed'
    | null;
}

export namespace WorkflowPublishResponse {
  export interface Workflow {
    id: string;

    accountId: string;

    /**
     * The workflow graph: `trigger`, `entry`, optional `goal`, `startStepId`, and
     * `steps`. `trigger` is
     * `{ "type": "event", "eventName": "signup_completed", "where": <logic> }`;
     * audience, survey, and experiment triggers save but cannot publish yet. `entry`
     * is `{ "reentry": "once" | "after_exit" | "always", "who": <logic> }`. `steps`
     * holds up to 100 steps, each with a unique `id` (lowercase letters, digits, and
     * underscores) and a `type`; `next` names the following step, and null ends the
     * run. Steps that run today: `update_profile` (`set`:
     * `[{ "property", "value" }]`), `send_to_destination` (`destinationId` from
     * `GET /rest/v1/destinations`, `eventName` sent downstream), and `exit`. `delay`,
     * `wait_until`, `branch`, `split`, and `send_email` save but cannot publish yet. A
     * `<logic>` tree is
     * `{ "AND" | "OR": [...], "NOT": {...}, "condition": { "property", "operator", "value" } }`.
     * This is the working copy; edits reach new runs on the next publish.
     */
    definition: { [key: string]: unknown };

    /**
     * True when `definition` differs from `publishedDefinition`. Always false before
     * the first publish.
     */
    hasUnpublishedChanges: boolean;

    name: string;

    /**
     * Increments on every publish; 0 until the first publish.
     */
    publishedVersion: number;

    /**
     * `draft` has never gone live; `live` starts runs when its trigger fires; `paused`
     * starts no new runs and keeps its published definition until resumed.
     */
    status: 'draft' | 'live' | 'paused';

    createdAt?: string | null;

    createdByUserId?: string | null;

    description?: string | null;

    /**
     * When the workflow was last published.
     */
    publishedAt?: string | null;

    publishedByUserId?: string | null;

    /**
     * The definition new runs use. Null until the first publish.
     */
    publishedDefinition?: { [key: string]: unknown } | null;

    updatedAt?: string | null;

    updatedByUserId?: string | null;
  }
}

export interface WorkflowPauseResponse {
  /**
   * `published` when a new version went out with this change; `pending_publish` when
   * it waits for the next version publish.
   */
  publishStatus: 'published' | 'pending_publish';

  workflow: WorkflowPauseResponse.Workflow;

  /**
   * Unpublished version changes found when the change was made, including this one.
   * Null when no publish was requested or the changes could not be counted.
   */
  concurrentVersionChanges?: number | null;

  /**
   * Why the change waits, when `publishStatus` is `pending_publish`: `not_requested`
   * (`publishAfter: false`), `impersonation` (a support session never publishes),
   * `no_publish_access` (the key lacks `version:publish`), `no_changes`,
   * `blocked_by_configuration` (your setup blocks publishing, most often a web
   * source with no allowed domains; fix it in Settings, then publish a version), or
   * `publish_failed` (try `POST /rest/v1/versions`). Null when published.
   */
  pendingReason?:
    | 'not_requested'
    | 'impersonation'
    | 'no_publish_access'
    | 'no_changes'
    | 'blocked_by_configuration'
    | 'publish_failed'
    | null;
}

export namespace WorkflowPauseResponse {
  export interface Workflow {
    id: string;

    accountId: string;

    /**
     * The workflow graph: `trigger`, `entry`, optional `goal`, `startStepId`, and
     * `steps`. `trigger` is
     * `{ "type": "event", "eventName": "signup_completed", "where": <logic> }`;
     * audience, survey, and experiment triggers save but cannot publish yet. `entry`
     * is `{ "reentry": "once" | "after_exit" | "always", "who": <logic> }`. `steps`
     * holds up to 100 steps, each with a unique `id` (lowercase letters, digits, and
     * underscores) and a `type`; `next` names the following step, and null ends the
     * run. Steps that run today: `update_profile` (`set`:
     * `[{ "property", "value" }]`), `send_to_destination` (`destinationId` from
     * `GET /rest/v1/destinations`, `eventName` sent downstream), and `exit`. `delay`,
     * `wait_until`, `branch`, `split`, and `send_email` save but cannot publish yet. A
     * `<logic>` tree is
     * `{ "AND" | "OR": [...], "NOT": {...}, "condition": { "property", "operator", "value" } }`.
     * This is the working copy; edits reach new runs on the next publish.
     */
    definition: { [key: string]: unknown };

    /**
     * True when `definition` differs from `publishedDefinition`. Always false before
     * the first publish.
     */
    hasUnpublishedChanges: boolean;

    name: string;

    /**
     * Increments on every publish; 0 until the first publish.
     */
    publishedVersion: number;

    /**
     * `draft` has never gone live; `live` starts runs when its trigger fires; `paused`
     * starts no new runs and keeps its published definition until resumed.
     */
    status: 'draft' | 'live' | 'paused';

    createdAt?: string | null;

    createdByUserId?: string | null;

    description?: string | null;

    /**
     * When the workflow was last published.
     */
    publishedAt?: string | null;

    publishedByUserId?: string | null;

    /**
     * The definition new runs use. Null until the first publish.
     */
    publishedDefinition?: { [key: string]: unknown } | null;

    updatedAt?: string | null;

    updatedByUserId?: string | null;
  }
}

export interface WorkflowResumeResponse {
  /**
   * `published` when a new version went out with this change; `pending_publish` when
   * it waits for the next version publish.
   */
  publishStatus: 'published' | 'pending_publish';

  workflow: WorkflowResumeResponse.Workflow;

  /**
   * Unpublished version changes found when the change was made, including this one.
   * Null when no publish was requested or the changes could not be counted.
   */
  concurrentVersionChanges?: number | null;

  /**
   * Why the change waits, when `publishStatus` is `pending_publish`: `not_requested`
   * (`publishAfter: false`), `impersonation` (a support session never publishes),
   * `no_publish_access` (the key lacks `version:publish`), `no_changes`,
   * `blocked_by_configuration` (your setup blocks publishing, most often a web
   * source with no allowed domains; fix it in Settings, then publish a version), or
   * `publish_failed` (try `POST /rest/v1/versions`). Null when published.
   */
  pendingReason?:
    | 'not_requested'
    | 'impersonation'
    | 'no_publish_access'
    | 'no_changes'
    | 'blocked_by_configuration'
    | 'publish_failed'
    | null;
}

export namespace WorkflowResumeResponse {
  export interface Workflow {
    id: string;

    accountId: string;

    /**
     * The workflow graph: `trigger`, `entry`, optional `goal`, `startStepId`, and
     * `steps`. `trigger` is
     * `{ "type": "event", "eventName": "signup_completed", "where": <logic> }`;
     * audience, survey, and experiment triggers save but cannot publish yet. `entry`
     * is `{ "reentry": "once" | "after_exit" | "always", "who": <logic> }`. `steps`
     * holds up to 100 steps, each with a unique `id` (lowercase letters, digits, and
     * underscores) and a `type`; `next` names the following step, and null ends the
     * run. Steps that run today: `update_profile` (`set`:
     * `[{ "property", "value" }]`), `send_to_destination` (`destinationId` from
     * `GET /rest/v1/destinations`, `eventName` sent downstream), and `exit`. `delay`,
     * `wait_until`, `branch`, `split`, and `send_email` save but cannot publish yet. A
     * `<logic>` tree is
     * `{ "AND" | "OR": [...], "NOT": {...}, "condition": { "property", "operator", "value" } }`.
     * This is the working copy; edits reach new runs on the next publish.
     */
    definition: { [key: string]: unknown };

    /**
     * True when `definition` differs from `publishedDefinition`. Always false before
     * the first publish.
     */
    hasUnpublishedChanges: boolean;

    name: string;

    /**
     * Increments on every publish; 0 until the first publish.
     */
    publishedVersion: number;

    /**
     * `draft` has never gone live; `live` starts runs when its trigger fires; `paused`
     * starts no new runs and keeps its published definition until resumed.
     */
    status: 'draft' | 'live' | 'paused';

    createdAt?: string | null;

    createdByUserId?: string | null;

    description?: string | null;

    /**
     * When the workflow was last published.
     */
    publishedAt?: string | null;

    publishedByUserId?: string | null;

    /**
     * The definition new runs use. Null until the first publish.
     */
    publishedDefinition?: { [key: string]: unknown } | null;

    updatedAt?: string | null;

    updatedByUserId?: string | null;
  }
}

export interface WorkflowListParams extends CursorParams {
  /**
   * Case-insensitive match on the workflow name.
   */
  search?: string;

  /**
   * `draft` has never gone live; `live` starts runs when its trigger fires; `paused`
   * starts no new runs and keeps its published definition until resumed.
   */
  status?: 'draft' | 'live' | 'paused';
}

export interface WorkflowCreateParams {
  /**
   * Workflow name shown in the dashboard.
   */
  name: string;

  /**
   * What the workflow is for, shown under its name.
   */
  description?: string;
}

export interface WorkflowUpdateParams {
  /**
   * The workflow graph: `trigger`, `entry`, optional `goal`, `startStepId`, and
   * `steps`. `trigger` is
   * `{ "type": "event", "eventName": "signup_completed", "where": <logic> }`;
   * audience, survey, and experiment triggers save but cannot publish yet. `entry`
   * is `{ "reentry": "once" | "after_exit" | "always", "who": <logic> }`. `steps`
   * holds up to 100 steps, each with a unique `id` (lowercase letters, digits, and
   * underscores) and a `type`; `next` names the following step, and null ends the
   * run. Steps that run today: `update_profile` (`set`:
   * `[{ "property", "value" }]`), `send_to_destination` (`destinationId` from
   * `GET /rest/v1/destinations`, `eventName` sent downstream), and `exit`. `delay`,
   * `wait_until`, `branch`, `split`, and `send_email` save but cannot publish yet. A
   * `<logic>` tree is
   * `{ "AND" | "OR": [...], "NOT": {...}, "condition": { "property", "operator", "value" } }`.
   * Replaces the whole working copy. It is validated on save, and errors name the
   * failing path. A live workflow keeps running its published definition until the
   * next publish.
   */
  definition?: { [key: string]: unknown };

  /**
   * New description; null clears it.
   */
  description?: string | null;

  /**
   * New workflow name.
   */
  name?: string;
}

export interface WorkflowPublishParams {
  /**
   * Publish a new org version right away so the change reaches incoming events.
   * Defaults to true. Needs version publish access; without it, or when `false`, the
   * change waits for the next version publish, `publishStatus` is `pending_publish`,
   * and `pendingReason` says why. Other unpublished changes go out in the same
   * version.
   */
  publishAfter?: boolean;
}

export interface WorkflowPauseParams {
  /**
   * Publish a new org version right away so the change reaches incoming events.
   * Defaults to true. Needs version publish access; without it, or when `false`, the
   * change waits for the next version publish, `publishStatus` is `pending_publish`,
   * and `pendingReason` says why. Other unpublished changes go out in the same
   * version.
   */
  publishAfter?: boolean;
}

export interface WorkflowResumeParams {
  /**
   * Publish a new org version right away so the change reaches incoming events.
   * Defaults to true. Needs version publish access; without it, or when `false`, the
   * change waits for the next version publish, `publishStatus` is `pending_publish`,
   * and `pendingReason` says why. Other unpublished changes go out in the same
   * version.
   */
  publishAfter?: boolean;
}

export declare namespace Workflows {
  export {
    type WorkflowListResponse as WorkflowListResponse,
    type WorkflowCreateResponse as WorkflowCreateResponse,
    type WorkflowRetrieveResponse as WorkflowRetrieveResponse,
    type WorkflowUpdateResponse as WorkflowUpdateResponse,
    type WorkflowDeleteResponse as WorkflowDeleteResponse,
    type WorkflowPublishResponse as WorkflowPublishResponse,
    type WorkflowPauseResponse as WorkflowPauseResponse,
    type WorkflowResumeResponse as WorkflowResumeResponse,
    type WorkflowListResponsesCursor as WorkflowListResponsesCursor,
    type WorkflowListParams as WorkflowListParams,
    type WorkflowCreateParams as WorkflowCreateParams,
    type WorkflowUpdateParams as WorkflowUpdateParams,
    type WorkflowPublishParams as WorkflowPublishParams,
    type WorkflowPauseParams as WorkflowPauseParams,
    type WorkflowResumeParams as WorkflowResumeParams,
  };
}
