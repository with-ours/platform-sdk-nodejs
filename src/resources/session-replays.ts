// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class SessionReplays extends APIResource {
  /**
   * List recorded sessions for a date range. Filter by event, page, visitor, UTM
   * fields, or an explicit JSON-encoded session ID list. Use `pagination.nextCursor`
   * to retrieve the next page. Requires API-key scope or current OAuth user
   * permission: web-analytics:view
   */
  list(query: SessionReplayListParams, options?: RequestOptions): APIPromise<SessionReplayListResponse> {
    return this._client.get('/rest/v1/session-replays', { query, ...options });
  }

  /**
   * Return the total number of replay-bearing sessions and a daily timeseries for
   * the requested date range. Requires API-key scope or current OAuth user
   * permission: web-analytics:view
   */
  overview(
    query: SessionReplayOverviewParams,
    options?: RequestOptions,
  ): APIPromise<SessionReplayOverviewResponse> {
    return this._client.get('/rest/v1/session-replays/overview', { query, ...options });
  }
}

export interface SessionReplayListResponse {
  /**
   * Recorded sessions, newest first.
   */
  items: Array<SessionReplayListResponse.Item>;

  pagination: SessionReplayListResponse.Pagination;
}

export namespace SessionReplayListResponse {
  export interface Item {
    date: string;

    duration: number | null;

    eventCount: number | null;

    pageCount: number | null;

    sessionId: string;

    startTime: string | null;

    visitorId: string;
  }

  export interface Pagination {
    hasMore: boolean;

    nextCursor?: string | null;
  }
}

export interface SessionReplayOverviewResponse {
  /**
   * Recorded sessions per day. Days with no recordings are omitted.
   */
  timeseries: Array<SessionReplayOverviewResponse.Timesery>;

  /**
   * Distinct recorded sessions in the window, summed across days.
   */
  totalReplays: number;
}

export namespace SessionReplayOverviewResponse {
  export interface Timesery {
    date: string;

    value: number;
  }
}

export interface SessionReplayListParams {
  /**
   * Inclusive lower bound of the replay window as a UTC calendar day in `YYYY-MM-DD`
   * format. The window must be 60 days or fewer.
   */
  from: string;

  /**
   * Inclusive upper bound of the replay window as a UTC calendar day in `YYYY-MM-DD`
   * format. The window must be 60 days or fewer.
   */
  to: string;

  /**
   * Opaque pagination cursor from pagination.nextCursor in the previous response. Do
   * not decode or modify it. Malformed cursors return 400 Bad Request.
   */
  cursor?: string;

  /**
   * Keep sessions in which this event fired, such as `form_submit`.
   */
  eventName?: string;

  /**
   * JSON-encoded versioned analytics filter in an HTTP query string, or an object in
   * MCP. Uses the shared analytics catalog property IDs and operators, including
   * event, session, and custom properties.
   */
  filter?: string;

  /**
   * Maximum sessions to return, from 1 to 100. Defaults to 25.
   */
  limit?: number;

  /**
   * Keep sessions that viewed this page path, such as `/pricing`.
   */
  pathname?: string;

  /**
   * Return only these sessions: a JSON-encoded array in an HTTP query string, or an
   * array in MCP. Maximum 100 session IDs. With this filter, `from` and `to` may be
   * up to 362 days apart instead of 60.
   */
  sessionIds?: string;

  /**
   * Keep sessions whose UTM campaign matches this value exactly.
   */
  utmCampaign?: string;

  /**
   * Keep sessions whose UTM content matches this value exactly.
   */
  utmContent?: string;

  /**
   * Keep sessions whose UTM medium matches this value exactly.
   */
  utmMedium?: string;

  /**
   * Keep sessions whose UTM name matches this value exactly.
   */
  utmName?: string;

  /**
   * Keep sessions whose UTM source matches this value exactly.
   */
  utmSource?: string;

  /**
   * Keep sessions whose UTM term matches this value exactly.
   */
  utmTerm?: string;

  /**
   * Keep only one visitor's sessions. Use a `visitorId` from a list row or profile.
   */
  visitorId?: string;
}

export interface SessionReplayOverviewParams {
  /**
   * Inclusive lower bound of the replay window as a UTC calendar day in `YYYY-MM-DD`
   * format. The window must be 60 days or fewer.
   */
  from: string;

  /**
   * Inclusive upper bound of the replay window as a UTC calendar day in `YYYY-MM-DD`
   * format. The window must be 60 days or fewer.
   */
  to: string;
}

export declare namespace SessionReplays {
  export {
    type SessionReplayListResponse as SessionReplayListResponse,
    type SessionReplayOverviewResponse as SessionReplayOverviewResponse,
    type SessionReplayListParams as SessionReplayListParams,
    type SessionReplayOverviewParams as SessionReplayOverviewParams,
  };
}
