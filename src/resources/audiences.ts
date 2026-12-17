// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Audiences extends APIResource {
  /**
   * List audiences, newest first, with their rules and sync destinations. Supports
   * cursor pagination and a case-insensitive `search` on the name. Responses
   * describe who an audience selects; they never contain the people in it. Requires
   * API-key scope or current OAuth user permission: audienceBuilder:list
   */
  list(
    query: AudienceListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AudienceListResponsesCursor, AudienceListResponse> {
    return this._client.getAPIList('/rest/v1/audiences', Cursor<AudienceListResponse>, { query, ...options });
  }

  /**
   * Create an audience from visitor conditions, event conditions, or both.
   * Membership is computed from your collected data whenever the audience is used.
   * Creating one sends nothing to any platform; choose sync destinations afterwards
   * with `PATCH /rest/v1/audiences/{id}`. Event names come from
   * `GET /rest/v1/allowed-events`. Retrying creates a second audience. Requires
   * API-key scope or current OAuth user permission: audienceBuilder:create
   */
  create(body: AudienceCreateParams, options?: RequestOptions): APIPromise<AudienceCreateResponse> {
    return this._client.post('/rest/v1/audiences', { body, ...options });
  }

  /**
   * Fetch one audience with its `visitorLogic`, `eventPerformedLogic`, and
   * `syncDestinationIds`. Returns 404 when no audience matches the id. Requires
   * API-key scope or current OAuth user permission: audienceBuilder:find
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<AudienceRetrieveResponse> {
    return this._client.get(path`/rest/v1/audiences/${id}`, options);
  }

  /**
   * Update an audience name, rules, or sync destinations. `visitorLogic`,
   * `eventPerformedLogic`, and `syncDestinationIds` are each replaced whole when
   * sent. On an audience that already syncs, rule changes apply to its next daily
   * sync.
   *
   * `syncDestinationIds` chooses which advertising and messaging platforms receive
   * the identifiers of the people in this audience once a day. Adding a destination
   * also needs the `audienceBuilder:sync` permission, and a person must first have
   * accepted the data-sharing terms for this audience in the dashboard; the API
   * cannot accept them. Send an empty list to stop syncing, which also clears that
   * acceptance. Requires API-key scope or current OAuth user permission:
   * audienceBuilder:update
   */
  update(
    id: string,
    body: AudienceUpdateParams,
    options?: RequestOptions,
  ): APIPromise<AudienceUpdateResponse> {
    return this._client.patch(path`/rest/v1/audiences/${id}`, { body, ...options });
  }

  /**
   * Permanently delete an audience and stop its daily syncs. People already sent to
   * a platform stay there until you remove them on that platform. To pause syncing
   * instead, send an empty `syncDestinationIds` with
   * `PATCH /rest/v1/audiences/{id}`. Requires API-key scope or current OAuth user
   * permission: audienceBuilder:delete
   */
  delete(id: string, options?: RequestOptions): APIPromise<AudienceDeleteResponse> {
    return this._client.delete(path`/rest/v1/audiences/${id}`, options);
  }

  /**
   * Copy an audience and its rules. The copy gets a new neutral `exportName` and no
   * sync destinations, so it sends nothing until you choose some. Requires API-key
   * scope or current OAuth user permission: audienceBuilder:create,
   * audienceBuilder:find
   */
  duplicate(id: string, options?: RequestOptions): APIPromise<AudienceDuplicateResponse> {
    return this._client.post(path`/rest/v1/audiences/${id}/duplicate`, options);
  }
}

export type AudienceListResponsesCursor = Cursor<AudienceListResponse>;

export interface AudienceListResponse {
  id: string;

  createdAt: string;

  /**
   * Internal name. Never sent to a destination.
   */
  name: string;

  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep.
   */
  eventPerformedLogic?: AudienceListResponse.EventPerformedLogic | null;

  /**
   * The only name ad platforms and CSV files see. Must be unique among your
   * audiences after formatting for destinations. Names are lowercased, spaces become
   * hyphens, and underscores are preserved. Sync requires Latin letters or digits.
   * The formatted name can be up to 255 characters. Avoid names that reveal who is
   * in the audience.
   */
  exportName?: string | null;

  /**
   * Acceptance of the data-sharing terms in the dashboard. Null until a person
   * accepts them, and again after the last destination is removed.
   */
  syncAcknowledgement?: AudienceListResponse.SyncAcknowledgement | null;

  /**
   * Audience destinations that receive this audience once a day.
   */
  syncDestinationIds?: Array<string> | null;

  updatedAt?: string | null;

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep.
   */
  visitorLogic?: AudienceListResponse.VisitorLogic | null;
}

export namespace AudienceListResponse {
  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep.
   */
  export interface EventPerformedLogic {
    /**
     * All child nodes must match.
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    eventPerformedCondition?: EventPerformedLogic.EventPerformedCondition | null;

    /**
     * Negates a single child node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match.
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace EventPerformedLogic {
    export interface EventPerformedCondition {
      /**
       * Number of matching events to compare against.
       */
      count: number;

      /**
       * How the number of matching events is compared.
       */
      countOperator: 'Is' | 'IsNot' | 'GreaterThan' | 'GreaterThanOrEqual' | 'LessThan' | 'LessThanOrEqual';

      /**
       * Event name to count, as listed by `GET /rest/v1/allowed-events`.
       */
      eventName: string;

      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      conditions?: EventPerformedCondition.Conditions | null;

      /**
       * Count only events from the last N days. Null or omitted counts all events.
       */
      inLastDays?: number | null;
    }

    export namespace EventPerformedCondition {
      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      export interface Conditions {
        /**
         * All child nodes must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        AND?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;

        condition?: Conditions.Condition | null;

        /**
         * Negates a single child logic node.
         */
        NOT?: {
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        } | null;

        /**
         * Any child node must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        OR?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;
      }

      export namespace Conditions {
        export interface Condition {
          /**
           * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
           * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
           * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
           * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
           * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
           * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
           * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
           * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
           */
          operator:
            | 'Is'
            | 'IsNot'
            | 'Contains'
            | 'DoesNotContain'
            | 'StartsWith'
            | 'EndsWith'
            | 'IsFalsy'
            | 'IsTruthy'
            | 'IsNull'
            | 'IsNotNull'
            | 'IsUndefined'
            | 'IsNotUndefined'
            | 'IsGreaterThan'
            | 'IsGreaterThanOrEqual'
            | 'IsLessThan'
            | 'IsLessThanOrEqual'
            | 'IsIn'
            | 'IsNotIn'
            | 'IsFoundIn'
            | 'IsNotFoundIn'
            | 'IsTrue'
            | 'IsFalse'
            | 'IsBefore'
            | 'IsAfter'
            | 'IsBetween'
            | 'IsOnOrBefore'
            | 'IsOnOrAfter'
            | 'MatchesRegex'
            | 'MatchesRegexIgnoreCase'
            | 'DoesNotMatchRegex'
            | 'DoesNotMatchRegexIgnoreCase';

          /**
           * Use a path starting with `$visitor.` for visitors or `$event.` for event
           * conditions. The leading `$` is required.
           */
          property: string;

          /**
           * String compared against the resolved property. Operators that take no value
           * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
           * `IsTrue`, `IsFalse`) ignore this field — send `""`.
           */
          value: string;
        }
      }
    }
  }

  /**
   * Acceptance of the data-sharing terms in the dashboard. Null until a person
   * accepts them, and again after the last destination is removed.
   */
  export interface SyncAcknowledgement {
    acknowledgedAt: string;

    /**
     * Version of the terms that was accepted.
     */
    copyVersion: string;

    /**
     * Destinations selected when the terms were accepted.
     */
    destinationIds: Array<string>;
  }

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep.
   */
  export interface VisitorLogic {
    /**
     * All child nodes must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    condition?: VisitorLogic.Condition | null;

    /**
     * Negates a single child logic node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace VisitorLogic {
    export interface Condition {
      /**
       * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
       * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
       * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
       * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
       * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
       * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
       * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
       * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
       */
      operator:
        | 'Is'
        | 'IsNot'
        | 'Contains'
        | 'DoesNotContain'
        | 'StartsWith'
        | 'EndsWith'
        | 'IsFalsy'
        | 'IsTruthy'
        | 'IsNull'
        | 'IsNotNull'
        | 'IsUndefined'
        | 'IsNotUndefined'
        | 'IsGreaterThan'
        | 'IsGreaterThanOrEqual'
        | 'IsLessThan'
        | 'IsLessThanOrEqual'
        | 'IsIn'
        | 'IsNotIn'
        | 'IsFoundIn'
        | 'IsNotFoundIn'
        | 'IsTrue'
        | 'IsFalse'
        | 'IsBefore'
        | 'IsAfter'
        | 'IsBetween'
        | 'IsOnOrBefore'
        | 'IsOnOrAfter'
        | 'MatchesRegex'
        | 'MatchesRegexIgnoreCase'
        | 'DoesNotMatchRegex'
        | 'DoesNotMatchRegexIgnoreCase';

      /**
       * Use a path starting with `$visitor.` for visitors or `$event.` for event
       * conditions. The leading `$` is required.
       */
      property: string;

      /**
       * String compared against the resolved property. Operators that take no value
       * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
       * `IsTrue`, `IsFalse`) ignore this field — send `""`.
       */
      value: string;
    }
  }
}

export interface AudienceCreateResponse {
  id: string;

  createdAt: string;

  /**
   * Internal name. Never sent to a destination.
   */
  name: string;

  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep.
   */
  eventPerformedLogic?: AudienceCreateResponse.EventPerformedLogic | null;

  /**
   * The only name ad platforms and CSV files see. Must be unique among your
   * audiences after formatting for destinations. Names are lowercased, spaces become
   * hyphens, and underscores are preserved. Sync requires Latin letters or digits.
   * The formatted name can be up to 255 characters. Avoid names that reveal who is
   * in the audience.
   */
  exportName?: string | null;

  /**
   * Acceptance of the data-sharing terms in the dashboard. Null until a person
   * accepts them, and again after the last destination is removed.
   */
  syncAcknowledgement?: AudienceCreateResponse.SyncAcknowledgement | null;

  /**
   * Audience destinations that receive this audience once a day.
   */
  syncDestinationIds?: Array<string> | null;

  updatedAt?: string | null;

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep.
   */
  visitorLogic?: AudienceCreateResponse.VisitorLogic | null;
}

export namespace AudienceCreateResponse {
  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep.
   */
  export interface EventPerformedLogic {
    /**
     * All child nodes must match.
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    eventPerformedCondition?: EventPerformedLogic.EventPerformedCondition | null;

    /**
     * Negates a single child node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match.
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace EventPerformedLogic {
    export interface EventPerformedCondition {
      /**
       * Number of matching events to compare against.
       */
      count: number;

      /**
       * How the number of matching events is compared.
       */
      countOperator: 'Is' | 'IsNot' | 'GreaterThan' | 'GreaterThanOrEqual' | 'LessThan' | 'LessThanOrEqual';

      /**
       * Event name to count, as listed by `GET /rest/v1/allowed-events`.
       */
      eventName: string;

      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      conditions?: EventPerformedCondition.Conditions | null;

      /**
       * Count only events from the last N days. Null or omitted counts all events.
       */
      inLastDays?: number | null;
    }

    export namespace EventPerformedCondition {
      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      export interface Conditions {
        /**
         * All child nodes must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        AND?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;

        condition?: Conditions.Condition | null;

        /**
         * Negates a single child logic node.
         */
        NOT?: {
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        } | null;

        /**
         * Any child node must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        OR?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;
      }

      export namespace Conditions {
        export interface Condition {
          /**
           * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
           * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
           * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
           * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
           * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
           * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
           * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
           * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
           */
          operator:
            | 'Is'
            | 'IsNot'
            | 'Contains'
            | 'DoesNotContain'
            | 'StartsWith'
            | 'EndsWith'
            | 'IsFalsy'
            | 'IsTruthy'
            | 'IsNull'
            | 'IsNotNull'
            | 'IsUndefined'
            | 'IsNotUndefined'
            | 'IsGreaterThan'
            | 'IsGreaterThanOrEqual'
            | 'IsLessThan'
            | 'IsLessThanOrEqual'
            | 'IsIn'
            | 'IsNotIn'
            | 'IsFoundIn'
            | 'IsNotFoundIn'
            | 'IsTrue'
            | 'IsFalse'
            | 'IsBefore'
            | 'IsAfter'
            | 'IsBetween'
            | 'IsOnOrBefore'
            | 'IsOnOrAfter'
            | 'MatchesRegex'
            | 'MatchesRegexIgnoreCase'
            | 'DoesNotMatchRegex'
            | 'DoesNotMatchRegexIgnoreCase';

          /**
           * Use a path starting with `$visitor.` for visitors or `$event.` for event
           * conditions. The leading `$` is required.
           */
          property: string;

          /**
           * String compared against the resolved property. Operators that take no value
           * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
           * `IsTrue`, `IsFalse`) ignore this field — send `""`.
           */
          value: string;
        }
      }
    }
  }

  /**
   * Acceptance of the data-sharing terms in the dashboard. Null until a person
   * accepts them, and again after the last destination is removed.
   */
  export interface SyncAcknowledgement {
    acknowledgedAt: string;

    /**
     * Version of the terms that was accepted.
     */
    copyVersion: string;

    /**
     * Destinations selected when the terms were accepted.
     */
    destinationIds: Array<string>;
  }

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep.
   */
  export interface VisitorLogic {
    /**
     * All child nodes must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    condition?: VisitorLogic.Condition | null;

    /**
     * Negates a single child logic node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace VisitorLogic {
    export interface Condition {
      /**
       * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
       * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
       * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
       * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
       * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
       * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
       * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
       * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
       */
      operator:
        | 'Is'
        | 'IsNot'
        | 'Contains'
        | 'DoesNotContain'
        | 'StartsWith'
        | 'EndsWith'
        | 'IsFalsy'
        | 'IsTruthy'
        | 'IsNull'
        | 'IsNotNull'
        | 'IsUndefined'
        | 'IsNotUndefined'
        | 'IsGreaterThan'
        | 'IsGreaterThanOrEqual'
        | 'IsLessThan'
        | 'IsLessThanOrEqual'
        | 'IsIn'
        | 'IsNotIn'
        | 'IsFoundIn'
        | 'IsNotFoundIn'
        | 'IsTrue'
        | 'IsFalse'
        | 'IsBefore'
        | 'IsAfter'
        | 'IsBetween'
        | 'IsOnOrBefore'
        | 'IsOnOrAfter'
        | 'MatchesRegex'
        | 'MatchesRegexIgnoreCase'
        | 'DoesNotMatchRegex'
        | 'DoesNotMatchRegexIgnoreCase';

      /**
       * Use a path starting with `$visitor.` for visitors or `$event.` for event
       * conditions. The leading `$` is required.
       */
      property: string;

      /**
       * String compared against the resolved property. Operators that take no value
       * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
       * `IsTrue`, `IsFalse`) ignore this field — send `""`.
       */
      value: string;
    }
  }
}

export interface AudienceRetrieveResponse {
  id: string;

  createdAt: string;

  /**
   * Internal name. Never sent to a destination.
   */
  name: string;

  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep.
   */
  eventPerformedLogic?: AudienceRetrieveResponse.EventPerformedLogic | null;

  /**
   * The only name ad platforms and CSV files see. Must be unique among your
   * audiences after formatting for destinations. Names are lowercased, spaces become
   * hyphens, and underscores are preserved. Sync requires Latin letters or digits.
   * The formatted name can be up to 255 characters. Avoid names that reveal who is
   * in the audience.
   */
  exportName?: string | null;

  /**
   * Acceptance of the data-sharing terms in the dashboard. Null until a person
   * accepts them, and again after the last destination is removed.
   */
  syncAcknowledgement?: AudienceRetrieveResponse.SyncAcknowledgement | null;

  /**
   * Audience destinations that receive this audience once a day.
   */
  syncDestinationIds?: Array<string> | null;

  updatedAt?: string | null;

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep.
   */
  visitorLogic?: AudienceRetrieveResponse.VisitorLogic | null;
}

export namespace AudienceRetrieveResponse {
  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep.
   */
  export interface EventPerformedLogic {
    /**
     * All child nodes must match.
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    eventPerformedCondition?: EventPerformedLogic.EventPerformedCondition | null;

    /**
     * Negates a single child node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match.
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace EventPerformedLogic {
    export interface EventPerformedCondition {
      /**
       * Number of matching events to compare against.
       */
      count: number;

      /**
       * How the number of matching events is compared.
       */
      countOperator: 'Is' | 'IsNot' | 'GreaterThan' | 'GreaterThanOrEqual' | 'LessThan' | 'LessThanOrEqual';

      /**
       * Event name to count, as listed by `GET /rest/v1/allowed-events`.
       */
      eventName: string;

      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      conditions?: EventPerformedCondition.Conditions | null;

      /**
       * Count only events from the last N days. Null or omitted counts all events.
       */
      inLastDays?: number | null;
    }

    export namespace EventPerformedCondition {
      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      export interface Conditions {
        /**
         * All child nodes must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        AND?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;

        condition?: Conditions.Condition | null;

        /**
         * Negates a single child logic node.
         */
        NOT?: {
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        } | null;

        /**
         * Any child node must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        OR?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;
      }

      export namespace Conditions {
        export interface Condition {
          /**
           * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
           * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
           * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
           * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
           * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
           * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
           * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
           * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
           */
          operator:
            | 'Is'
            | 'IsNot'
            | 'Contains'
            | 'DoesNotContain'
            | 'StartsWith'
            | 'EndsWith'
            | 'IsFalsy'
            | 'IsTruthy'
            | 'IsNull'
            | 'IsNotNull'
            | 'IsUndefined'
            | 'IsNotUndefined'
            | 'IsGreaterThan'
            | 'IsGreaterThanOrEqual'
            | 'IsLessThan'
            | 'IsLessThanOrEqual'
            | 'IsIn'
            | 'IsNotIn'
            | 'IsFoundIn'
            | 'IsNotFoundIn'
            | 'IsTrue'
            | 'IsFalse'
            | 'IsBefore'
            | 'IsAfter'
            | 'IsBetween'
            | 'IsOnOrBefore'
            | 'IsOnOrAfter'
            | 'MatchesRegex'
            | 'MatchesRegexIgnoreCase'
            | 'DoesNotMatchRegex'
            | 'DoesNotMatchRegexIgnoreCase';

          /**
           * Use a path starting with `$visitor.` for visitors or `$event.` for event
           * conditions. The leading `$` is required.
           */
          property: string;

          /**
           * String compared against the resolved property. Operators that take no value
           * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
           * `IsTrue`, `IsFalse`) ignore this field — send `""`.
           */
          value: string;
        }
      }
    }
  }

  /**
   * Acceptance of the data-sharing terms in the dashboard. Null until a person
   * accepts them, and again after the last destination is removed.
   */
  export interface SyncAcknowledgement {
    acknowledgedAt: string;

    /**
     * Version of the terms that was accepted.
     */
    copyVersion: string;

    /**
     * Destinations selected when the terms were accepted.
     */
    destinationIds: Array<string>;
  }

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep.
   */
  export interface VisitorLogic {
    /**
     * All child nodes must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    condition?: VisitorLogic.Condition | null;

    /**
     * Negates a single child logic node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace VisitorLogic {
    export interface Condition {
      /**
       * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
       * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
       * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
       * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
       * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
       * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
       * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
       * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
       */
      operator:
        | 'Is'
        | 'IsNot'
        | 'Contains'
        | 'DoesNotContain'
        | 'StartsWith'
        | 'EndsWith'
        | 'IsFalsy'
        | 'IsTruthy'
        | 'IsNull'
        | 'IsNotNull'
        | 'IsUndefined'
        | 'IsNotUndefined'
        | 'IsGreaterThan'
        | 'IsGreaterThanOrEqual'
        | 'IsLessThan'
        | 'IsLessThanOrEqual'
        | 'IsIn'
        | 'IsNotIn'
        | 'IsFoundIn'
        | 'IsNotFoundIn'
        | 'IsTrue'
        | 'IsFalse'
        | 'IsBefore'
        | 'IsAfter'
        | 'IsBetween'
        | 'IsOnOrBefore'
        | 'IsOnOrAfter'
        | 'MatchesRegex'
        | 'MatchesRegexIgnoreCase'
        | 'DoesNotMatchRegex'
        | 'DoesNotMatchRegexIgnoreCase';

      /**
       * Use a path starting with `$visitor.` for visitors or `$event.` for event
       * conditions. The leading `$` is required.
       */
      property: string;

      /**
       * String compared against the resolved property. Operators that take no value
       * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
       * `IsTrue`, `IsFalse`) ignore this field — send `""`.
       */
      value: string;
    }
  }
}

export interface AudienceUpdateResponse {
  id: string;

  createdAt: string;

  /**
   * Internal name. Never sent to a destination.
   */
  name: string;

  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep.
   */
  eventPerformedLogic?: AudienceUpdateResponse.EventPerformedLogic | null;

  /**
   * The only name ad platforms and CSV files see. Must be unique among your
   * audiences after formatting for destinations. Names are lowercased, spaces become
   * hyphens, and underscores are preserved. Sync requires Latin letters or digits.
   * The formatted name can be up to 255 characters. Avoid names that reveal who is
   * in the audience.
   */
  exportName?: string | null;

  /**
   * Acceptance of the data-sharing terms in the dashboard. Null until a person
   * accepts them, and again after the last destination is removed.
   */
  syncAcknowledgement?: AudienceUpdateResponse.SyncAcknowledgement | null;

  /**
   * Audience destinations that receive this audience once a day.
   */
  syncDestinationIds?: Array<string> | null;

  updatedAt?: string | null;

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep.
   */
  visitorLogic?: AudienceUpdateResponse.VisitorLogic | null;
}

export namespace AudienceUpdateResponse {
  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep.
   */
  export interface EventPerformedLogic {
    /**
     * All child nodes must match.
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    eventPerformedCondition?: EventPerformedLogic.EventPerformedCondition | null;

    /**
     * Negates a single child node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match.
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace EventPerformedLogic {
    export interface EventPerformedCondition {
      /**
       * Number of matching events to compare against.
       */
      count: number;

      /**
       * How the number of matching events is compared.
       */
      countOperator: 'Is' | 'IsNot' | 'GreaterThan' | 'GreaterThanOrEqual' | 'LessThan' | 'LessThanOrEqual';

      /**
       * Event name to count, as listed by `GET /rest/v1/allowed-events`.
       */
      eventName: string;

      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      conditions?: EventPerformedCondition.Conditions | null;

      /**
       * Count only events from the last N days. Null or omitted counts all events.
       */
      inLastDays?: number | null;
    }

    export namespace EventPerformedCondition {
      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      export interface Conditions {
        /**
         * All child nodes must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        AND?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;

        condition?: Conditions.Condition | null;

        /**
         * Negates a single child logic node.
         */
        NOT?: {
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        } | null;

        /**
         * Any child node must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        OR?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;
      }

      export namespace Conditions {
        export interface Condition {
          /**
           * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
           * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
           * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
           * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
           * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
           * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
           * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
           * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
           */
          operator:
            | 'Is'
            | 'IsNot'
            | 'Contains'
            | 'DoesNotContain'
            | 'StartsWith'
            | 'EndsWith'
            | 'IsFalsy'
            | 'IsTruthy'
            | 'IsNull'
            | 'IsNotNull'
            | 'IsUndefined'
            | 'IsNotUndefined'
            | 'IsGreaterThan'
            | 'IsGreaterThanOrEqual'
            | 'IsLessThan'
            | 'IsLessThanOrEqual'
            | 'IsIn'
            | 'IsNotIn'
            | 'IsFoundIn'
            | 'IsNotFoundIn'
            | 'IsTrue'
            | 'IsFalse'
            | 'IsBefore'
            | 'IsAfter'
            | 'IsBetween'
            | 'IsOnOrBefore'
            | 'IsOnOrAfter'
            | 'MatchesRegex'
            | 'MatchesRegexIgnoreCase'
            | 'DoesNotMatchRegex'
            | 'DoesNotMatchRegexIgnoreCase';

          /**
           * Use a path starting with `$visitor.` for visitors or `$event.` for event
           * conditions. The leading `$` is required.
           */
          property: string;

          /**
           * String compared against the resolved property. Operators that take no value
           * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
           * `IsTrue`, `IsFalse`) ignore this field — send `""`.
           */
          value: string;
        }
      }
    }
  }

  /**
   * Acceptance of the data-sharing terms in the dashboard. Null until a person
   * accepts them, and again after the last destination is removed.
   */
  export interface SyncAcknowledgement {
    acknowledgedAt: string;

    /**
     * Version of the terms that was accepted.
     */
    copyVersion: string;

    /**
     * Destinations selected when the terms were accepted.
     */
    destinationIds: Array<string>;
  }

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep.
   */
  export interface VisitorLogic {
    /**
     * All child nodes must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    condition?: VisitorLogic.Condition | null;

    /**
     * Negates a single child logic node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace VisitorLogic {
    export interface Condition {
      /**
       * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
       * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
       * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
       * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
       * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
       * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
       * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
       * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
       */
      operator:
        | 'Is'
        | 'IsNot'
        | 'Contains'
        | 'DoesNotContain'
        | 'StartsWith'
        | 'EndsWith'
        | 'IsFalsy'
        | 'IsTruthy'
        | 'IsNull'
        | 'IsNotNull'
        | 'IsUndefined'
        | 'IsNotUndefined'
        | 'IsGreaterThan'
        | 'IsGreaterThanOrEqual'
        | 'IsLessThan'
        | 'IsLessThanOrEqual'
        | 'IsIn'
        | 'IsNotIn'
        | 'IsFoundIn'
        | 'IsNotFoundIn'
        | 'IsTrue'
        | 'IsFalse'
        | 'IsBefore'
        | 'IsAfter'
        | 'IsBetween'
        | 'IsOnOrBefore'
        | 'IsOnOrAfter'
        | 'MatchesRegex'
        | 'MatchesRegexIgnoreCase'
        | 'DoesNotMatchRegex'
        | 'DoesNotMatchRegexIgnoreCase';

      /**
       * Use a path starting with `$visitor.` for visitors or `$event.` for event
       * conditions. The leading `$` is required.
       */
      property: string;

      /**
       * String compared against the resolved property. Operators that take no value
       * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
       * `IsTrue`, `IsFalse`) ignore this field — send `""`.
       */
      value: string;
    }
  }
}

export interface AudienceDeleteResponse {
  id: string;

  deleted: true;
}

export interface AudienceDuplicateResponse {
  id: string;

  createdAt: string;

  /**
   * Internal name. Never sent to a destination.
   */
  name: string;

  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep.
   */
  eventPerformedLogic?: AudienceDuplicateResponse.EventPerformedLogic | null;

  /**
   * The only name ad platforms and CSV files see. Must be unique among your
   * audiences after formatting for destinations. Names are lowercased, spaces become
   * hyphens, and underscores are preserved. Sync requires Latin letters or digits.
   * The formatted name can be up to 255 characters. Avoid names that reveal who is
   * in the audience.
   */
  exportName?: string | null;

  /**
   * Acceptance of the data-sharing terms in the dashboard. Null until a person
   * accepts them, and again after the last destination is removed.
   */
  syncAcknowledgement?: AudienceDuplicateResponse.SyncAcknowledgement | null;

  /**
   * Audience destinations that receive this audience once a day.
   */
  syncDestinationIds?: Array<string> | null;

  updatedAt?: string | null;

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep.
   */
  visitorLogic?: AudienceDuplicateResponse.VisitorLogic | null;
}

export namespace AudienceDuplicateResponse {
  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep.
   */
  export interface EventPerformedLogic {
    /**
     * All child nodes must match.
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    eventPerformedCondition?: EventPerformedLogic.EventPerformedCondition | null;

    /**
     * Negates a single child node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match.
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace EventPerformedLogic {
    export interface EventPerformedCondition {
      /**
       * Number of matching events to compare against.
       */
      count: number;

      /**
       * How the number of matching events is compared.
       */
      countOperator: 'Is' | 'IsNot' | 'GreaterThan' | 'GreaterThanOrEqual' | 'LessThan' | 'LessThanOrEqual';

      /**
       * Event name to count, as listed by `GET /rest/v1/allowed-events`.
       */
      eventName: string;

      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      conditions?: EventPerformedCondition.Conditions | null;

      /**
       * Count only events from the last N days. Null or omitted counts all events.
       */
      inLastDays?: number | null;
    }

    export namespace EventPerformedCondition {
      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      export interface Conditions {
        /**
         * All child nodes must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        AND?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;

        condition?: Conditions.Condition | null;

        /**
         * Negates a single child logic node.
         */
        NOT?: {
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        } | null;

        /**
         * Any child node must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        OR?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;
      }

      export namespace Conditions {
        export interface Condition {
          /**
           * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
           * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
           * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
           * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
           * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
           * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
           * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
           * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
           */
          operator:
            | 'Is'
            | 'IsNot'
            | 'Contains'
            | 'DoesNotContain'
            | 'StartsWith'
            | 'EndsWith'
            | 'IsFalsy'
            | 'IsTruthy'
            | 'IsNull'
            | 'IsNotNull'
            | 'IsUndefined'
            | 'IsNotUndefined'
            | 'IsGreaterThan'
            | 'IsGreaterThanOrEqual'
            | 'IsLessThan'
            | 'IsLessThanOrEqual'
            | 'IsIn'
            | 'IsNotIn'
            | 'IsFoundIn'
            | 'IsNotFoundIn'
            | 'IsTrue'
            | 'IsFalse'
            | 'IsBefore'
            | 'IsAfter'
            | 'IsBetween'
            | 'IsOnOrBefore'
            | 'IsOnOrAfter'
            | 'MatchesRegex'
            | 'MatchesRegexIgnoreCase'
            | 'DoesNotMatchRegex'
            | 'DoesNotMatchRegexIgnoreCase';

          /**
           * Use a path starting with `$visitor.` for visitors or `$event.` for event
           * conditions. The leading `$` is required.
           */
          property: string;

          /**
           * String compared against the resolved property. Operators that take no value
           * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
           * `IsTrue`, `IsFalse`) ignore this field — send `""`.
           */
          value: string;
        }
      }
    }
  }

  /**
   * Acceptance of the data-sharing terms in the dashboard. Null until a person
   * accepts them, and again after the last destination is removed.
   */
  export interface SyncAcknowledgement {
    acknowledgedAt: string;

    /**
     * Version of the terms that was accepted.
     */
    copyVersion: string;

    /**
     * Destinations selected when the terms were accepted.
     */
    destinationIds: Array<string>;
  }

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep.
   */
  export interface VisitorLogic {
    /**
     * All child nodes must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    condition?: VisitorLogic.Condition | null;

    /**
     * Negates a single child logic node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace VisitorLogic {
    export interface Condition {
      /**
       * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
       * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
       * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
       * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
       * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
       * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
       * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
       * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
       */
      operator:
        | 'Is'
        | 'IsNot'
        | 'Contains'
        | 'DoesNotContain'
        | 'StartsWith'
        | 'EndsWith'
        | 'IsFalsy'
        | 'IsTruthy'
        | 'IsNull'
        | 'IsNotNull'
        | 'IsUndefined'
        | 'IsNotUndefined'
        | 'IsGreaterThan'
        | 'IsGreaterThanOrEqual'
        | 'IsLessThan'
        | 'IsLessThanOrEqual'
        | 'IsIn'
        | 'IsNotIn'
        | 'IsFoundIn'
        | 'IsNotFoundIn'
        | 'IsTrue'
        | 'IsFalse'
        | 'IsBefore'
        | 'IsAfter'
        | 'IsBetween'
        | 'IsOnOrBefore'
        | 'IsOnOrAfter'
        | 'MatchesRegex'
        | 'MatchesRegexIgnoreCase'
        | 'DoesNotMatchRegex'
        | 'DoesNotMatchRegexIgnoreCase';

      /**
       * Use a path starting with `$visitor.` for visitors or `$event.` for event
       * conditions. The leading `$` is required.
       */
      property: string;

      /**
       * String compared against the resolved property. Operators that take no value
       * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
       * `IsTrue`, `IsFalse`) ignore this field — send `""`.
       */
      value: string;
    }
  }
}

export interface AudienceListParams extends CursorParams {
  /**
   * Case-insensitive match on the audience name.
   */
  search?: string;
}

export interface AudienceCreateParams {
  /**
   * Internal audience name. Never sent to a destination.
   */
  name: string;

  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep. A visitor must match both `visitorLogic` and
   * `eventPerformedLogic` when both are set.
   */
  eventPerformedLogic?: AudienceCreateParams.EventPerformedLogic | null;

  /**
   * The only name ad platforms and CSV files see. Must be unique among your
   * audiences after formatting for destinations. Names are lowercased, spaces become
   * hyphens, and underscores are preserved. Sync requires Latin letters or digits.
   * The formatted name can be up to 255 characters. Avoid names that reveal who is
   * in the audience. Omit it to get a random neutral name.
   */
  exportName?: string;

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep. A
   * visitor must match both `visitorLogic` and `eventPerformedLogic` when both are
   * set.
   */
  visitorLogic?: AudienceCreateParams.VisitorLogic | null;
}

export namespace AudienceCreateParams {
  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep. A visitor must match both `visitorLogic` and
   * `eventPerformedLogic` when both are set.
   */
  export interface EventPerformedLogic {
    /**
     * All child nodes must match.
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    eventPerformedCondition?: EventPerformedLogic.EventPerformedCondition | null;

    /**
     * Negates a single child node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match.
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace EventPerformedLogic {
    export interface EventPerformedCondition {
      /**
       * Number of matching events to compare against.
       */
      count: number;

      /**
       * How the number of matching events is compared.
       */
      countOperator: 'Is' | 'IsNot' | 'GreaterThan' | 'GreaterThanOrEqual' | 'LessThan' | 'LessThanOrEqual';

      /**
       * Event name to count, as listed by `GET /rest/v1/allowed-events`.
       */
      eventName: string;

      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      conditions?: EventPerformedCondition.Conditions | null;

      /**
       * Count only events from the last N days. Null or omitted counts all events.
       */
      inLastDays?: number | null;
    }

    export namespace EventPerformedCondition {
      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      export interface Conditions {
        /**
         * All child nodes must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        AND?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;

        condition?: Conditions.Condition | null;

        /**
         * Negates a single child logic node.
         */
        NOT?: {
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        } | null;

        /**
         * Any child node must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        OR?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;
      }

      export namespace Conditions {
        export interface Condition {
          /**
           * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
           * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
           * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
           * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
           * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
           * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
           * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
           * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
           */
          operator:
            | 'Is'
            | 'IsNot'
            | 'Contains'
            | 'DoesNotContain'
            | 'StartsWith'
            | 'EndsWith'
            | 'IsFalsy'
            | 'IsTruthy'
            | 'IsNull'
            | 'IsNotNull'
            | 'IsUndefined'
            | 'IsNotUndefined'
            | 'IsGreaterThan'
            | 'IsGreaterThanOrEqual'
            | 'IsLessThan'
            | 'IsLessThanOrEqual'
            | 'IsIn'
            | 'IsNotIn'
            | 'IsFoundIn'
            | 'IsNotFoundIn'
            | 'IsTrue'
            | 'IsFalse'
            | 'IsBefore'
            | 'IsAfter'
            | 'IsBetween'
            | 'IsOnOrBefore'
            | 'IsOnOrAfter'
            | 'MatchesRegex'
            | 'MatchesRegexIgnoreCase'
            | 'DoesNotMatchRegex'
            | 'DoesNotMatchRegexIgnoreCase';

          /**
           * Use a path starting with `$visitor.` for visitors or `$event.` for event
           * conditions. The leading `$` is required.
           */
          property: string;

          /**
           * String compared against the resolved property. Operators that take no value
           * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
           * `IsTrue`, `IsFalse`) ignore this field — send `""`.
           */
          value: string;
        }
      }
    }
  }

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep. A
   * visitor must match both `visitorLogic` and `eventPerformedLogic` when both are
   * set.
   */
  export interface VisitorLogic {
    /**
     * All child nodes must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    condition?: VisitorLogic.Condition | null;

    /**
     * Negates a single child logic node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace VisitorLogic {
    export interface Condition {
      /**
       * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
       * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
       * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
       * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
       * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
       * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
       * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
       * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
       */
      operator:
        | 'Is'
        | 'IsNot'
        | 'Contains'
        | 'DoesNotContain'
        | 'StartsWith'
        | 'EndsWith'
        | 'IsFalsy'
        | 'IsTruthy'
        | 'IsNull'
        | 'IsNotNull'
        | 'IsUndefined'
        | 'IsNotUndefined'
        | 'IsGreaterThan'
        | 'IsGreaterThanOrEqual'
        | 'IsLessThan'
        | 'IsLessThanOrEqual'
        | 'IsIn'
        | 'IsNotIn'
        | 'IsFoundIn'
        | 'IsNotFoundIn'
        | 'IsTrue'
        | 'IsFalse'
        | 'IsBefore'
        | 'IsAfter'
        | 'IsBetween'
        | 'IsOnOrBefore'
        | 'IsOnOrAfter'
        | 'MatchesRegex'
        | 'MatchesRegexIgnoreCase'
        | 'DoesNotMatchRegex'
        | 'DoesNotMatchRegexIgnoreCase';

      /**
       * Use a path starting with `$visitor.` for visitors or `$event.` for event
       * conditions. The leading `$` is required.
       */
      property: string;

      /**
       * String compared against the resolved property. Operators that take no value
       * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
       * `IsTrue`, `IsFalse`) ignore this field — send `""`.
       */
      value: string;
    }
  }
}

export interface AudienceUpdateParams {
  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep. A visitor must match both `visitorLogic` and
   * `eventPerformedLogic` when both are set. Replaces the whole tree; null removes
   * it.
   */
  eventPerformedLogic?: AudienceUpdateParams.EventPerformedLogic | null;

  /**
   * The only name ad platforms and CSV files see. Must be unique among your
   * audiences after formatting for destinations. Names are lowercased, spaces become
   * hyphens, and underscores are preserved. Sync requires Latin letters or digits.
   * The formatted name can be up to 255 characters. Avoid names that reveal who is
   * in the audience. Null clears it, which is refused while the audience syncs.
   */
  exportName?: string | null;

  /**
   * New internal name. Never sent to a destination.
   */
  name?: string;

  /**
   * Replaces the full list of destinations that receive this audience once a day.
   * Only audience destinations with at least one identifier turned on are accepted.
   * Adding one needs the `audienceBuilder:sync` permission, and a person must first
   * have accepted the data-sharing terms for this audience in the dashboard. An
   * empty list stops syncing and clears that acceptance.
   */
  syncDestinationIds?: Array<string>;

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep. A
   * visitor must match both `visitorLogic` and `eventPerformedLogic` when both are
   * set. Replaces the whole tree; null removes it.
   */
  visitorLogic?: AudienceUpdateParams.VisitorLogic | null;
}

export namespace AudienceUpdateParams {
  /**
   * Conditions on events the visitor performed. A node holds an
   * `eventPerformedCondition` or combines other nodes with `AND`, `OR`, or `NOT`.
   * Example, purchased at least twice in 30 days:
   * `{ "eventPerformedCondition": { "eventName": "purchase", "countOperator": "GreaterThanOrEqual", "count": 2, "inLastDays": 30 } }`.
   * At most 3 levels deep. A visitor must match both `visitorLogic` and
   * `eventPerformedLogic` when both are set. Replaces the whole tree; null removes
   * it.
   */
  export interface EventPerformedLogic {
    /**
     * All child nodes must match.
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    eventPerformedCondition?: EventPerformedLogic.EventPerformedCondition | null;

    /**
     * Negates a single child node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match.
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace EventPerformedLogic {
    export interface EventPerformedCondition {
      /**
       * Number of matching events to compare against.
       */
      count: number;

      /**
       * How the number of matching events is compared.
       */
      countOperator: 'Is' | 'IsNot' | 'GreaterThan' | 'GreaterThanOrEqual' | 'LessThan' | 'LessThanOrEqual';

      /**
       * Event name to count, as listed by `GET /rest/v1/allowed-events`.
       */
      eventName: string;

      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      conditions?: EventPerformedCondition.Conditions | null;

      /**
       * Count only events from the last N days. Null or omitted counts all events.
       */
      inLastDays?: number | null;
    }

    export namespace EventPerformedCondition {
      /**
       * Conditions an event must meet to be counted, in the same shape as `visitorLogic`
       * but with `$event.*` properties, such as `$event.event_properties.value`.
       */
      export interface Conditions {
        /**
         * All child nodes must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        AND?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;

        condition?: Conditions.Condition | null;

        /**
         * Negates a single child logic node.
         */
        NOT?: {
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        } | null;

        /**
         * Any child node must match. Each child is itself a logic node (leaf `condition`
         * or combinator).
         */
        OR?: Array<{
          [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
        }> | null;
      }

      export namespace Conditions {
        export interface Condition {
          /**
           * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
           * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
           * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
           * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
           * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
           * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
           * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
           * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
           */
          operator:
            | 'Is'
            | 'IsNot'
            | 'Contains'
            | 'DoesNotContain'
            | 'StartsWith'
            | 'EndsWith'
            | 'IsFalsy'
            | 'IsTruthy'
            | 'IsNull'
            | 'IsNotNull'
            | 'IsUndefined'
            | 'IsNotUndefined'
            | 'IsGreaterThan'
            | 'IsGreaterThanOrEqual'
            | 'IsLessThan'
            | 'IsLessThanOrEqual'
            | 'IsIn'
            | 'IsNotIn'
            | 'IsFoundIn'
            | 'IsNotFoundIn'
            | 'IsTrue'
            | 'IsFalse'
            | 'IsBefore'
            | 'IsAfter'
            | 'IsBetween'
            | 'IsOnOrBefore'
            | 'IsOnOrAfter'
            | 'MatchesRegex'
            | 'MatchesRegexIgnoreCase'
            | 'DoesNotMatchRegex'
            | 'DoesNotMatchRegexIgnoreCase';

          /**
           * Use a path starting with `$visitor.` for visitors or `$event.` for event
           * conditions. The leading `$` is required.
           */
          property: string;

          /**
           * String compared against the resolved property. Operators that take no value
           * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
           * `IsTrue`, `IsFalse`) ignore this field — send `""`.
           */
          value: string;
        }
      }
    }
  }

  /**
   * Conditions on the visitor. A node holds a `condition` or combines other nodes
   * with `AND`, `OR`, or `NOT`. Example:
   * `{ "AND": [{ "condition": { "property": "$visitor.state", "operator": "Is", "value": "CA" } }, { "condition": { "property": "$visitor.email", "operator": "IsNotNull", "value": "" } }] }`.
   * `property` is a `$visitor.*` path; a custom visitor property is
   * `$visitor.custom_properties.<name>`. `IsIn` and `IsNotIn` take a comma-separated
   * `value`; `IsBetween` takes two dates separated by `|`. At most 4 levels deep. A
   * visitor must match both `visitorLogic` and `eventPerformedLogic` when both are
   * set. Replaces the whole tree; null removes it.
   */
  export interface VisitorLogic {
    /**
     * All child nodes must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    AND?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;

    condition?: VisitorLogic.Condition | null;

    /**
     * Negates a single child logic node.
     */
    NOT?: {
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    } | null;

    /**
     * Any child node must match. Each child is itself a logic node (leaf `condition`
     * or combinator).
     */
    OR?: Array<{
      [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
    }> | null;
  }

  export namespace VisitorLogic {
    export interface Condition {
      /**
       * Comparison verb in PascalCase. Equality/text: `Is`, `IsNot`, `Contains`,
       * `DoesNotContain`, `StartsWith`, `EndsWith`. Truthiness/nullability: `IsFalsy`,
       * `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`, `IsTrue`,
       * `IsFalse`. Numeric: `IsGreaterThan`, `IsGreaterThanOrEqual`, `IsLessThan`,
       * `IsLessThanOrEqual`. Set membership: `IsIn`, `IsNotIn`, `IsFoundIn`,
       * `IsNotFoundIn`. Date: `IsBefore`, `IsAfter`, `IsBetween`, `IsOnOrBefore`,
       * `IsOnOrAfter`. Regex: `MatchesRegex`, `MatchesRegexIgnoreCase`,
       * `DoesNotMatchRegex`, `DoesNotMatchRegexIgnoreCase`.
       */
      operator:
        | 'Is'
        | 'IsNot'
        | 'Contains'
        | 'DoesNotContain'
        | 'StartsWith'
        | 'EndsWith'
        | 'IsFalsy'
        | 'IsTruthy'
        | 'IsNull'
        | 'IsNotNull'
        | 'IsUndefined'
        | 'IsNotUndefined'
        | 'IsGreaterThan'
        | 'IsGreaterThanOrEqual'
        | 'IsLessThan'
        | 'IsLessThanOrEqual'
        | 'IsIn'
        | 'IsNotIn'
        | 'IsFoundIn'
        | 'IsNotFoundIn'
        | 'IsTrue'
        | 'IsFalse'
        | 'IsBefore'
        | 'IsAfter'
        | 'IsBetween'
        | 'IsOnOrBefore'
        | 'IsOnOrAfter'
        | 'MatchesRegex'
        | 'MatchesRegexIgnoreCase'
        | 'DoesNotMatchRegex'
        | 'DoesNotMatchRegexIgnoreCase';

      /**
       * Use a path starting with `$visitor.` for visitors or `$event.` for event
       * conditions. The leading `$` is required.
       */
      property: string;

      /**
       * String compared against the resolved property. Operators that take no value
       * (`IsFalsy`, `IsTruthy`, `IsNull`, `IsNotNull`, `IsUndefined`, `IsNotUndefined`,
       * `IsTrue`, `IsFalse`) ignore this field — send `""`.
       */
      value: string;
    }
  }
}

export declare namespace Audiences {
  export {
    type AudienceListResponse as AudienceListResponse,
    type AudienceCreateResponse as AudienceCreateResponse,
    type AudienceRetrieveResponse as AudienceRetrieveResponse,
    type AudienceUpdateResponse as AudienceUpdateResponse,
    type AudienceDeleteResponse as AudienceDeleteResponse,
    type AudienceDuplicateResponse as AudienceDuplicateResponse,
    type AudienceListResponsesCursor as AudienceListResponsesCursor,
    type AudienceListParams as AudienceListParams,
    type AudienceCreateParams as AudienceCreateParams,
    type AudienceUpdateParams as AudienceUpdateParams,
  };
}
