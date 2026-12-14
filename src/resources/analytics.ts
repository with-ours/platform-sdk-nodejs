// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class Analytics extends APIResource {
  /**
   * Discover the filter properties, operators, and providers available to analytics
   * query definitions. Requires API-key scope or current OAuth user permission:
   * variables:find-default
   */
  queryCatalog(options?: RequestOptions): APIPromise<AnalyticsQueryCatalogResponse> {
    return this._client.get('/rest/v1/analytics/query-catalog', options);
  }

  /**
   * Discover property paths recently observed in event data. Results are suggestions
   * from a fixed recent 30-day sample and may be incomplete; callers can still use
   * manually entered paths. Use `eventName` and `sourceId` to narrow the
   * suggestions. Requires API-key scope or current OAuth user permission:
   * variables:find-custom, web-analytics:view
   */
  propertySuggestions(
    query: AnalyticsPropertySuggestionsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AnalyticsPropertySuggestionsResponse> {
    return this._client.get('/rest/v1/analytics/property-suggestions', { query, ...options });
  }

  /**
   * Read the time zone this organization counts analytics days in. Insight, funnel,
   * journey and dashboard dates, presets and daily buckets use it, and Insight
   * results echo it as `scope.timeZone`. Returns `UTC` with `isSet: false` until an
   * admin sets a zone. Requires API-key scope or current OAuth user permission:
   * web-analytics:view
   */
  reportingTimeZone(options?: RequestOptions): APIPromise<AnalyticsReportingTimeZoneResponse> {
    return this._client.get('/rest/v1/analytics/reporting-time-zone', options);
  }

  /**
   * Discover the event names this account has collected in the last 30 days, for
   * Insight metric `eventNames`, the `eventName` of funnel steps and journey flows,
   * or the `eventName` filter of `GET /rest/v1/analytics/property-suggestions`.
   * Returns `{ entities }` in alphabetical order. The list is not paginated: it
   * holds up to the 500 most frequent names, and newly seen events may take a few
   * minutes to appear. Names missing from the list still work when entered exactly.
   * Requires API-key scope or current OAuth user permission: web-analytics:view
   */
  eventNames(options?: RequestOptions): APIPromise<AnalyticsEventNamesResponse> {
    return this._client.get('/rest/v1/analytics/event-names', options);
  }

  /**
   * Profile the properties one event carries: for each path in custom event
   * properties, custom visitor properties, the consent state, and the default
   * properties the SDK collects (URL, host, referrer, user agent, UTM tags), the
   * observed JSON types, the share of events that carry it, an approximate distinct
   * count, and the most frequent values. Use it to check whether a field a mapping
   * expects ever arrives, whether a value is a string or an array, or how an event
   * name is cased, without exporting raw events. Statistics come from up to the
   * 1,000 most recent events in the window, fewer when payloads are large
   * (`sampleSize` says how many); `eventCount` is the exact total. Values are never
   * returned for paths that identify a person (email, phone, name, IP, click IDs),
   * for objects and arrays, or for paths with more than 20 distinct values in the
   * sample. Find names with `GET /rest/v1/analytics/event-names`. The window
   * defaults to the last 30 days and spans at most 31; an unknown `sourceId`
   * returns 404. Requires API-key scope or current OAuth user permission:
   * variables:find-custom, web-analytics:view
   */
  eventPropertyStats(
    query: AnalyticsEventPropertyStatsParams,
    options?: RequestOptions,
  ): APIPromise<AnalyticsEventPropertyStatsResponse> {
    return this._client.get('/rest/v1/analytics/event-property-stats', { query, ...options });
  }
}

export interface AnalyticsQueryCatalogResponse {
  /**
   * Fields available to analytics report filters.
   */
  entries: Array<AnalyticsQueryCatalogResponse.Entry>;

  /**
   * Known limits of analytics filtering.
   */
  limitations: Array<string>;

  /**
   * Catalog format version.
   */
  version: 1;
}

export namespace AnalyticsQueryCatalogResponse {
  export interface Entry {
    /**
     * Catalog identifier for this filterable field.
     */
    id: string;

    /**
     * Human-readable field name.
     */
    label: string;

    /**
     * How a filter treats events where the field is absent.
     */
    missingBehavior: string;

    /**
     * Operators this field accepts in a filter condition.
     */
    operators: Array<string>;

    /**
     * Data source that supplies the field value.
     */
    provider: string;

    /**
     * Whether the field belongs to the event or to its session.
     */
    scope: string;

    /**
     * False when the field identifies a person, so reports can filter on it but not
     * break down by it.
     */
    supportsBreakdown: boolean;

    /**
     * Value type the filter compares against.
     */
    type: string;

    /**
     * Value types allowed for a path-based field.
     */
    allowedTypes?: Array<string> | null;

    /**
     * True when a property path must be supplied, as for custom event properties.
     */
    requiresPath?: boolean | null;
  }
}

export interface AnalyticsPropertySuggestionsResponse {
  /**
   * Property paths and value types observed in a sample of recent events.
   */
  entities: Array<AnalyticsPropertySuggestionsResponse.Entity>;

  /**
   * Start of the observation window the suggestions were drawn from.
   */
  from: string;

  /**
   * True when the suggestions come from a sample, so some paths may be missing.
   */
  sampled: boolean;

  /**
   * End of the observation window the suggestions were drawn from.
   */
  to: string;
}

export namespace AnalyticsPropertySuggestionsResponse {
  export interface Entity {
    /**
     * Property path segments, outermost first.
     */
    path: Array<string>;

    /**
     * Property bag the path belongs to.
     */
    property: 'event.properties' | 'event.visitor_properties';

    /**
     * False when the path identifies a person, so reports can filter on it but not
     * break down by it.
     */
    supportsBreakdown: boolean;

    /**
     * Value type observed at this path.
     */
    type: 'string' | 'number' | 'boolean';
  }
}

export interface AnalyticsReportingTimeZoneResponse {
  /**
   * False while no admin has chosen a zone, so `timeZone` is the `UTC` default.
   */
  isSet: boolean;

  /**
   * IANA time zone the organization counts analytics days in: date ranges, presets,
   * daily buckets and "today" on Insights, Funnels, Journeys and dashboards. `UTC`
   * until an admin sets one.
   */
  timeZone: string;

  /**
   * Changes when the zone changes. `default` while no zone is set.
   */
  version: string;
}

export interface AnalyticsEventNamesResponse {
  /**
   * Distinct event names seen in the last 30 days, alphabetical. Not paginated: the
   * list holds up to the 500 most frequent names.
   */
  entities: Array<AnalyticsEventNamesResponse.Entity>;

  /**
   * Start of the observation window the suggestions were drawn from.
   */
  from: string;

  /**
   * True when rare names may be missing from the list. Missing names still work when
   * entered exactly.
   */
  sampled: boolean;

  /**
   * End of the observation window the suggestions were drawn from.
   */
  to: string;
}

export namespace AnalyticsEventNamesResponse {
  export interface Entity {
    /**
     * Event name exactly as collected, including `$`-prefixed system events.
     */
    name: string;
  }
}

export interface AnalyticsEventPropertyStatsResponse {
  /**
   * One entry per property path, most common first.
   */
  entities: Array<AnalyticsEventPropertyStatsResponse.Entity>;

  /**
   * Exact number of events with this name in the window, before sampling.
   */
  eventCount: number;

  /**
   * The event name that was profiled.
   */
  eventName: string;

  /**
   * Start of the observation window the suggestions were drawn from.
   */
  from: string;

  /**
   * Sampled events whose property payload was too large to inspect; their paths
   * count as absent, so shares are a lower bound when this is above zero.
   */
  oversizedSampleCount: number;

  /**
   * Most recent events in the window that the property statistics were computed
   * from, at most 1000.
   */
  sampleSize: number;

  /**
   * End of the observation window the suggestions were drawn from.
   */
  to: string;

  /**
   * True when more than 500 paths were seen and only the most common were returned.
   */
  truncated: boolean;
}

export namespace AnalyticsEventPropertyStatsResponse {
  export interface Entity {
    /**
     * Path segments under `property`, outermost first. For `event.default_properties`
     * it is the single property key, which is also filterable as catalog field
     * `event.default_properties.<key>`.
     */
    path: Array<string>;

    /**
     * Where the value lives: custom event properties, custom visitor properties, the
     * consent state the SDK attached, or the default properties the SDK collects (URL,
     * host, referrer, user agent, UTM tags).
     */
    property: 'event.properties' | 'event.visitor_properties' | 'event.consent' | 'event.default_properties';

    /**
     * Sampled events that carry this path with a non-empty value.
     */
    sampleCount: number;

    /**
     * Distinct scalar values seen at this path in the sample, capped at 1000; an
     * approximation of the true distinct count.
     */
    sampleDistinctCount: number;

    /**
     * `sampleCount` divided by `sampleSize`: the share of the event that carries it.
     */
    sampleShare: number;

    /**
     * False when the path identifies a person (an email, phone, name, IP, or click
     * ID); its values are never returned.
     */
    supportsBreakdown: boolean;

    /**
     * Up to 10 most frequent values seen in at least two sampled events, or null when
     * `topValuesOmittedReason` says why values are withheld.
     */
    topValues: Array<Entity.TopValue> | null;

    /**
     * Why `topValues` is null: the path identifies a person, holds objects or arrays,
     * has more than 20 distinct values in the sample, or holds long free-text values.
     */
    topValuesOmittedReason: 'identifies-person' | 'not-scalar' | 'high-cardinality' | 'long-values' | null;

    /**
     * Every JSON type seen at this path in the sample; more than one means mixed
     * types.
     */
    types: Array<'string' | 'number' | 'boolean' | 'array' | 'object' | 'null'>;
  }

  export namespace Entity {
    export interface TopValue {
      /**
       * Sampled events that carried this value.
       */
      count: number;

      /**
       * JSON type of the value.
       */
      type: 'string' | 'number' | 'boolean';

      /**
       * The value as text; `type` says whether it was a string, number, or boolean.
       */
      value: string;
    }
  }
}

export interface AnalyticsPropertySuggestionsParams {
  /**
   * Optional exact event name to scope the suggestions.
   */
  eventName?: string;

  /**
   * Optional exact source identifier to scope the suggestions.
   */
  sourceId?: string;
}

export interface AnalyticsEventPropertyStatsParams {
  /**
   * Exact, case-sensitive event name to profile, as listed by
   * `GET /rest/v1/analytics/event-names`.
   */
  eventName: string;

  /**
   * First UTC day to read (YYYY-MM-DD). Pass with `to`; omit both for the last 30
   * days. The window spans at most 31 days.
   */
  from?: string;

  /**
   * Optional source identifier; only events collected by this source are read.
   */
  sourceId?: string;

  /**
   * Last UTC day to read, inclusive (YYYY-MM-DD).
   */
  to?: string;
}

export declare namespace Analytics {
  export {
    type AnalyticsQueryCatalogResponse as AnalyticsQueryCatalogResponse,
    type AnalyticsPropertySuggestionsResponse as AnalyticsPropertySuggestionsResponse,
    type AnalyticsReportingTimeZoneResponse as AnalyticsReportingTimeZoneResponse,
    type AnalyticsEventNamesResponse as AnalyticsEventNamesResponse,
    type AnalyticsEventPropertyStatsResponse as AnalyticsEventPropertyStatsResponse,
    type AnalyticsPropertySuggestionsParams as AnalyticsPropertySuggestionsParams,
    type AnalyticsEventPropertyStatsParams as AnalyticsEventPropertyStatsParams,
  };
}
