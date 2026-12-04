// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class QueryDispatches extends APIResource {
  /**
   * Return the Query Dispatches query version, date-range limits, and breakdown
   * limits. Requires the API-key scope `report:view-dispatch`. Requires API-key
   * scope or current OAuth user permission: report:view-dispatch
   */
  capabilities(options?: RequestOptions): APIPromise<QueryDispatchCapabilitiesResponse> {
    return this._client.get('/rest/v1/query-dispatches/capabilities', options);
  }

  /**
   * Count dispatches to destinations, grouped by up to two of destination,
   * destination type, status, reason, event name, source, or identifier, optionally
   * per hour or day. Use it for dispatch health over a window (filter
   * `destinationIds`, group by `STATUS` and `REASON`), dispatches per event and day
   * (filter `eventNames`, `timeGrain: DAY`), or identifier coverage per destination.
   * To diagnose delivery problems, group by `STATUS` and `REASON` rather than
   * filtering to `FAILED`, since `NOT_SENT` also covers destination settings to fix.
   * JSON-encode `input` and `breakdown` in the query string. Returns counts only,
   * never dispatch payloads or visitor identifiers. A destination or source ID this
   * account does not own returns 404. Requires the API-key scope
   * `report:view-dispatch`. Requires API-key scope or current OAuth user permission:
   * report:view-dispatch
   */
  breakdown(
    query: QueryDispatchBreakdownParams,
    options?: RequestOptions,
  ): APIPromise<QueryDispatchBreakdownResponse> {
    return this._client.get('/rest/v1/query-dispatches/breakdown', { query, ...options });
  }

  /**
   * List the values seen for one dispatch dimension in a date range, with dispatch
   * counts, such as the failure reasons or event names to filter a breakdown by.
   * Counts include test events; set `includeTestEvents` on the breakdown to match
   * them. JSON-encode `input` in the query string. A destination ID this account
   * does not own returns 404. Requires the API-key scope `report:view-dispatch`.
   * Requires API-key scope or current OAuth user permission: report:view-dispatch
   */
  facetValues(
    query: QueryDispatchFacetValuesParams,
    options?: RequestOptions,
  ): APIPromise<QueryDispatchFacetValuesResponse> {
    return this._client.get('/rest/v1/query-dispatches/facet-values', { query, ...options });
  }

  /**
   * Suggest the payload field paths and value types sent to destinations, from a
   * sample of recent dispatches, to check which mapped fields a destination
   * receives. Returns paths and types only, never values. JSON-encode the optional
   * `input` in the query string. A destination ID this account does not own
   * returns 404. Requires the API-key scope `report:view-dispatch`. Requires API-key
   * scope or current OAuth user permission: report:view-dispatch
   */
  propertySuggestions(
    query: QueryDispatchPropertySuggestionsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<QueryDispatchPropertySuggestionsResponse> {
    return this._client.get('/rest/v1/query-dispatches/property-suggestions', { query, ...options });
  }
}

export interface QueryDispatchCapabilitiesResponse {
  /**
   * Days covered when property suggestions omit from.
   */
  defaultDateRangeDays: number;

  /**
   * Most dimensions in one breakdown.
   */
  maxBreakdownDimensions: number;

  /**
   * Most groups returned before the rest fold into otherDispatches.
   */
  maxBreakdownGroups: number;

  /**
   * Longest from-to range, in days.
   */
  maxDateRangeDays: number;

  /**
   * Longest range, in days, for an HOUR time grain.
   */
  maxHourlyDateRangeDays: number;

  /**
   * Query format version to send as input.version.
   */
  version: number;
}

export interface QueryDispatchBreakdownResponse {
  /**
   * Dispatches in groups past the limit. Zero when grouped by IDENTIFIER, since a
   * dispatch can count in several groups.
   */
  otherDispatches: number;

  /**
   * Largest groups first, up to the group limit in capabilities.
   */
  rows: Array<QueryDispatchBreakdownResponse.Row>;

  /**
   * All dispatches matching input.
   */
  totalDispatches: number;

  /**
   * True when groups beyond the group limit were folded into otherDispatches.
   */
  truncated: boolean;
}

export namespace QueryDispatchBreakdownResponse {
  export interface Row {
    /**
     * Dispatches matching the keys other than IDENTIFIER: the denominator for
     * identifier coverage.
     */
    baseDispatches: number;

    /**
     * Start of the time bucket; null without a time grain.
     */
    bucket: string | null;

    /**
     * Dispatches in this group. Under an IDENTIFIER key, those carrying it.
     */
    dispatches: number;

    /**
     * Per-identifier counts when breakdown.identifiers was set.
     */
    identifierCounts: Array<Row.IdentifierCount>;

    /**
     * One key per requested dimension, in request order.
     */
    keys: Array<Row.Key>;
  }

  export namespace Row {
    export interface IdentifierCount {
      /**
       * Dispatches in the row to destination types that use the identifier: the
       * denominator for its coverage.
       */
      applicableDispatches: number;

      /**
       * Dispatches in the row that carried the identifier.
       */
      count: number;

      /**
       * Identifier a destination can match on. CLICK_ID is the destination platform's
       * own click ID, such as ttclid or msclkid.
       */
      identifier:
        | 'EMAIL'
        | 'PHONE'
        | 'EXTERNAL_ID'
        | 'FBC'
        | 'FBP'
        | 'GCLID'
        | 'GBRAID'
        | 'WBRAID'
        | 'CLICK_ID'
        | 'IP_ADDRESS'
        | 'USER_AGENT';
    }

    export interface Key {
      /**
       * Dimension to group by. IDENTIFIER makes one group per identifier a dispatch
       * carried, so a dispatch counts once in each. SENT_AS is the event name the
       * destination received after renames; null for failed dispatches and for
       * destination types Ours does not read it from.
       */
      dimension:
        | 'DESTINATION'
        | 'DESTINATION_TYPE'
        | 'STATUS'
        | 'REASON'
        | 'EVENT_NAME'
        | 'SOURCE'
        | 'IDENTIFIER'
        | 'SENT_AS';

      /**
       * Display name for the value, such as the destination name, when one exists.
       */
      label: string | null;

      /**
       * Group value, such as a destination ID or event name; null when absent.
       */
      value: string | null;
    }
  }
}

export interface QueryDispatchFacetValuesResponse {
  /**
   * Start of the counted range.
   */
  from: string;

  /**
   * Exclusive end of the counted range.
   */
  to: string;

  /**
   * Most frequent values first, up to 100.
   */
  values: Array<QueryDispatchFacetValuesResponse.Value>;
}

export namespace QueryDispatchFacetValuesResponse {
  export interface Value {
    /**
     * Dispatches with this value in the range, test events included.
     */
    count: number;

    /**
     * Display name for the value, when one exists.
     */
    label: string | null;

    /**
     * Value to use in a breakdown filter.
     */
    value: string;
  }
}

export interface QueryDispatchPropertySuggestionsResponse {
  /**
   * Payload field paths and types seen in a sample of recent dispatches; no values.
   */
  entities: Array<QueryDispatchPropertySuggestionsResponse.Entity>;

  /**
   * Start of the sampled range.
   */
  from: string;

  /**
   * True when the paths come from a sample, so rare paths may be missing.
   */
  sampled: boolean;

  /**
   * Exclusive end of the sampled range.
   */
  to: string;
}

export namespace QueryDispatchPropertySuggestionsResponse {
  export interface Entity {
    /**
     * Payload path segments, outermost first. A `0` segment is the first array item.
     */
    path: Array<string>;

    /**
     * Always `dispatch.payload`: the payload sent to the destination.
     */
    property: string;

    /**
     * False when the path identifies a person, such as an email field.
     */
    supportsBreakdown: boolean;

    /**
     * Value type observed at this path.
     */
    type: 'string' | 'number' | 'boolean';
  }
}

export interface QueryDispatchBreakdownParams {
  /**
   * How to group the counts. JSON-encode breakdown in the REST query string.
   */
  breakdown: string;

  /**
   * Which dispatches to count. JSON-encode input in the REST query string.
   */
  input: string;
}

export interface QueryDispatchFacetValuesParams {
  /**
   * Which values to list. JSON-encode input in the REST query string.
   */
  input: string;
}

export interface QueryDispatchPropertySuggestionsParams {
  /**
   * Which dispatches to sample. JSON-encode input in the REST query string.
   */
  input?: string;
}

export declare namespace QueryDispatches {
  export {
    type QueryDispatchCapabilitiesResponse as QueryDispatchCapabilitiesResponse,
    type QueryDispatchBreakdownResponse as QueryDispatchBreakdownResponse,
    type QueryDispatchFacetValuesResponse as QueryDispatchFacetValuesResponse,
    type QueryDispatchPropertySuggestionsResponse as QueryDispatchPropertySuggestionsResponse,
    type QueryDispatchBreakdownParams as QueryDispatchBreakdownParams,
    type QueryDispatchFacetValuesParams as QueryDispatchFacetValuesParams,
    type QueryDispatchPropertySuggestionsParams as QueryDispatchPropertySuggestionsParams,
  };
}
