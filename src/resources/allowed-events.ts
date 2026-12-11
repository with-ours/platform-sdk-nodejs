// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class AllowedEvents extends APIResource {
  /**
   * List every allowed event for this account. Allowed events sit between sources
   * and destinations in the dispatch flow — only inbound events whose `event` field
   * matches the `name` of an allowed event (case-insensitive) can be routed to that
   * event's `destinationIds`. Events without a matching allowed event are dropped.
   * The list is not paginated; the per-account count is bounded. System events
   * (names beginning with `$`, e.g. `$heatmap_click`) are hidden from the response —
   * only `$identify` is creatable as an allowed event. Requires API-key scope or
   * current OAuth user permission: allowedEvent:list
   */
  list(options?: RequestOptions): APIPromise<AllowedEventListResponse> {
    return this._client.get('/rest/v1/allowed-events', options);
  }

  /**
   * Create a new allowed event for this account.
   *
   * - `name` is required, trimmed, case-insensitively unique within the account, and
   *   rejected if it exceeds the platform event-name length limit.
   * - Names starting with `$` are reserved for system events. Only `$identify` is
   *   accepted.
   * - `destinationIds` is optional. Unknown ids and ids belonging to other accounts
   *   are silently filtered out at write time (the destination must exist on this
   *   account to be saved). A workflow destination (`type: Workflow`) is refused
   *   with 409, since only its workflow links it.
   *
   * Returns the full entity so callers can read the server-assigned `id`,
   * `createdAt`, and the filtered `destinationIds` without a follow-up GET. Known
   * input failures (duplicate name, name length, `$`-prefix reservation, empty name,
   * workflow destination) are returned as HTTP 409 with the reason in the response
   * `error` field. Requires API-key scope or current OAuth user permission:
   * allowedEvent:create
   */
  create(body: AllowedEventCreateParams, options?: RequestOptions): APIPromise<AllowedEventCreateResponse> {
    return this._client.post('/rest/v1/allowed-events', { body, ...options });
  }

  /**
   * Fetch a single allowed event by id. Returns 404 when no record matches the
   * supplied id or it belongs to a different account. Requires API-key scope or
   * current OAuth user permission: allowedEvent:find
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<AllowedEventRetrieveResponse> {
    return this._client.get(path`/rest/v1/allowed-events/${id}`, options);
  }

  /**
   * Partially update an allowed event. Only the fields you send are changed; omitted
   * fields keep their current value.
   *
   * - `destinationIds` is replaced wholesale when sent — the canonical way to add or
   *   remove a destination is to fetch, modify the array, and PATCH it back. Stale
   *   ids (deleted destinations or destinations on another account) are silently
   *   filtered out at write time. Workflow destinations (`type: Workflow`) the event
   *   already routes to stay even when left out, and adding a new one is refused
   *   with 409.
   * - `name` is subject to the same rules as create: case-insensitive uniqueness,
   *   length cap, `$`-prefix reservation.
   * - `trigger` accepts `null` to clear the existing value.
   *
   * Returns the full entity. Known input failures (duplicate name, length,
   * `$`-prefix, empty name, workflow destination) are returned as HTTP 409 with the
   * reason in the response `error` field. Requires API-key scope or current OAuth
   * user permission: allowedEvent:update
   */
  update(
    id: string,
    body: AllowedEventUpdateParams,
    options?: RequestOptions,
  ): APIPromise<AllowedEventUpdateResponse> {
    return this._client.patch(path`/rest/v1/allowed-events/${id}`, { body, ...options });
  }

  /**
   * Delete an allowed event. After deletion, inbound events whose `event` field
   * matches the deleted name are no longer routed and are dropped at the allow-list
   * stage of the dispatch flow. Requires API-key scope or current OAuth user
   * permission: allowedEvent:delete
   */
  delete(id: string, options?: RequestOptions): APIPromise<AllowedEventDeleteResponse> {
    return this._client.delete(path`/rest/v1/allowed-events/${id}`, options);
  }

  /**
   * Route this event to one more destination, leaving its other destinations
   * unchanged. Unlike PATCH, which replaces `destinationIds` wholesale, this cannot
   * drop a destination another caller added since you last read the event. Adding a
   * destination that is already routed changes nothing and returns the event. Find
   * destination ids with `GET /destinations`; undo with
   * `DELETE /allowed-events/{id}/destinations`. Requires API-key scope or current
   * OAuth user permission: allowedEvent:update
   */
  addDestination(
    id: string,
    body: AllowedEventAddDestinationParams,
    options?: RequestOptions,
  ): APIPromise<AllowedEventAddDestinationResponse> {
    return this._client.post(path`/rest/v1/allowed-events/${id}/destinations`, { body, ...options });
  }

  /**
   * Stop routing this event to one destination, identified by the `destinationId`
   * query parameter, leaving its other destinations unchanged. The destination and
   * the allowed event are not deleted. Removing a destination that is not routed
   * changes nothing and returns the event. Requires API-key scope or current OAuth
   * user permission: allowedEvent:update
   */
  removeDestination(
    id: string,
    params: AllowedEventRemoveDestinationParams,
    options?: RequestOptions,
  ): APIPromise<AllowedEventRemoveDestinationResponse> {
    const { destinationId } = params;
    return this._client.delete(path`/rest/v1/allowed-events/${id}/destinations`, {
      query: { destinationId },
      ...options,
    });
  }
}

export interface AllowedEventListResponse {
  entities: Array<AllowedEventListResponse.Entity>;
}

export namespace AllowedEventListResponse {
  export interface Entity {
    /**
     * Server-assigned UUID for this allowed event.
     */
    id: string;

    /**
     * ISO 8601 timestamp when the allowed event was created.
     */
    createdAt: string;

    /**
     * Destinations that receive this event. Empty array means the event is allowed but
     * routed nowhere (effectively dropped). Add or remove one destination with `POST`
     * or `DELETE /allowed-events/{id}/destinations`; PATCH replaces this list
     * wholesale.
     */
    destinationIds: Array<string>;

    /**
     * Case-insensitive event name. Inbound events whose `event` field matches this
     * value are gated through this allowed event. Reserved: names starting with `$`
     * are system events and cannot be created (except `$identify`).
     */
    name: string;

    /**
     * Optional free-form trigger description. Not used by the dispatch pipeline —
     * surfaced in the dashboard so teams can record where each event fires.
     */
    trigger?: string | null;

    /**
     * ISO 8601 timestamp of the last PATCH. Equal to createdAt on a freshly created
     * event.
     */
    updatedAt?: string | null;
  }
}

export interface AllowedEventCreateResponse {
  /**
   * Server-assigned UUID for this allowed event.
   */
  id: string;

  /**
   * ISO 8601 timestamp when the allowed event was created.
   */
  createdAt: string;

  /**
   * Destinations that receive this event. Empty array means the event is allowed but
   * routed nowhere (effectively dropped). Add or remove one destination with `POST`
   * or `DELETE /allowed-events/{id}/destinations`; PATCH replaces this list
   * wholesale.
   */
  destinationIds: Array<string>;

  /**
   * Case-insensitive event name. Inbound events whose `event` field matches this
   * value are gated through this allowed event. Reserved: names starting with `$`
   * are system events and cannot be created (except `$identify`).
   */
  name: string;

  /**
   * Optional free-form trigger description. Not used by the dispatch pipeline —
   * surfaced in the dashboard so teams can record where each event fires.
   */
  trigger?: string | null;

  /**
   * ISO 8601 timestamp of the last PATCH. Equal to createdAt on a freshly created
   * event.
   */
  updatedAt?: string | null;
}

export interface AllowedEventRetrieveResponse {
  /**
   * Server-assigned UUID for this allowed event.
   */
  id: string;

  /**
   * ISO 8601 timestamp when the allowed event was created.
   */
  createdAt: string;

  /**
   * Destinations that receive this event. Empty array means the event is allowed but
   * routed nowhere (effectively dropped). Add or remove one destination with `POST`
   * or `DELETE /allowed-events/{id}/destinations`; PATCH replaces this list
   * wholesale.
   */
  destinationIds: Array<string>;

  /**
   * Case-insensitive event name. Inbound events whose `event` field matches this
   * value are gated through this allowed event. Reserved: names starting with `$`
   * are system events and cannot be created (except `$identify`).
   */
  name: string;

  /**
   * Optional free-form trigger description. Not used by the dispatch pipeline —
   * surfaced in the dashboard so teams can record where each event fires.
   */
  trigger?: string | null;

  /**
   * ISO 8601 timestamp of the last PATCH. Equal to createdAt on a freshly created
   * event.
   */
  updatedAt?: string | null;
}

export interface AllowedEventUpdateResponse {
  /**
   * Server-assigned UUID for this allowed event.
   */
  id: string;

  /**
   * ISO 8601 timestamp when the allowed event was created.
   */
  createdAt: string;

  /**
   * Destinations that receive this event. Empty array means the event is allowed but
   * routed nowhere (effectively dropped). Add or remove one destination with `POST`
   * or `DELETE /allowed-events/{id}/destinations`; PATCH replaces this list
   * wholesale.
   */
  destinationIds: Array<string>;

  /**
   * Case-insensitive event name. Inbound events whose `event` field matches this
   * value are gated through this allowed event. Reserved: names starting with `$`
   * are system events and cannot be created (except `$identify`).
   */
  name: string;

  /**
   * Optional free-form trigger description. Not used by the dispatch pipeline —
   * surfaced in the dashboard so teams can record where each event fires.
   */
  trigger?: string | null;

  /**
   * ISO 8601 timestamp of the last PATCH. Equal to createdAt on a freshly created
   * event.
   */
  updatedAt?: string | null;
}

export type AllowedEventDeleteResponse = boolean;

export interface AllowedEventAddDestinationResponse {
  /**
   * Server-assigned UUID for this allowed event.
   */
  id: string;

  /**
   * ISO 8601 timestamp when the allowed event was created.
   */
  createdAt: string;

  /**
   * Destinations that receive this event. Empty array means the event is allowed but
   * routed nowhere (effectively dropped). Add or remove one destination with `POST`
   * or `DELETE /allowed-events/{id}/destinations`; PATCH replaces this list
   * wholesale.
   */
  destinationIds: Array<string>;

  /**
   * Case-insensitive event name. Inbound events whose `event` field matches this
   * value are gated through this allowed event. Reserved: names starting with `$`
   * are system events and cannot be created (except `$identify`).
   */
  name: string;

  /**
   * Optional free-form trigger description. Not used by the dispatch pipeline —
   * surfaced in the dashboard so teams can record where each event fires.
   */
  trigger?: string | null;

  /**
   * ISO 8601 timestamp of the last PATCH. Equal to createdAt on a freshly created
   * event.
   */
  updatedAt?: string | null;
}

export interface AllowedEventRemoveDestinationResponse {
  /**
   * Server-assigned UUID for this allowed event.
   */
  id: string;

  /**
   * ISO 8601 timestamp when the allowed event was created.
   */
  createdAt: string;

  /**
   * Destinations that receive this event. Empty array means the event is allowed but
   * routed nowhere (effectively dropped). Add or remove one destination with `POST`
   * or `DELETE /allowed-events/{id}/destinations`; PATCH replaces this list
   * wholesale.
   */
  destinationIds: Array<string>;

  /**
   * Case-insensitive event name. Inbound events whose `event` field matches this
   * value are gated through this allowed event. Reserved: names starting with `$`
   * are system events and cannot be created (except `$identify`).
   */
  name: string;

  /**
   * Optional free-form trigger description. Not used by the dispatch pipeline —
   * surfaced in the dashboard so teams can record where each event fires.
   */
  trigger?: string | null;

  /**
   * ISO 8601 timestamp of the last PATCH. Equal to createdAt on a freshly created
   * event.
   */
  updatedAt?: string | null;
}

export interface AllowedEventCreateParams {
  name: string;

  destinationIds?: Array<string> | null;
}

export interface AllowedEventUpdateParams {
  /**
   * Destinations that should receive this event. Wholesale replacement — the sent
   * list becomes the new value. Stale IDs (destinations from another account or
   * deleted destinations) are silently filtered out at write time. Send `[]` to gate
   * the event from every destination.
   */
  destinationIds?: Array<string> | null;

  /**
   * New event name. Subject to the same rules as create: case-insensitive uniqueness
   * within the account, max length enforced by the platform, and the `$`-prefix
   * reservation (only `$identify` is allowed). Omit to leave the name unchanged.
   */
  name?: string | null;

  /**
   * Free-form trigger description shown in the dashboard. Send `null` to clear. Not
   * used by the dispatch pipeline.
   */
  trigger?: string | null;
}

export interface AllowedEventAddDestinationParams {
  /**
   * A destination on this account. Use list_destinations or GET /destinations to
   * find it. A missing id and another account’s id return the same 400.
   */
  destinationId: string;
}

export interface AllowedEventRemoveDestinationParams {
  /**
   * A destination on this account. Use list_destinations or GET /destinations to
   * find it. A missing id and another account’s id return the same 400.
   */
  destinationId: string;
}

export declare namespace AllowedEvents {
  export {
    type AllowedEventListResponse as AllowedEventListResponse,
    type AllowedEventCreateResponse as AllowedEventCreateResponse,
    type AllowedEventRetrieveResponse as AllowedEventRetrieveResponse,
    type AllowedEventUpdateResponse as AllowedEventUpdateResponse,
    type AllowedEventDeleteResponse as AllowedEventDeleteResponse,
    type AllowedEventAddDestinationResponse as AllowedEventAddDestinationResponse,
    type AllowedEventRemoveDestinationResponse as AllowedEventRemoveDestinationResponse,
    type AllowedEventCreateParams as AllowedEventCreateParams,
    type AllowedEventUpdateParams as AllowedEventUpdateParams,
    type AllowedEventAddDestinationParams as AllowedEventAddDestinationParams,
    type AllowedEventRemoveDestinationParams as AllowedEventRemoveDestinationParams,
  };
}
