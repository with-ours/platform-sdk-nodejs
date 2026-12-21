// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Experiments extends APIResource {
  /**
   * List experiments for this account. Each experiment includes its full `variants`
   * array and complete primary and secondary metric definitions with any filtered
   * event matchers, so a single paginated call returns a complete client-side
   * experiment config. `variants` is empty when the API key lacks the
   * `experiment:find` scope. Most recently updated first unless `sort` says
   * otherwise. Supports cursor pagination and filtering by `status`, `type`, and
   * free-text `search` matched against experiment id, name, and description. Combine
   * filters with AND semantics. Requires API-key scope or current OAuth user
   * permission: experiment:list
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const experimentListResponse of client.experiments.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: ExperimentListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ExperimentListResponsesCursor, ExperimentListResponse> {
    return this._client.getAPIList('/rest/v1/experiments', Cursor<ExperimentListResponse>, {
      query,
      ...options,
    });
  }

  /**
   * Create a new experiment. Requires API-key scope or current OAuth user
   * permission: experiment:create
   *
   * @example
   * ```ts
   * const experiment = await client.experiments.create({
   *   experimentSettingsId:
   *     'settings_01HZX9BB73EY2Q37VGK5A0VW7A',
   *   name: 'Homepage Hero Headline Test',
   * });
   * ```
   */
  create(body: ExperimentCreateParams, options?: RequestOptions): APIPromise<ExperimentCreateResponse> {
    return this._client.post('/rest/v1/experiments', { body, ...options });
  }

  /**
   * Retrieve one experiment with its variants, lifecycle state, and complete primary
   * and secondary metric definitions, including any filtered event matchers.
   * Requires API-key scope or current OAuth user permission: experiment:find
   *
   * @example
   * ```ts
   * const experiment = await client.experiments.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<ExperimentRetrieveResponse> {
    return this._client.get(path`/rest/v1/experiments/${id}`, options);
  }

  /**
   * Partially update an experiment. Only the fields you send are changed, except
   * `targetingRules` and `metrics`, which are full nested replacements. Preserve
   * every filtered matcher and condition returned by GET or the request returns
   * `FILTERED_EXPERIMENT_METRIC_REQUIRES_FULL_REPLACEMENT`. Renaming a non-draft
   * legacy experiment with no stored key preserves its current name-derived key.
   * Edits are allowed on draft, running, and paused experiments and are recorded in
   * the change log. Only completed experiments return 409 with
   * `A completed experiment can no longer be edited`. Use the lifecycle endpoints
   * (`/start`, `/pause`, `/resume`, `/stop`) to change status. Requires API-key
   * scope or current OAuth user permission: experiment:update
   *
   * @example
   * ```ts
   * const experiment = await client.experiments.update('id');
   * ```
   */
  update(
    id: string,
    body: ExperimentUpdateParams,
    options?: RequestOptions,
  ): APIPromise<ExperimentUpdateResponse> {
    return this._client.patch(path`/rest/v1/experiments/${id}`, { body, ...options });
  }

  /**
   * Delete an experiment. Requires API-key scope or current OAuth user permission:
   * experiment:delete
   *
   * @example
   * ```ts
   * const experiment = await client.experiments.delete('id');
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<ExperimentDeleteResponse> {
    return this._client.delete(path`/rest/v1/experiments/${id}`, options);
  }

  /**
   * Create a draft copy of an experiment. The copy keeps its configuration,
   * variants, and folder, receives a new key, and does not retain lifecycle,
   * rollout, or result state. Requires API-key scope or current OAuth user
   * permission: experiment:create
   *
   * @example
   * ```ts
   * const response = await client.experiments.duplicate('id');
   * ```
   */
  duplicate(id: string, options?: RequestOptions): APIPromise<ExperimentDuplicateResponse> {
    return this._client.post(path`/rest/v1/experiments/${id}/duplicate`, options);
  }

  /**
   * Start an experiment. By default also publishes the experiment, its variants, and
   * its experiment settings atomically as a new version, making them live for end
   * users — this is the canonical publish path for experiment changes, which do NOT
   * flow through `POST /rest/v1/versions`. Other unpublished changes, such as a new
   * allowed event the goal uses, stay in draft. Pass
   * `{ "publishAfterStart": false }` only if a separate publish is desired (e.g.
   * bundling with non-experiment edits via a manual `POST /rest/v1/versions`
   * afterwards). The request body is optional — send `{}` to use defaults. Requires
   * API-key scope or current OAuth user permission: experiment:start
   *
   * @example
   * ```ts
   * const response = await client.experiments.start('id');
   * ```
   */
  start(
    id: string,
    body: ExperimentStartParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ExperimentStartResponse> {
    return this._client.post(path`/rest/v1/experiments/${id}/start`, { body, ...options });
  }

  /**
   * Archive an experiment that serves nothing: a draft, a paused test, or a
   * completed test with no live rollout. It leaves the default list (list with
   * `archived=true` to see it) and cannot start, resume, or roll out until
   * unarchived. Archiving never publishes. Archiving an archived experiment returns
   * it unchanged. Returns 409 for a running experiment or a live rollout. Requires
   * API-key scope or current OAuth user permission: experiment:update
   *
   * @example
   * ```ts
   * const response = await client.experiments.archive('id');
   * ```
   */
  archive(id: string, options?: RequestOptions): APIPromise<ExperimentArchiveResponse> {
    return this._client.post(path`/rest/v1/experiments/${id}/archive`, options);
  }

  /**
   * Return an archived experiment to the list with its status unchanged. Unarchiving
   * an unarchived experiment returns it unchanged. Requires API-key scope or current
   * OAuth user permission: experiment:update
   *
   * @example
   * ```ts
   * const response = await client.experiments.unarchive('id');
   * ```
   */
  unarchive(id: string, options?: RequestOptions): APIPromise<ExperimentUnarchiveResponse> {
    return this._client.post(path`/rest/v1/experiments/${id}/unarchive`, options);
  }

  /**
   * Stop an experiment. The request body is optional — send `{}` to stop without
   * recording a winner. Optionally pass `winnerVariantId` to record the winner
   * (reporting only) and/or `rolloutVariantId` to keep that variant serving to all
   * traffic. Requires API-key scope or current OAuth user permission:
   * experiment:stop
   *
   * @example
   * ```ts
   * const response = await client.experiments.stop('id');
   * ```
   */
  stop(
    id: string,
    body: ExperimentStopParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ExperimentStopResponse> {
    return this._client.post(path`/rest/v1/experiments/${id}/stop`, { body, ...options });
  }

  /**
   * Roll a non-control variant out to 100% of targeted traffic on a completed
   * experiment — the explicit, reversible serving decision that makes a winning
   * experience the ongoing default. Publishes. Reverse with `/end-rollout`. Returns
   * 409 if the experiment is not completed or the variant is the control. Requires
   * API-key scope or current OAuth user permission: experiment:stop
   *
   * @example
   * ```ts
   * const response = await client.experiments.rollout('id', {
   *   variantId: 'var_01HZX8YJH3Z3W1R2Q4M5N6P7Q8',
   * });
   * ```
   */
  rollout(
    id: string,
    body: ExperimentRolloutParams,
    options?: RequestOptions,
  ): APIPromise<ExperimentRolloutResponse> {
    return this._client.post(path`/rest/v1/experiments/${id}/rollout`, { body, ...options });
  }

  /**
   * End an active rollout: stop serving the rolled-out variant so every matching
   * visitor reverts to the original experience. The declared winner is left intact.
   * Publishes. Returns 409 if the experiment is not currently rolled out. Requires
   * API-key scope or current OAuth user permission: experiment:stop
   *
   * @example
   * ```ts
   * const response = await client.experiments.endRollout('id');
   * ```
   */
  endRollout(id: string, options?: RequestOptions): APIPromise<ExperimentEndRolloutResponse> {
    return this._client.post(path`/rest/v1/experiments/${id}/end-rollout`, options);
  }

  /**
   * Declare, change, or clear the winning variant on a completed experiment.
   * Reporting metadata only — it does not change what visitors see and does not
   * republish. Omit `winnerVariantId` to clear. To make the winner live, use
   * `/rollout`. Requires API-key scope or current OAuth user permission:
   * experiment:stop
   *
   * @example
   * ```ts
   * const response = await client.experiments.winner('id');
   * ```
   */
  winner(
    id: string,
    body: ExperimentWinnerParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ExperimentWinnerResponse> {
    return this._client.post(path`/rest/v1/experiments/${id}/winner`, { body, ...options });
  }

  /**
   * Pause a running experiment. Once published, every visitor sees the original page
   * until the experiment is resumed. A paused personalization can have its variant
   * content edited. The request body is optional. Requires API-key scope or current
   * OAuth user permission: experiment:stop
   *
   * @example
   * ```ts
   * const response = await client.experiments.pause('id');
   * ```
   */
  pause(
    id: string,
    body: ExperimentPauseParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ExperimentPauseResponse> {
    return this._client.post(path`/rest/v1/experiments/${id}/pause`, { body, ...options });
  }

  /**
   * Resume a paused experiment so visitors can see it again. A stopped
   * personalization can also be resumed, because it has no results to keep final; a
   * stopped A/B test cannot. The request body is optional. Requires API-key scope or
   * current OAuth user permission: experiment:start
   *
   * @example
   * ```ts
   * const response = await client.experiments.resume('id');
   * ```
   */
  resume(
    id: string,
    body: ExperimentResumeParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ExperimentResumeResponse> {
    return this._client.post(path`/rest/v1/experiments/${id}/resume`, { body, ...options });
  }

  /**
   * Aggregate per-variant impressions, conversions, conversion rate, and Bayesian
   * probability-to-be-best across the experiment runtime window. Select a saved goal
   * with `goalId`; `eventName` remains available as a legacy selector. Requires
   * API-key scope or current OAuth user permission: experiment:find
   *
   * @example
   * ```ts
   * const response = await client.experiments.results('id');
   * ```
   */
  results(
    id: string,
    query: ExperimentResultsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ExperimentResultsResponse> {
    return this._client.get(path`/rest/v1/experiments/${id}/results`, { query, ...options });
  }

  /**
   * Return the configured Bayesian, fixed-horizon Frequentist, or Sequential
   * analysis for conversion metrics; Bayesian and Frequentist also support value
   * metrics. The response includes common visitor, impression, readiness, evidence,
   * and data-quality fields plus the applicable method-specific result block.
   * Visitors are the inferential unit; impressions remain a delivery diagnostic.
   * Select a saved goal with `goalId`; `eventName` remains available as a legacy
   * selector. Secondary event overrides are labeled exploratory, and unsupported
   * legacy plans suppress official evidence. Requires API-key scope or current OAuth
   * user permission: experiment:find
   *
   * @example
   * ```ts
   * const response = await client.experiments.analysis('id');
   * ```
   */
  analysis(
    id: string,
    query: ExperimentAnalysisParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ExperimentAnalysisResponse> {
    return this._client.get(path`/rest/v1/experiments/${id}/analysis`, { query, ...options });
  }

  /**
   * Check whether an experiment is reaching visitors as configured, without reading
   * its results. `status` is `NO_RECENT_VISITORS` when a running experiment has had
   * no visitor in the last 7 days, `WAITING_FOR_VISITORS` when it started or resumed
   * within 7 days and nobody has seen it since, `UNEVEN_SPLIT` when visitors are
   * split unlike the configured weights (sample ratio mismatch, p < 0.001),
   * `NOT_MEASURED` for a running personalization, which records no visitors,
   * `NOT_RUNNING` when it is a draft, paused, or completed, and `HEALTHY` otherwise.
   * The split is not checked until every variant expects at least 5 visitors, or
   * once weights change mid-test. Requires API-key scope or current OAuth user
   * permission: experiment:find
   *
   * @example
   * ```ts
   * const response = await client.experiments.health('id');
   * ```
   */
  health(id: string, options?: RequestOptions): APIPromise<ExperimentHealthResponse> {
    return this._client.get(path`/rest/v1/experiments/${id}/health`, options);
  }

  /**
   * Per-day per-variant impressions, conversions, and conversion rate, sliced to a
   * date range. Use this to chart trends, compare windows, or zoom in on a specific
   * period. Pass `goalId` to select a saved goal; `eventName` remains available as a
   * legacy selector. Pass `startDate` / `endDate` (`YYYY-MM-DD`, UTC, both
   * inclusive) to set the window; both default to the full experiment runtime when
   * omitted, so the no-arg call returns every day from start to today (or to
   * `stoppedAt` for completed experiments). The response orders days oldest-first
   * and omits days with neither impressions nor goal events, so an empty `days`
   * array means there was no measured traffic in the window. Requires API-key scope
   * or current OAuth user permission: experiment:find
   *
   * @example
   * ```ts
   * const response = await client.experiments.resultsTimeSeries(
   *   'id',
   * );
   * ```
   */
  resultsTimeSeries(
    id: string,
    query: ExperimentResultsTimeSeriesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ExperimentResultsTimeSeriesResponse> {
    return this._client.get(path`/rest/v1/experiments/${id}/results-time-series`, { query, ...options });
  }

  /**
   * List session replays for sessions in which the `$experiment_impression` event
   * fired for this experiment. Each row is one session with the variant the visitor
   * was assigned for that impression. Sessions are ordered newest first by session
   * start. Filter to one variant with `variant_id`. Cursor pagination via `limit`
   * (1–100, default 25) and `cursor`; malformed cursors return 400. Requires API-key
   * scope or current OAuth user permission: experiment:find
   *
   * @example
   * ```ts
   * const response = await client.experiments.sessionReplays(
   *   'id',
   * );
   * ```
   */
  sessionReplays(
    id: string,
    query: ExperimentSessionReplaysParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ExperimentSessionReplaysResponse> {
    return this._client.get(path`/rest/v1/experiments/${id}/session-replays`, { query, ...options });
  }
}

export type ExperimentListResponsesCursor = Cursor<ExperimentListResponse>;

export interface ExperimentListResponse {
  /**
   * Unique identifier for the experiment.
   */
  id: string;

  /**
   * ISO-8601 timestamp when the experiment was created.
   */
  createdAt: string;

  /**
   * Stable code-facing key for the experiment. Use this with the headless SDK
   * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
   * application code.
   */
  key: string;

  /**
   * Short, human-readable experiment name.
   */
  name: string;

  /**
   * Lifecycle state. `draft` is editable, `running` is active, `paused` is
   * temporarily inactive, and `completed` is permanently stopped.
   */
  status: 'completed' | 'draft' | 'paused' | 'running';

  /**
   * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
   * enrollment without deleting the experiment.
   */
  trafficAllocation: number;

  /**
   * All persisted variants for this experiment, including the control variant. A
   * non-personalization experiment needs at least two variants before it can be
   * started. Reading variants is gated by the `experiment:find` permission: a key
   * holding the `experiment:find` scope always receives them, and a key created by
   * an org admin/member receives them too (that role satisfies the check). A key
   * that holds neither the scope nor a qualifying creator role receives an empty
   * array here.
   */
  variants: Array<ExperimentListResponse.Variant>;

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  analysisConfig?: ExperimentListResponse.AnalysisConfig | null;

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  analysisMetricSnapshot?: ExperimentListResponse.AnalysisMetricSnapshot | null;

  /**
   * ISO-8601 timestamp when the analysis plan was locked at experiment start.
   */
  analysisStartedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was archived. Archived experiments are
   * left out of the list unless `archived=true`, and cannot start, resume, or roll
   * out until unarchived.
   */
  archivedAt?: string | null;

  /**
   * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
   * experiment hypothesis field.
   */
  description?: string | null;

  /**
   * Organization folder this experiment is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * For redirect variants, whether the original page query string should be
   * forwarded onto the redirect URL.
   */
  includeQueryString?: boolean | null;

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  metrics?: ExperimentListResponse.Metrics | null;

  /**
   * Variant currently rolled out to 100% of targeted traffic on a completed
   * experiment. When set (and not the control), the runtime keeps serving it to
   * every matching visitor — a winning redirect becomes an ongoing redirect.
   * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
   * cleared via `POST /experiments/{id}/end-rollout`.
   */
  rolloutVariantId?: string | null;

  /**
   * ISO-8601 timestamp when the experiment most recently entered a running state.
   */
  startedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
   */
  stoppedAt?: string | null;

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
   */
  targetingRules?: ExperimentListResponse.TargetingRules | null;

  /**
   * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
   * `personalization` is always-on targeting.
   */
  type?: 'ab' | 'multivariate' | 'personalization' | null;

  /**
   * ISO-8601 timestamp for the last persisted update, if any.
   */
  updatedAt?: string | null;

  /**
   * Declared winning variant — reporting metadata only. Records which variant won;
   * does NOT change what visitors are served. Set at stop time or later via
   * `POST /experiments/{id}/winner`.
   */
  winnerVariantId?: string | null;
}

export namespace ExperimentListResponse {
  export interface Variant {
    /**
     * Unique identifier for this experiment variant.
     */
    id: string;

    /**
     * Parent experiment ID this variant belongs to.
     */
    experimentId: string;

    /**
     * Whether this is the baseline control variant.
     */
    isControl: boolean;

    /**
     * Human-readable variant name shown in the dashboard and results.
     */
    name: string;

    /**
     * Share of the experiment's traffic as a percentage (0–100). Weights across all
     * variants total 100; the control's weight is the remainder after the treatments.
     */
    weight: number;

    /**
     * Ordered list of declarative DOM mutations applied when this variant is assigned.
     */
    domModifications?: Array<Variant.DomModification> | null;

    /**
     * Target URL for redirect variants. Use either a site-relative path such as
     * `/pricing-v2` or an absolute `https://` URL. Cross-origin `http://` URLs are
     * rejected. Omit for DOM modification variants.
     */
    redirectUrl?: string | null;

    /**
     * How this variant changes the user experience. `dom_modifications` for on-page
     * changes or `redirect` for redirect tests.
     */
    variantType?: 'dom_modifications' | 'redirect' | null;
  }

  export namespace Variant {
    export interface DomModification {
      /**
       * Mutation to apply when the selector matches. Use `redirectUrl` instead of DOM
       * modifications for redirect variants.
       */
      action:
        | 'customCss'
        | 'customJs'
        | 'insertAfter'
        | 'insertBefore'
        | 'remove'
        | 'setAttribute'
        | 'setHtml'
        | 'setImage'
        | 'setStyle'
        | 'setText';

      /**
       * CSS selector used to find the element to modify on the page at runtime.
       */
      selector: string;

      /**
       * Canonical action payload. For `setText` / `setHtml` / `customCss` / `customJs` /
       * `setImage` / `insertBefore` / `insertAfter` this is the literal
       * text/HTML/CSS/JS/URL. For `setStyle` and `setAttribute` it is a JSON-stringified
       * `{key: value}` object; the structured `styles` / `attribute` fields carry the
       * same data.
       */
      value: string;

      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      attribute?: DomModification.Attribute | null;

      /**
       * Populated on read for `setStyle` modifications, parsed from `value`. May also be
       * sent instead of a JSON-stringified `value` on write.
       */
      styles?: Array<DomModification.Style> | null;
    }

    export namespace DomModification {
      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      export interface Attribute {
        /**
         * HTML attribute name.
         */
        name: string;

        /**
         * Attribute value to assign.
         */
        value: string;
      }

      export interface Style {
        /**
         * CSS property name in camelCase or kebab-case.
         */
        property: string;

        /**
         * CSS value to assign to the property.
         */
        value: string;
      }
    }
  }

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  export interface AnalysisConfig {
    confidenceLevel: number;

    method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

    version: number;

    boundary?: string | null;

    cuped?: AnalysisConfig.Cuped | null;

    outcomeWindowDays?: number | null;

    planning?: AnalysisConfig.Planning | null;

    sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
  }

  export namespace AnalysisConfig {
    export interface Cuped {
      covariate: string;

      enabled: boolean;

      prePeriodDays: number;
    }

    export interface Planning {
      mode: 'MANUAL_TARGET' | 'POWER';

      targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

      baseline?: number | null;

      minimumDetectableEffect?: number | null;

      power?: number | null;
    }

    export namespace Planning {
      export interface TargetVisitorsByVariant {
        /**
         * Variant identifier covered by this fixed-horizon target.
         */
        variantId: string;

        /**
         * Unique exposed visitors required for this variant.
         */
        visitors: number;
      }
    }
  }

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  export interface AnalysisMetricSnapshot {
    eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

    eventName: string;

    goalId: string;

    metricType: 'CONVERSION' | 'VALUE';

    winsorize: boolean;

    winsorizePercentile: number;
  }

  export namespace AnalysisMetricSnapshot {
    export interface EventMatcher {
      /**
       * Event name required by this OR branch.
       */
      eventName: string;

      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      filter?: EventMatcher.Filter | null;
    }

    export namespace EventMatcher {
      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      export interface Filter {
        filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

        version: 1;
      }

      export namespace Filter {
        export interface UnionMember0 {
          children: Array<UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2>;

          kind: 'and' | 'or';
        }

        export namespace UnionMember0 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember1 {
          child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

          kind: 'not';
        }

        export namespace UnionMember1 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember2 {
          kind: 'predicate';

          operator:
            | 'eq'
            | 'neq'
            | 'gt'
            | 'gte'
            | 'lt'
            | 'lte'
            | 'contains'
            | 'not_contains'
            | 'contains_ci'
            | 'not_contains_ci'
            | 'starts_with'
            | 'ends_with'
            | 'in'
            | 'not_in'
            | 'exists'
            | 'missing'
            | 'is_null';

          property: string;

          path?: Array<string>;

          type?: 'string' | 'number' | 'boolean';

          value?: string | number | boolean | Array<string | number | boolean>;
        }
      }
    }
  }

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  export interface Metrics {
    /**
     * Primary success metric used in the results report.
     */
    primary?: Metrics.Primary | null;

    /**
     * Optional secondary metrics tracked alongside the primary goal.
     */
    secondary?: Array<Metrics.Secondary> | null;
  }

  export namespace Metrics {
    /**
     * Primary success metric used in the results report.
     */
    export interface Primary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Primary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Primary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    export interface Secondary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Secondary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Secondary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }
  }

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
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

export interface ExperimentCreateResponse {
  /**
   * Unique identifier for the experiment.
   */
  id: string;

  /**
   * ISO-8601 timestamp when the experiment was created.
   */
  createdAt: string;

  /**
   * Stable code-facing key for the experiment. Use this with the headless SDK
   * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
   * application code.
   */
  key: string;

  /**
   * Short, human-readable experiment name.
   */
  name: string;

  /**
   * Lifecycle state. `draft` is editable, `running` is active, `paused` is
   * temporarily inactive, and `completed` is permanently stopped.
   */
  status: 'completed' | 'draft' | 'paused' | 'running';

  /**
   * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
   * enrollment without deleting the experiment.
   */
  trafficAllocation: number;

  /**
   * All persisted variants for this experiment, including the control variant. A
   * non-personalization experiment needs at least two variants before it can be
   * started. Reading variants is gated by the `experiment:find` permission: a key
   * holding the `experiment:find` scope always receives them, and a key created by
   * an org admin/member receives them too (that role satisfies the check). A key
   * that holds neither the scope nor a qualifying creator role receives an empty
   * array here.
   */
  variants: Array<ExperimentCreateResponse.Variant>;

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  analysisConfig?: ExperimentCreateResponse.AnalysisConfig | null;

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  analysisMetricSnapshot?: ExperimentCreateResponse.AnalysisMetricSnapshot | null;

  /**
   * ISO-8601 timestamp when the analysis plan was locked at experiment start.
   */
  analysisStartedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was archived. Archived experiments are
   * left out of the list unless `archived=true`, and cannot start, resume, or roll
   * out until unarchived.
   */
  archivedAt?: string | null;

  /**
   * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
   * experiment hypothesis field.
   */
  description?: string | null;

  /**
   * Organization folder this experiment is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * For redirect variants, whether the original page query string should be
   * forwarded onto the redirect URL.
   */
  includeQueryString?: boolean | null;

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  metrics?: ExperimentCreateResponse.Metrics | null;

  /**
   * Variant currently rolled out to 100% of targeted traffic on a completed
   * experiment. When set (and not the control), the runtime keeps serving it to
   * every matching visitor — a winning redirect becomes an ongoing redirect.
   * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
   * cleared via `POST /experiments/{id}/end-rollout`.
   */
  rolloutVariantId?: string | null;

  /**
   * ISO-8601 timestamp when the experiment most recently entered a running state.
   */
  startedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
   */
  stoppedAt?: string | null;

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
   */
  targetingRules?: ExperimentCreateResponse.TargetingRules | null;

  /**
   * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
   * `personalization` is always-on targeting.
   */
  type?: 'ab' | 'multivariate' | 'personalization' | null;

  /**
   * ISO-8601 timestamp for the last persisted update, if any.
   */
  updatedAt?: string | null;

  /**
   * Declared winning variant — reporting metadata only. Records which variant won;
   * does NOT change what visitors are served. Set at stop time or later via
   * `POST /experiments/{id}/winner`.
   */
  winnerVariantId?: string | null;
}

export namespace ExperimentCreateResponse {
  export interface Variant {
    /**
     * Unique identifier for this experiment variant.
     */
    id: string;

    /**
     * Parent experiment ID this variant belongs to.
     */
    experimentId: string;

    /**
     * Whether this is the baseline control variant.
     */
    isControl: boolean;

    /**
     * Human-readable variant name shown in the dashboard and results.
     */
    name: string;

    /**
     * Share of the experiment's traffic as a percentage (0–100). Weights across all
     * variants total 100; the control's weight is the remainder after the treatments.
     */
    weight: number;

    /**
     * Ordered list of declarative DOM mutations applied when this variant is assigned.
     */
    domModifications?: Array<Variant.DomModification> | null;

    /**
     * Target URL for redirect variants. Use either a site-relative path such as
     * `/pricing-v2` or an absolute `https://` URL. Cross-origin `http://` URLs are
     * rejected. Omit for DOM modification variants.
     */
    redirectUrl?: string | null;

    /**
     * How this variant changes the user experience. `dom_modifications` for on-page
     * changes or `redirect` for redirect tests.
     */
    variantType?: 'dom_modifications' | 'redirect' | null;
  }

  export namespace Variant {
    export interface DomModification {
      /**
       * Mutation to apply when the selector matches. Use `redirectUrl` instead of DOM
       * modifications for redirect variants.
       */
      action:
        | 'customCss'
        | 'customJs'
        | 'insertAfter'
        | 'insertBefore'
        | 'remove'
        | 'setAttribute'
        | 'setHtml'
        | 'setImage'
        | 'setStyle'
        | 'setText';

      /**
       * CSS selector used to find the element to modify on the page at runtime.
       */
      selector: string;

      /**
       * Canonical action payload. For `setText` / `setHtml` / `customCss` / `customJs` /
       * `setImage` / `insertBefore` / `insertAfter` this is the literal
       * text/HTML/CSS/JS/URL. For `setStyle` and `setAttribute` it is a JSON-stringified
       * `{key: value}` object; the structured `styles` / `attribute` fields carry the
       * same data.
       */
      value: string;

      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      attribute?: DomModification.Attribute | null;

      /**
       * Populated on read for `setStyle` modifications, parsed from `value`. May also be
       * sent instead of a JSON-stringified `value` on write.
       */
      styles?: Array<DomModification.Style> | null;
    }

    export namespace DomModification {
      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      export interface Attribute {
        /**
         * HTML attribute name.
         */
        name: string;

        /**
         * Attribute value to assign.
         */
        value: string;
      }

      export interface Style {
        /**
         * CSS property name in camelCase or kebab-case.
         */
        property: string;

        /**
         * CSS value to assign to the property.
         */
        value: string;
      }
    }
  }

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  export interface AnalysisConfig {
    confidenceLevel: number;

    method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

    version: number;

    boundary?: string | null;

    cuped?: AnalysisConfig.Cuped | null;

    outcomeWindowDays?: number | null;

    planning?: AnalysisConfig.Planning | null;

    sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
  }

  export namespace AnalysisConfig {
    export interface Cuped {
      covariate: string;

      enabled: boolean;

      prePeriodDays: number;
    }

    export interface Planning {
      mode: 'MANUAL_TARGET' | 'POWER';

      targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

      baseline?: number | null;

      minimumDetectableEffect?: number | null;

      power?: number | null;
    }

    export namespace Planning {
      export interface TargetVisitorsByVariant {
        /**
         * Variant identifier covered by this fixed-horizon target.
         */
        variantId: string;

        /**
         * Unique exposed visitors required for this variant.
         */
        visitors: number;
      }
    }
  }

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  export interface AnalysisMetricSnapshot {
    eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

    eventName: string;

    goalId: string;

    metricType: 'CONVERSION' | 'VALUE';

    winsorize: boolean;

    winsorizePercentile: number;
  }

  export namespace AnalysisMetricSnapshot {
    export interface EventMatcher {
      /**
       * Event name required by this OR branch.
       */
      eventName: string;

      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      filter?: EventMatcher.Filter | null;
    }

    export namespace EventMatcher {
      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      export interface Filter {
        filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

        version: 1;
      }

      export namespace Filter {
        export interface UnionMember0 {
          children: Array<UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2>;

          kind: 'and' | 'or';
        }

        export namespace UnionMember0 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember1 {
          child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

          kind: 'not';
        }

        export namespace UnionMember1 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember2 {
          kind: 'predicate';

          operator:
            | 'eq'
            | 'neq'
            | 'gt'
            | 'gte'
            | 'lt'
            | 'lte'
            | 'contains'
            | 'not_contains'
            | 'contains_ci'
            | 'not_contains_ci'
            | 'starts_with'
            | 'ends_with'
            | 'in'
            | 'not_in'
            | 'exists'
            | 'missing'
            | 'is_null';

          property: string;

          path?: Array<string>;

          type?: 'string' | 'number' | 'boolean';

          value?: string | number | boolean | Array<string | number | boolean>;
        }
      }
    }
  }

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  export interface Metrics {
    /**
     * Primary success metric used in the results report.
     */
    primary?: Metrics.Primary | null;

    /**
     * Optional secondary metrics tracked alongside the primary goal.
     */
    secondary?: Array<Metrics.Secondary> | null;
  }

  export namespace Metrics {
    /**
     * Primary success metric used in the results report.
     */
    export interface Primary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Primary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Primary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    export interface Secondary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Secondary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Secondary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }
  }

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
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

export interface ExperimentRetrieveResponse {
  /**
   * Unique identifier for the experiment.
   */
  id: string;

  /**
   * ISO-8601 timestamp when the experiment was created.
   */
  createdAt: string;

  /**
   * Stable code-facing key for the experiment. Use this with the headless SDK
   * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
   * application code.
   */
  key: string;

  /**
   * Short, human-readable experiment name.
   */
  name: string;

  /**
   * Lifecycle state. `draft` is editable, `running` is active, `paused` is
   * temporarily inactive, and `completed` is permanently stopped.
   */
  status: 'completed' | 'draft' | 'paused' | 'running';

  /**
   * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
   * enrollment without deleting the experiment.
   */
  trafficAllocation: number;

  /**
   * All persisted variants for this experiment, including the control variant. A
   * non-personalization experiment needs at least two variants before it can be
   * started. Reading variants is gated by the `experiment:find` permission: a key
   * holding the `experiment:find` scope always receives them, and a key created by
   * an org admin/member receives them too (that role satisfies the check). A key
   * that holds neither the scope nor a qualifying creator role receives an empty
   * array here.
   */
  variants: Array<ExperimentRetrieveResponse.Variant>;

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  analysisConfig?: ExperimentRetrieveResponse.AnalysisConfig | null;

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  analysisMetricSnapshot?: ExperimentRetrieveResponse.AnalysisMetricSnapshot | null;

  /**
   * ISO-8601 timestamp when the analysis plan was locked at experiment start.
   */
  analysisStartedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was archived. Archived experiments are
   * left out of the list unless `archived=true`, and cannot start, resume, or roll
   * out until unarchived.
   */
  archivedAt?: string | null;

  /**
   * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
   * experiment hypothesis field.
   */
  description?: string | null;

  /**
   * Organization folder this experiment is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * For redirect variants, whether the original page query string should be
   * forwarded onto the redirect URL.
   */
  includeQueryString?: boolean | null;

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  metrics?: ExperimentRetrieveResponse.Metrics | null;

  /**
   * Variant currently rolled out to 100% of targeted traffic on a completed
   * experiment. When set (and not the control), the runtime keeps serving it to
   * every matching visitor — a winning redirect becomes an ongoing redirect.
   * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
   * cleared via `POST /experiments/{id}/end-rollout`.
   */
  rolloutVariantId?: string | null;

  /**
   * ISO-8601 timestamp when the experiment most recently entered a running state.
   */
  startedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
   */
  stoppedAt?: string | null;

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
   */
  targetingRules?: ExperimentRetrieveResponse.TargetingRules | null;

  /**
   * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
   * `personalization` is always-on targeting.
   */
  type?: 'ab' | 'multivariate' | 'personalization' | null;

  /**
   * ISO-8601 timestamp for the last persisted update, if any.
   */
  updatedAt?: string | null;

  /**
   * Declared winning variant — reporting metadata only. Records which variant won;
   * does NOT change what visitors are served. Set at stop time or later via
   * `POST /experiments/{id}/winner`.
   */
  winnerVariantId?: string | null;
}

export namespace ExperimentRetrieveResponse {
  export interface Variant {
    /**
     * Unique identifier for this experiment variant.
     */
    id: string;

    /**
     * Parent experiment ID this variant belongs to.
     */
    experimentId: string;

    /**
     * Whether this is the baseline control variant.
     */
    isControl: boolean;

    /**
     * Human-readable variant name shown in the dashboard and results.
     */
    name: string;

    /**
     * Share of the experiment's traffic as a percentage (0–100). Weights across all
     * variants total 100; the control's weight is the remainder after the treatments.
     */
    weight: number;

    /**
     * Ordered list of declarative DOM mutations applied when this variant is assigned.
     */
    domModifications?: Array<Variant.DomModification> | null;

    /**
     * Target URL for redirect variants. Use either a site-relative path such as
     * `/pricing-v2` or an absolute `https://` URL. Cross-origin `http://` URLs are
     * rejected. Omit for DOM modification variants.
     */
    redirectUrl?: string | null;

    /**
     * How this variant changes the user experience. `dom_modifications` for on-page
     * changes or `redirect` for redirect tests.
     */
    variantType?: 'dom_modifications' | 'redirect' | null;
  }

  export namespace Variant {
    export interface DomModification {
      /**
       * Mutation to apply when the selector matches. Use `redirectUrl` instead of DOM
       * modifications for redirect variants.
       */
      action:
        | 'customCss'
        | 'customJs'
        | 'insertAfter'
        | 'insertBefore'
        | 'remove'
        | 'setAttribute'
        | 'setHtml'
        | 'setImage'
        | 'setStyle'
        | 'setText';

      /**
       * CSS selector used to find the element to modify on the page at runtime.
       */
      selector: string;

      /**
       * Canonical action payload. For `setText` / `setHtml` / `customCss` / `customJs` /
       * `setImage` / `insertBefore` / `insertAfter` this is the literal
       * text/HTML/CSS/JS/URL. For `setStyle` and `setAttribute` it is a JSON-stringified
       * `{key: value}` object; the structured `styles` / `attribute` fields carry the
       * same data.
       */
      value: string;

      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      attribute?: DomModification.Attribute | null;

      /**
       * Populated on read for `setStyle` modifications, parsed from `value`. May also be
       * sent instead of a JSON-stringified `value` on write.
       */
      styles?: Array<DomModification.Style> | null;
    }

    export namespace DomModification {
      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      export interface Attribute {
        /**
         * HTML attribute name.
         */
        name: string;

        /**
         * Attribute value to assign.
         */
        value: string;
      }

      export interface Style {
        /**
         * CSS property name in camelCase or kebab-case.
         */
        property: string;

        /**
         * CSS value to assign to the property.
         */
        value: string;
      }
    }
  }

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  export interface AnalysisConfig {
    confidenceLevel: number;

    method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

    version: number;

    boundary?: string | null;

    cuped?: AnalysisConfig.Cuped | null;

    outcomeWindowDays?: number | null;

    planning?: AnalysisConfig.Planning | null;

    sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
  }

  export namespace AnalysisConfig {
    export interface Cuped {
      covariate: string;

      enabled: boolean;

      prePeriodDays: number;
    }

    export interface Planning {
      mode: 'MANUAL_TARGET' | 'POWER';

      targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

      baseline?: number | null;

      minimumDetectableEffect?: number | null;

      power?: number | null;
    }

    export namespace Planning {
      export interface TargetVisitorsByVariant {
        /**
         * Variant identifier covered by this fixed-horizon target.
         */
        variantId: string;

        /**
         * Unique exposed visitors required for this variant.
         */
        visitors: number;
      }
    }
  }

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  export interface AnalysisMetricSnapshot {
    eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

    eventName: string;

    goalId: string;

    metricType: 'CONVERSION' | 'VALUE';

    winsorize: boolean;

    winsorizePercentile: number;
  }

  export namespace AnalysisMetricSnapshot {
    export interface EventMatcher {
      /**
       * Event name required by this OR branch.
       */
      eventName: string;

      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      filter?: EventMatcher.Filter | null;
    }

    export namespace EventMatcher {
      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      export interface Filter {
        filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

        version: 1;
      }

      export namespace Filter {
        export interface UnionMember0 {
          children: Array<UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2>;

          kind: 'and' | 'or';
        }

        export namespace UnionMember0 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember1 {
          child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

          kind: 'not';
        }

        export namespace UnionMember1 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember2 {
          kind: 'predicate';

          operator:
            | 'eq'
            | 'neq'
            | 'gt'
            | 'gte'
            | 'lt'
            | 'lte'
            | 'contains'
            | 'not_contains'
            | 'contains_ci'
            | 'not_contains_ci'
            | 'starts_with'
            | 'ends_with'
            | 'in'
            | 'not_in'
            | 'exists'
            | 'missing'
            | 'is_null';

          property: string;

          path?: Array<string>;

          type?: 'string' | 'number' | 'boolean';

          value?: string | number | boolean | Array<string | number | boolean>;
        }
      }
    }
  }

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  export interface Metrics {
    /**
     * Primary success metric used in the results report.
     */
    primary?: Metrics.Primary | null;

    /**
     * Optional secondary metrics tracked alongside the primary goal.
     */
    secondary?: Array<Metrics.Secondary> | null;
  }

  export namespace Metrics {
    /**
     * Primary success metric used in the results report.
     */
    export interface Primary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Primary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Primary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    export interface Secondary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Secondary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Secondary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }
  }

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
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

export interface ExperimentUpdateResponse {
  /**
   * Unique identifier for the experiment.
   */
  id: string;

  /**
   * ISO-8601 timestamp when the experiment was created.
   */
  createdAt: string;

  /**
   * Stable code-facing key for the experiment. Use this with the headless SDK
   * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
   * application code.
   */
  key: string;

  /**
   * Short, human-readable experiment name.
   */
  name: string;

  /**
   * Lifecycle state. `draft` is editable, `running` is active, `paused` is
   * temporarily inactive, and `completed` is permanently stopped.
   */
  status: 'completed' | 'draft' | 'paused' | 'running';

  /**
   * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
   * enrollment without deleting the experiment.
   */
  trafficAllocation: number;

  /**
   * All persisted variants for this experiment, including the control variant. A
   * non-personalization experiment needs at least two variants before it can be
   * started. Reading variants is gated by the `experiment:find` permission: a key
   * holding the `experiment:find` scope always receives them, and a key created by
   * an org admin/member receives them too (that role satisfies the check). A key
   * that holds neither the scope nor a qualifying creator role receives an empty
   * array here.
   */
  variants: Array<ExperimentUpdateResponse.Variant>;

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  analysisConfig?: ExperimentUpdateResponse.AnalysisConfig | null;

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  analysisMetricSnapshot?: ExperimentUpdateResponse.AnalysisMetricSnapshot | null;

  /**
   * ISO-8601 timestamp when the analysis plan was locked at experiment start.
   */
  analysisStartedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was archived. Archived experiments are
   * left out of the list unless `archived=true`, and cannot start, resume, or roll
   * out until unarchived.
   */
  archivedAt?: string | null;

  /**
   * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
   * experiment hypothesis field.
   */
  description?: string | null;

  /**
   * Organization folder this experiment is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * For redirect variants, whether the original page query string should be
   * forwarded onto the redirect URL.
   */
  includeQueryString?: boolean | null;

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  metrics?: ExperimentUpdateResponse.Metrics | null;

  /**
   * Variant currently rolled out to 100% of targeted traffic on a completed
   * experiment. When set (and not the control), the runtime keeps serving it to
   * every matching visitor — a winning redirect becomes an ongoing redirect.
   * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
   * cleared via `POST /experiments/{id}/end-rollout`.
   */
  rolloutVariantId?: string | null;

  /**
   * ISO-8601 timestamp when the experiment most recently entered a running state.
   */
  startedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
   */
  stoppedAt?: string | null;

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
   */
  targetingRules?: ExperimentUpdateResponse.TargetingRules | null;

  /**
   * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
   * `personalization` is always-on targeting.
   */
  type?: 'ab' | 'multivariate' | 'personalization' | null;

  /**
   * ISO-8601 timestamp for the last persisted update, if any.
   */
  updatedAt?: string | null;

  /**
   * Declared winning variant — reporting metadata only. Records which variant won;
   * does NOT change what visitors are served. Set at stop time or later via
   * `POST /experiments/{id}/winner`.
   */
  winnerVariantId?: string | null;
}

export namespace ExperimentUpdateResponse {
  export interface Variant {
    /**
     * Unique identifier for this experiment variant.
     */
    id: string;

    /**
     * Parent experiment ID this variant belongs to.
     */
    experimentId: string;

    /**
     * Whether this is the baseline control variant.
     */
    isControl: boolean;

    /**
     * Human-readable variant name shown in the dashboard and results.
     */
    name: string;

    /**
     * Share of the experiment's traffic as a percentage (0–100). Weights across all
     * variants total 100; the control's weight is the remainder after the treatments.
     */
    weight: number;

    /**
     * Ordered list of declarative DOM mutations applied when this variant is assigned.
     */
    domModifications?: Array<Variant.DomModification> | null;

    /**
     * Target URL for redirect variants. Use either a site-relative path such as
     * `/pricing-v2` or an absolute `https://` URL. Cross-origin `http://` URLs are
     * rejected. Omit for DOM modification variants.
     */
    redirectUrl?: string | null;

    /**
     * How this variant changes the user experience. `dom_modifications` for on-page
     * changes or `redirect` for redirect tests.
     */
    variantType?: 'dom_modifications' | 'redirect' | null;
  }

  export namespace Variant {
    export interface DomModification {
      /**
       * Mutation to apply when the selector matches. Use `redirectUrl` instead of DOM
       * modifications for redirect variants.
       */
      action:
        | 'customCss'
        | 'customJs'
        | 'insertAfter'
        | 'insertBefore'
        | 'remove'
        | 'setAttribute'
        | 'setHtml'
        | 'setImage'
        | 'setStyle'
        | 'setText';

      /**
       * CSS selector used to find the element to modify on the page at runtime.
       */
      selector: string;

      /**
       * Canonical action payload. For `setText` / `setHtml` / `customCss` / `customJs` /
       * `setImage` / `insertBefore` / `insertAfter` this is the literal
       * text/HTML/CSS/JS/URL. For `setStyle` and `setAttribute` it is a JSON-stringified
       * `{key: value}` object; the structured `styles` / `attribute` fields carry the
       * same data.
       */
      value: string;

      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      attribute?: DomModification.Attribute | null;

      /**
       * Populated on read for `setStyle` modifications, parsed from `value`. May also be
       * sent instead of a JSON-stringified `value` on write.
       */
      styles?: Array<DomModification.Style> | null;
    }

    export namespace DomModification {
      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      export interface Attribute {
        /**
         * HTML attribute name.
         */
        name: string;

        /**
         * Attribute value to assign.
         */
        value: string;
      }

      export interface Style {
        /**
         * CSS property name in camelCase or kebab-case.
         */
        property: string;

        /**
         * CSS value to assign to the property.
         */
        value: string;
      }
    }
  }

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  export interface AnalysisConfig {
    confidenceLevel: number;

    method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

    version: number;

    boundary?: string | null;

    cuped?: AnalysisConfig.Cuped | null;

    outcomeWindowDays?: number | null;

    planning?: AnalysisConfig.Planning | null;

    sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
  }

  export namespace AnalysisConfig {
    export interface Cuped {
      covariate: string;

      enabled: boolean;

      prePeriodDays: number;
    }

    export interface Planning {
      mode: 'MANUAL_TARGET' | 'POWER';

      targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

      baseline?: number | null;

      minimumDetectableEffect?: number | null;

      power?: number | null;
    }

    export namespace Planning {
      export interface TargetVisitorsByVariant {
        /**
         * Variant identifier covered by this fixed-horizon target.
         */
        variantId: string;

        /**
         * Unique exposed visitors required for this variant.
         */
        visitors: number;
      }
    }
  }

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  export interface AnalysisMetricSnapshot {
    eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

    eventName: string;

    goalId: string;

    metricType: 'CONVERSION' | 'VALUE';

    winsorize: boolean;

    winsorizePercentile: number;
  }

  export namespace AnalysisMetricSnapshot {
    export interface EventMatcher {
      /**
       * Event name required by this OR branch.
       */
      eventName: string;

      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      filter?: EventMatcher.Filter | null;
    }

    export namespace EventMatcher {
      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      export interface Filter {
        filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

        version: 1;
      }

      export namespace Filter {
        export interface UnionMember0 {
          children: Array<UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2>;

          kind: 'and' | 'or';
        }

        export namespace UnionMember0 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember1 {
          child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

          kind: 'not';
        }

        export namespace UnionMember1 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember2 {
          kind: 'predicate';

          operator:
            | 'eq'
            | 'neq'
            | 'gt'
            | 'gte'
            | 'lt'
            | 'lte'
            | 'contains'
            | 'not_contains'
            | 'contains_ci'
            | 'not_contains_ci'
            | 'starts_with'
            | 'ends_with'
            | 'in'
            | 'not_in'
            | 'exists'
            | 'missing'
            | 'is_null';

          property: string;

          path?: Array<string>;

          type?: 'string' | 'number' | 'boolean';

          value?: string | number | boolean | Array<string | number | boolean>;
        }
      }
    }
  }

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  export interface Metrics {
    /**
     * Primary success metric used in the results report.
     */
    primary?: Metrics.Primary | null;

    /**
     * Optional secondary metrics tracked alongside the primary goal.
     */
    secondary?: Array<Metrics.Secondary> | null;
  }

  export namespace Metrics {
    /**
     * Primary success metric used in the results report.
     */
    export interface Primary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Primary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Primary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    export interface Secondary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Secondary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Secondary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }
  }

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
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

/**
 * Whether the experiment was deleted successfully.
 */
export type ExperimentDeleteResponse = boolean;

export interface ExperimentDuplicateResponse {
  /**
   * Unique identifier for the experiment.
   */
  id: string;

  /**
   * ISO-8601 timestamp when the experiment was created.
   */
  createdAt: string;

  /**
   * Stable code-facing key for the experiment. Use this with the headless SDK
   * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
   * application code.
   */
  key: string;

  /**
   * Short, human-readable experiment name.
   */
  name: string;

  /**
   * Lifecycle state. `draft` is editable, `running` is active, `paused` is
   * temporarily inactive, and `completed` is permanently stopped.
   */
  status: 'completed' | 'draft' | 'paused' | 'running';

  /**
   * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
   * enrollment without deleting the experiment.
   */
  trafficAllocation: number;

  /**
   * All persisted variants for this experiment, including the control variant. A
   * non-personalization experiment needs at least two variants before it can be
   * started. Reading variants is gated by the `experiment:find` permission: a key
   * holding the `experiment:find` scope always receives them, and a key created by
   * an org admin/member receives them too (that role satisfies the check). A key
   * that holds neither the scope nor a qualifying creator role receives an empty
   * array here.
   */
  variants: Array<ExperimentDuplicateResponse.Variant>;

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  analysisConfig?: ExperimentDuplicateResponse.AnalysisConfig | null;

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  analysisMetricSnapshot?: ExperimentDuplicateResponse.AnalysisMetricSnapshot | null;

  /**
   * ISO-8601 timestamp when the analysis plan was locked at experiment start.
   */
  analysisStartedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was archived. Archived experiments are
   * left out of the list unless `archived=true`, and cannot start, resume, or roll
   * out until unarchived.
   */
  archivedAt?: string | null;

  /**
   * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
   * experiment hypothesis field.
   */
  description?: string | null;

  /**
   * Organization folder this experiment is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * For redirect variants, whether the original page query string should be
   * forwarded onto the redirect URL.
   */
  includeQueryString?: boolean | null;

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  metrics?: ExperimentDuplicateResponse.Metrics | null;

  /**
   * Variant currently rolled out to 100% of targeted traffic on a completed
   * experiment. When set (and not the control), the runtime keeps serving it to
   * every matching visitor — a winning redirect becomes an ongoing redirect.
   * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
   * cleared via `POST /experiments/{id}/end-rollout`.
   */
  rolloutVariantId?: string | null;

  /**
   * ISO-8601 timestamp when the experiment most recently entered a running state.
   */
  startedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
   */
  stoppedAt?: string | null;

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
   */
  targetingRules?: ExperimentDuplicateResponse.TargetingRules | null;

  /**
   * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
   * `personalization` is always-on targeting.
   */
  type?: 'ab' | 'multivariate' | 'personalization' | null;

  /**
   * ISO-8601 timestamp for the last persisted update, if any.
   */
  updatedAt?: string | null;

  /**
   * Declared winning variant — reporting metadata only. Records which variant won;
   * does NOT change what visitors are served. Set at stop time or later via
   * `POST /experiments/{id}/winner`.
   */
  winnerVariantId?: string | null;
}

export namespace ExperimentDuplicateResponse {
  export interface Variant {
    /**
     * Unique identifier for this experiment variant.
     */
    id: string;

    /**
     * Parent experiment ID this variant belongs to.
     */
    experimentId: string;

    /**
     * Whether this is the baseline control variant.
     */
    isControl: boolean;

    /**
     * Human-readable variant name shown in the dashboard and results.
     */
    name: string;

    /**
     * Share of the experiment's traffic as a percentage (0–100). Weights across all
     * variants total 100; the control's weight is the remainder after the treatments.
     */
    weight: number;

    /**
     * Ordered list of declarative DOM mutations applied when this variant is assigned.
     */
    domModifications?: Array<Variant.DomModification> | null;

    /**
     * Target URL for redirect variants. Use either a site-relative path such as
     * `/pricing-v2` or an absolute `https://` URL. Cross-origin `http://` URLs are
     * rejected. Omit for DOM modification variants.
     */
    redirectUrl?: string | null;

    /**
     * How this variant changes the user experience. `dom_modifications` for on-page
     * changes or `redirect` for redirect tests.
     */
    variantType?: 'dom_modifications' | 'redirect' | null;
  }

  export namespace Variant {
    export interface DomModification {
      /**
       * Mutation to apply when the selector matches. Use `redirectUrl` instead of DOM
       * modifications for redirect variants.
       */
      action:
        | 'customCss'
        | 'customJs'
        | 'insertAfter'
        | 'insertBefore'
        | 'remove'
        | 'setAttribute'
        | 'setHtml'
        | 'setImage'
        | 'setStyle'
        | 'setText';

      /**
       * CSS selector used to find the element to modify on the page at runtime.
       */
      selector: string;

      /**
       * Canonical action payload. For `setText` / `setHtml` / `customCss` / `customJs` /
       * `setImage` / `insertBefore` / `insertAfter` this is the literal
       * text/HTML/CSS/JS/URL. For `setStyle` and `setAttribute` it is a JSON-stringified
       * `{key: value}` object; the structured `styles` / `attribute` fields carry the
       * same data.
       */
      value: string;

      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      attribute?: DomModification.Attribute | null;

      /**
       * Populated on read for `setStyle` modifications, parsed from `value`. May also be
       * sent instead of a JSON-stringified `value` on write.
       */
      styles?: Array<DomModification.Style> | null;
    }

    export namespace DomModification {
      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      export interface Attribute {
        /**
         * HTML attribute name.
         */
        name: string;

        /**
         * Attribute value to assign.
         */
        value: string;
      }

      export interface Style {
        /**
         * CSS property name in camelCase or kebab-case.
         */
        property: string;

        /**
         * CSS value to assign to the property.
         */
        value: string;
      }
    }
  }

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  export interface AnalysisConfig {
    confidenceLevel: number;

    method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

    version: number;

    boundary?: string | null;

    cuped?: AnalysisConfig.Cuped | null;

    outcomeWindowDays?: number | null;

    planning?: AnalysisConfig.Planning | null;

    sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
  }

  export namespace AnalysisConfig {
    export interface Cuped {
      covariate: string;

      enabled: boolean;

      prePeriodDays: number;
    }

    export interface Planning {
      mode: 'MANUAL_TARGET' | 'POWER';

      targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

      baseline?: number | null;

      minimumDetectableEffect?: number | null;

      power?: number | null;
    }

    export namespace Planning {
      export interface TargetVisitorsByVariant {
        /**
         * Variant identifier covered by this fixed-horizon target.
         */
        variantId: string;

        /**
         * Unique exposed visitors required for this variant.
         */
        visitors: number;
      }
    }
  }

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  export interface AnalysisMetricSnapshot {
    eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

    eventName: string;

    goalId: string;

    metricType: 'CONVERSION' | 'VALUE';

    winsorize: boolean;

    winsorizePercentile: number;
  }

  export namespace AnalysisMetricSnapshot {
    export interface EventMatcher {
      /**
       * Event name required by this OR branch.
       */
      eventName: string;

      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      filter?: EventMatcher.Filter | null;
    }

    export namespace EventMatcher {
      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      export interface Filter {
        filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

        version: 1;
      }

      export namespace Filter {
        export interface UnionMember0 {
          children: Array<UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2>;

          kind: 'and' | 'or';
        }

        export namespace UnionMember0 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember1 {
          child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

          kind: 'not';
        }

        export namespace UnionMember1 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember2 {
          kind: 'predicate';

          operator:
            | 'eq'
            | 'neq'
            | 'gt'
            | 'gte'
            | 'lt'
            | 'lte'
            | 'contains'
            | 'not_contains'
            | 'contains_ci'
            | 'not_contains_ci'
            | 'starts_with'
            | 'ends_with'
            | 'in'
            | 'not_in'
            | 'exists'
            | 'missing'
            | 'is_null';

          property: string;

          path?: Array<string>;

          type?: 'string' | 'number' | 'boolean';

          value?: string | number | boolean | Array<string | number | boolean>;
        }
      }
    }
  }

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  export interface Metrics {
    /**
     * Primary success metric used in the results report.
     */
    primary?: Metrics.Primary | null;

    /**
     * Optional secondary metrics tracked alongside the primary goal.
     */
    secondary?: Array<Metrics.Secondary> | null;
  }

  export namespace Metrics {
    /**
     * Primary success metric used in the results report.
     */
    export interface Primary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Primary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Primary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    export interface Secondary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Secondary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Secondary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }
  }

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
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

export interface ExperimentStartResponse {
  experiment: ExperimentStartResponse.Experiment;

  /**
   * Whether the status change was also published to the current live version
   * immediately.
   */
  publishStatus: 'pending_publish' | 'published';

  /**
   * Number of unpublished version changes detected at the time of the lifecycle
   * action. Null when publishing was not requested or changes could not be
   * inspected. Values greater than 1 mean other unpublished work exists besides this
   * experiment state change; that work stays in draft.
   */
  concurrentVersionChanges?: number | null;
}

export namespace ExperimentStartResponse {
  export interface Experiment {
    /**
     * Unique identifier for the experiment.
     */
    id: string;

    /**
     * ISO-8601 timestamp when the experiment was created.
     */
    createdAt: string;

    /**
     * Stable code-facing key for the experiment. Use this with the headless SDK
     * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
     * application code.
     */
    key: string;

    /**
     * Short, human-readable experiment name.
     */
    name: string;

    /**
     * Lifecycle state. `draft` is editable, `running` is active, `paused` is
     * temporarily inactive, and `completed` is permanently stopped.
     */
    status: 'completed' | 'draft' | 'paused' | 'running';

    /**
     * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
     * enrollment without deleting the experiment.
     */
    trafficAllocation: number;

    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    analysisConfig?: Experiment.AnalysisConfig | null;

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    analysisMetricSnapshot?: Experiment.AnalysisMetricSnapshot | null;

    /**
     * ISO-8601 timestamp when the analysis plan was locked at experiment start.
     */
    analysisStartedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was archived. Archived experiments are
     * left out of the list unless `archived=true`, and cannot start, resume, or roll
     * out until unarchived.
     */
    archivedAt?: string | null;

    /**
     * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
     * experiment hypothesis field.
     */
    description?: string | null;

    /**
     * Organization folder this experiment is filed in, or `null` when unassigned.
     * Filter the list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * For redirect variants, whether the original page query string should be
     * forwarded onto the redirect URL.
     */
    includeQueryString?: boolean | null;

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    metrics?: Experiment.Metrics | null;

    /**
     * Variant currently rolled out to 100% of targeted traffic on a completed
     * experiment. When set (and not the control), the runtime keeps serving it to
     * every matching visitor — a winning redirect becomes an ongoing redirect.
     * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
     * cleared via `POST /experiments/{id}/end-rollout`.
     */
    rolloutVariantId?: string | null;

    /**
     * ISO-8601 timestamp when the experiment most recently entered a running state.
     */
    startedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
     */
    stoppedAt?: string | null;

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
     */
    targetingRules?: Experiment.TargetingRules | null;

    /**
     * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
     * `personalization` is always-on targeting.
     */
    type?: 'ab' | 'multivariate' | 'personalization' | null;

    /**
     * ISO-8601 timestamp for the last persisted update, if any.
     */
    updatedAt?: string | null;

    /**
     * Declared winning variant — reporting metadata only. Records which variant won;
     * does NOT change what visitors are served. Set at stop time or later via
     * `POST /experiments/{id}/winner`.
     */
    winnerVariantId?: string | null;
  }

  export namespace Experiment {
    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    export interface AnalysisConfig {
      confidenceLevel: number;

      method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

      version: number;

      boundary?: string | null;

      cuped?: AnalysisConfig.Cuped | null;

      outcomeWindowDays?: number | null;

      planning?: AnalysisConfig.Planning | null;

      sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
    }

    export namespace AnalysisConfig {
      export interface Cuped {
        covariate: string;

        enabled: boolean;

        prePeriodDays: number;
      }

      export interface Planning {
        mode: 'MANUAL_TARGET' | 'POWER';

        targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

        baseline?: number | null;

        minimumDetectableEffect?: number | null;

        power?: number | null;
      }

      export namespace Planning {
        export interface TargetVisitorsByVariant {
          /**
           * Variant identifier covered by this fixed-horizon target.
           */
          variantId: string;

          /**
           * Unique exposed visitors required for this variant.
           */
          visitors: number;
        }
      }
    }

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    export interface AnalysisMetricSnapshot {
      eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

      eventName: string;

      goalId: string;

      metricType: 'CONVERSION' | 'VALUE';

      winsorize: boolean;

      winsorizePercentile: number;
    }

    export namespace AnalysisMetricSnapshot {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    export interface Metrics {
      /**
       * Primary success metric used in the results report.
       */
      primary?: Metrics.Primary | null;

      /**
       * Optional secondary metrics tracked alongside the primary goal.
       */
      secondary?: Array<Metrics.Secondary> | null;
    }

    export namespace Metrics {
      /**
       * Primary success metric used in the results report.
       */
      export interface Primary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Primary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Primary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }

      export interface Secondary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Secondary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Secondary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }
    }

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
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

export interface ExperimentArchiveResponse {
  /**
   * Unique identifier for the experiment.
   */
  id: string;

  /**
   * ISO-8601 timestamp when the experiment was created.
   */
  createdAt: string;

  /**
   * Stable code-facing key for the experiment. Use this with the headless SDK
   * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
   * application code.
   */
  key: string;

  /**
   * Short, human-readable experiment name.
   */
  name: string;

  /**
   * Lifecycle state. `draft` is editable, `running` is active, `paused` is
   * temporarily inactive, and `completed` is permanently stopped.
   */
  status: 'completed' | 'draft' | 'paused' | 'running';

  /**
   * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
   * enrollment without deleting the experiment.
   */
  trafficAllocation: number;

  /**
   * All persisted variants for this experiment, including the control variant. A
   * non-personalization experiment needs at least two variants before it can be
   * started. Reading variants is gated by the `experiment:find` permission: a key
   * holding the `experiment:find` scope always receives them, and a key created by
   * an org admin/member receives them too (that role satisfies the check). A key
   * that holds neither the scope nor a qualifying creator role receives an empty
   * array here.
   */
  variants: Array<ExperimentArchiveResponse.Variant>;

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  analysisConfig?: ExperimentArchiveResponse.AnalysisConfig | null;

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  analysisMetricSnapshot?: ExperimentArchiveResponse.AnalysisMetricSnapshot | null;

  /**
   * ISO-8601 timestamp when the analysis plan was locked at experiment start.
   */
  analysisStartedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was archived. Archived experiments are
   * left out of the list unless `archived=true`, and cannot start, resume, or roll
   * out until unarchived.
   */
  archivedAt?: string | null;

  /**
   * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
   * experiment hypothesis field.
   */
  description?: string | null;

  /**
   * Organization folder this experiment is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * For redirect variants, whether the original page query string should be
   * forwarded onto the redirect URL.
   */
  includeQueryString?: boolean | null;

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  metrics?: ExperimentArchiveResponse.Metrics | null;

  /**
   * Variant currently rolled out to 100% of targeted traffic on a completed
   * experiment. When set (and not the control), the runtime keeps serving it to
   * every matching visitor — a winning redirect becomes an ongoing redirect.
   * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
   * cleared via `POST /experiments/{id}/end-rollout`.
   */
  rolloutVariantId?: string | null;

  /**
   * ISO-8601 timestamp when the experiment most recently entered a running state.
   */
  startedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
   */
  stoppedAt?: string | null;

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
   */
  targetingRules?: ExperimentArchiveResponse.TargetingRules | null;

  /**
   * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
   * `personalization` is always-on targeting.
   */
  type?: 'ab' | 'multivariate' | 'personalization' | null;

  /**
   * ISO-8601 timestamp for the last persisted update, if any.
   */
  updatedAt?: string | null;

  /**
   * Declared winning variant — reporting metadata only. Records which variant won;
   * does NOT change what visitors are served. Set at stop time or later via
   * `POST /experiments/{id}/winner`.
   */
  winnerVariantId?: string | null;
}

export namespace ExperimentArchiveResponse {
  export interface Variant {
    /**
     * Unique identifier for this experiment variant.
     */
    id: string;

    /**
     * Parent experiment ID this variant belongs to.
     */
    experimentId: string;

    /**
     * Whether this is the baseline control variant.
     */
    isControl: boolean;

    /**
     * Human-readable variant name shown in the dashboard and results.
     */
    name: string;

    /**
     * Share of the experiment's traffic as a percentage (0–100). Weights across all
     * variants total 100; the control's weight is the remainder after the treatments.
     */
    weight: number;

    /**
     * Ordered list of declarative DOM mutations applied when this variant is assigned.
     */
    domModifications?: Array<Variant.DomModification> | null;

    /**
     * Target URL for redirect variants. Use either a site-relative path such as
     * `/pricing-v2` or an absolute `https://` URL. Cross-origin `http://` URLs are
     * rejected. Omit for DOM modification variants.
     */
    redirectUrl?: string | null;

    /**
     * How this variant changes the user experience. `dom_modifications` for on-page
     * changes or `redirect` for redirect tests.
     */
    variantType?: 'dom_modifications' | 'redirect' | null;
  }

  export namespace Variant {
    export interface DomModification {
      /**
       * Mutation to apply when the selector matches. Use `redirectUrl` instead of DOM
       * modifications for redirect variants.
       */
      action:
        | 'customCss'
        | 'customJs'
        | 'insertAfter'
        | 'insertBefore'
        | 'remove'
        | 'setAttribute'
        | 'setHtml'
        | 'setImage'
        | 'setStyle'
        | 'setText';

      /**
       * CSS selector used to find the element to modify on the page at runtime.
       */
      selector: string;

      /**
       * Canonical action payload. For `setText` / `setHtml` / `customCss` / `customJs` /
       * `setImage` / `insertBefore` / `insertAfter` this is the literal
       * text/HTML/CSS/JS/URL. For `setStyle` and `setAttribute` it is a JSON-stringified
       * `{key: value}` object; the structured `styles` / `attribute` fields carry the
       * same data.
       */
      value: string;

      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      attribute?: DomModification.Attribute | null;

      /**
       * Populated on read for `setStyle` modifications, parsed from `value`. May also be
       * sent instead of a JSON-stringified `value` on write.
       */
      styles?: Array<DomModification.Style> | null;
    }

    export namespace DomModification {
      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      export interface Attribute {
        /**
         * HTML attribute name.
         */
        name: string;

        /**
         * Attribute value to assign.
         */
        value: string;
      }

      export interface Style {
        /**
         * CSS property name in camelCase or kebab-case.
         */
        property: string;

        /**
         * CSS value to assign to the property.
         */
        value: string;
      }
    }
  }

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  export interface AnalysisConfig {
    confidenceLevel: number;

    method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

    version: number;

    boundary?: string | null;

    cuped?: AnalysisConfig.Cuped | null;

    outcomeWindowDays?: number | null;

    planning?: AnalysisConfig.Planning | null;

    sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
  }

  export namespace AnalysisConfig {
    export interface Cuped {
      covariate: string;

      enabled: boolean;

      prePeriodDays: number;
    }

    export interface Planning {
      mode: 'MANUAL_TARGET' | 'POWER';

      targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

      baseline?: number | null;

      minimumDetectableEffect?: number | null;

      power?: number | null;
    }

    export namespace Planning {
      export interface TargetVisitorsByVariant {
        /**
         * Variant identifier covered by this fixed-horizon target.
         */
        variantId: string;

        /**
         * Unique exposed visitors required for this variant.
         */
        visitors: number;
      }
    }
  }

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  export interface AnalysisMetricSnapshot {
    eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

    eventName: string;

    goalId: string;

    metricType: 'CONVERSION' | 'VALUE';

    winsorize: boolean;

    winsorizePercentile: number;
  }

  export namespace AnalysisMetricSnapshot {
    export interface EventMatcher {
      /**
       * Event name required by this OR branch.
       */
      eventName: string;

      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      filter?: EventMatcher.Filter | null;
    }

    export namespace EventMatcher {
      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      export interface Filter {
        filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

        version: 1;
      }

      export namespace Filter {
        export interface UnionMember0 {
          children: Array<UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2>;

          kind: 'and' | 'or';
        }

        export namespace UnionMember0 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember1 {
          child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

          kind: 'not';
        }

        export namespace UnionMember1 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember2 {
          kind: 'predicate';

          operator:
            | 'eq'
            | 'neq'
            | 'gt'
            | 'gte'
            | 'lt'
            | 'lte'
            | 'contains'
            | 'not_contains'
            | 'contains_ci'
            | 'not_contains_ci'
            | 'starts_with'
            | 'ends_with'
            | 'in'
            | 'not_in'
            | 'exists'
            | 'missing'
            | 'is_null';

          property: string;

          path?: Array<string>;

          type?: 'string' | 'number' | 'boolean';

          value?: string | number | boolean | Array<string | number | boolean>;
        }
      }
    }
  }

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  export interface Metrics {
    /**
     * Primary success metric used in the results report.
     */
    primary?: Metrics.Primary | null;

    /**
     * Optional secondary metrics tracked alongside the primary goal.
     */
    secondary?: Array<Metrics.Secondary> | null;
  }

  export namespace Metrics {
    /**
     * Primary success metric used in the results report.
     */
    export interface Primary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Primary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Primary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    export interface Secondary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Secondary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Secondary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }
  }

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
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

export interface ExperimentUnarchiveResponse {
  /**
   * Unique identifier for the experiment.
   */
  id: string;

  /**
   * ISO-8601 timestamp when the experiment was created.
   */
  createdAt: string;

  /**
   * Stable code-facing key for the experiment. Use this with the headless SDK
   * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
   * application code.
   */
  key: string;

  /**
   * Short, human-readable experiment name.
   */
  name: string;

  /**
   * Lifecycle state. `draft` is editable, `running` is active, `paused` is
   * temporarily inactive, and `completed` is permanently stopped.
   */
  status: 'completed' | 'draft' | 'paused' | 'running';

  /**
   * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
   * enrollment without deleting the experiment.
   */
  trafficAllocation: number;

  /**
   * All persisted variants for this experiment, including the control variant. A
   * non-personalization experiment needs at least two variants before it can be
   * started. Reading variants is gated by the `experiment:find` permission: a key
   * holding the `experiment:find` scope always receives them, and a key created by
   * an org admin/member receives them too (that role satisfies the check). A key
   * that holds neither the scope nor a qualifying creator role receives an empty
   * array here.
   */
  variants: Array<ExperimentUnarchiveResponse.Variant>;

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  analysisConfig?: ExperimentUnarchiveResponse.AnalysisConfig | null;

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  analysisMetricSnapshot?: ExperimentUnarchiveResponse.AnalysisMetricSnapshot | null;

  /**
   * ISO-8601 timestamp when the analysis plan was locked at experiment start.
   */
  analysisStartedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was archived. Archived experiments are
   * left out of the list unless `archived=true`, and cannot start, resume, or roll
   * out until unarchived.
   */
  archivedAt?: string | null;

  /**
   * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
   * experiment hypothesis field.
   */
  description?: string | null;

  /**
   * Organization folder this experiment is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * For redirect variants, whether the original page query string should be
   * forwarded onto the redirect URL.
   */
  includeQueryString?: boolean | null;

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  metrics?: ExperimentUnarchiveResponse.Metrics | null;

  /**
   * Variant currently rolled out to 100% of targeted traffic on a completed
   * experiment. When set (and not the control), the runtime keeps serving it to
   * every matching visitor — a winning redirect becomes an ongoing redirect.
   * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
   * cleared via `POST /experiments/{id}/end-rollout`.
   */
  rolloutVariantId?: string | null;

  /**
   * ISO-8601 timestamp when the experiment most recently entered a running state.
   */
  startedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
   */
  stoppedAt?: string | null;

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
   */
  targetingRules?: ExperimentUnarchiveResponse.TargetingRules | null;

  /**
   * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
   * `personalization` is always-on targeting.
   */
  type?: 'ab' | 'multivariate' | 'personalization' | null;

  /**
   * ISO-8601 timestamp for the last persisted update, if any.
   */
  updatedAt?: string | null;

  /**
   * Declared winning variant — reporting metadata only. Records which variant won;
   * does NOT change what visitors are served. Set at stop time or later via
   * `POST /experiments/{id}/winner`.
   */
  winnerVariantId?: string | null;
}

export namespace ExperimentUnarchiveResponse {
  export interface Variant {
    /**
     * Unique identifier for this experiment variant.
     */
    id: string;

    /**
     * Parent experiment ID this variant belongs to.
     */
    experimentId: string;

    /**
     * Whether this is the baseline control variant.
     */
    isControl: boolean;

    /**
     * Human-readable variant name shown in the dashboard and results.
     */
    name: string;

    /**
     * Share of the experiment's traffic as a percentage (0–100). Weights across all
     * variants total 100; the control's weight is the remainder after the treatments.
     */
    weight: number;

    /**
     * Ordered list of declarative DOM mutations applied when this variant is assigned.
     */
    domModifications?: Array<Variant.DomModification> | null;

    /**
     * Target URL for redirect variants. Use either a site-relative path such as
     * `/pricing-v2` or an absolute `https://` URL. Cross-origin `http://` URLs are
     * rejected. Omit for DOM modification variants.
     */
    redirectUrl?: string | null;

    /**
     * How this variant changes the user experience. `dom_modifications` for on-page
     * changes or `redirect` for redirect tests.
     */
    variantType?: 'dom_modifications' | 'redirect' | null;
  }

  export namespace Variant {
    export interface DomModification {
      /**
       * Mutation to apply when the selector matches. Use `redirectUrl` instead of DOM
       * modifications for redirect variants.
       */
      action:
        | 'customCss'
        | 'customJs'
        | 'insertAfter'
        | 'insertBefore'
        | 'remove'
        | 'setAttribute'
        | 'setHtml'
        | 'setImage'
        | 'setStyle'
        | 'setText';

      /**
       * CSS selector used to find the element to modify on the page at runtime.
       */
      selector: string;

      /**
       * Canonical action payload. For `setText` / `setHtml` / `customCss` / `customJs` /
       * `setImage` / `insertBefore` / `insertAfter` this is the literal
       * text/HTML/CSS/JS/URL. For `setStyle` and `setAttribute` it is a JSON-stringified
       * `{key: value}` object; the structured `styles` / `attribute` fields carry the
       * same data.
       */
      value: string;

      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      attribute?: DomModification.Attribute | null;

      /**
       * Populated on read for `setStyle` modifications, parsed from `value`. May also be
       * sent instead of a JSON-stringified `value` on write.
       */
      styles?: Array<DomModification.Style> | null;
    }

    export namespace DomModification {
      /**
       * Populated on read for `setAttribute` modifications, parsed from `value`. May
       * also be sent instead of a JSON-stringified `value` on write.
       */
      export interface Attribute {
        /**
         * HTML attribute name.
         */
        name: string;

        /**
         * Attribute value to assign.
         */
        value: string;
      }

      export interface Style {
        /**
         * CSS property name in camelCase or kebab-case.
         */
        property: string;

        /**
         * CSS value to assign to the property.
         */
        value: string;
      }
    }
  }

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  export interface AnalysisConfig {
    confidenceLevel: number;

    method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

    version: number;

    boundary?: string | null;

    cuped?: AnalysisConfig.Cuped | null;

    outcomeWindowDays?: number | null;

    planning?: AnalysisConfig.Planning | null;

    sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
  }

  export namespace AnalysisConfig {
    export interface Cuped {
      covariate: string;

      enabled: boolean;

      prePeriodDays: number;
    }

    export interface Planning {
      mode: 'MANUAL_TARGET' | 'POWER';

      targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

      baseline?: number | null;

      minimumDetectableEffect?: number | null;

      power?: number | null;
    }

    export namespace Planning {
      export interface TargetVisitorsByVariant {
        /**
         * Variant identifier covered by this fixed-horizon target.
         */
        variantId: string;

        /**
         * Unique exposed visitors required for this variant.
         */
        visitors: number;
      }
    }
  }

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  export interface AnalysisMetricSnapshot {
    eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

    eventName: string;

    goalId: string;

    metricType: 'CONVERSION' | 'VALUE';

    winsorize: boolean;

    winsorizePercentile: number;
  }

  export namespace AnalysisMetricSnapshot {
    export interface EventMatcher {
      /**
       * Event name required by this OR branch.
       */
      eventName: string;

      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      filter?: EventMatcher.Filter | null;
    }

    export namespace EventMatcher {
      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      export interface Filter {
        filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

        version: 1;
      }

      export namespace Filter {
        export interface UnionMember0 {
          children: Array<UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2>;

          kind: 'and' | 'or';
        }

        export namespace UnionMember0 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember1 {
          child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

          kind: 'not';
        }

        export namespace UnionMember1 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember2 {
          kind: 'predicate';

          operator:
            | 'eq'
            | 'neq'
            | 'gt'
            | 'gte'
            | 'lt'
            | 'lte'
            | 'contains'
            | 'not_contains'
            | 'contains_ci'
            | 'not_contains_ci'
            | 'starts_with'
            | 'ends_with'
            | 'in'
            | 'not_in'
            | 'exists'
            | 'missing'
            | 'is_null';

          property: string;

          path?: Array<string>;

          type?: 'string' | 'number' | 'boolean';

          value?: string | number | boolean | Array<string | number | boolean>;
        }
      }
    }
  }

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  export interface Metrics {
    /**
     * Primary success metric used in the results report.
     */
    primary?: Metrics.Primary | null;

    /**
     * Optional secondary metrics tracked alongside the primary goal.
     */
    secondary?: Array<Metrics.Secondary> | null;
  }

  export namespace Metrics {
    /**
     * Primary success metric used in the results report.
     */
    export interface Primary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Primary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Primary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    export interface Secondary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Secondary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Secondary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }
  }

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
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

export interface ExperimentStopResponse {
  experiment: ExperimentStopResponse.Experiment;

  /**
   * Whether the status change was also published to the current live version
   * immediately.
   */
  publishStatus: 'pending_publish' | 'published';

  /**
   * Number of unpublished version changes detected at the time of the lifecycle
   * action. Null when publishing was not requested or changes could not be
   * inspected. Values greater than 1 mean other unpublished work exists besides this
   * experiment state change; that work stays in draft.
   */
  concurrentVersionChanges?: number | null;
}

export namespace ExperimentStopResponse {
  export interface Experiment {
    /**
     * Unique identifier for the experiment.
     */
    id: string;

    /**
     * ISO-8601 timestamp when the experiment was created.
     */
    createdAt: string;

    /**
     * Stable code-facing key for the experiment. Use this with the headless SDK
     * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
     * application code.
     */
    key: string;

    /**
     * Short, human-readable experiment name.
     */
    name: string;

    /**
     * Lifecycle state. `draft` is editable, `running` is active, `paused` is
     * temporarily inactive, and `completed` is permanently stopped.
     */
    status: 'completed' | 'draft' | 'paused' | 'running';

    /**
     * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
     * enrollment without deleting the experiment.
     */
    trafficAllocation: number;

    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    analysisConfig?: Experiment.AnalysisConfig | null;

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    analysisMetricSnapshot?: Experiment.AnalysisMetricSnapshot | null;

    /**
     * ISO-8601 timestamp when the analysis plan was locked at experiment start.
     */
    analysisStartedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was archived. Archived experiments are
     * left out of the list unless `archived=true`, and cannot start, resume, or roll
     * out until unarchived.
     */
    archivedAt?: string | null;

    /**
     * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
     * experiment hypothesis field.
     */
    description?: string | null;

    /**
     * Organization folder this experiment is filed in, or `null` when unassigned.
     * Filter the list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * For redirect variants, whether the original page query string should be
     * forwarded onto the redirect URL.
     */
    includeQueryString?: boolean | null;

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    metrics?: Experiment.Metrics | null;

    /**
     * Variant currently rolled out to 100% of targeted traffic on a completed
     * experiment. When set (and not the control), the runtime keeps serving it to
     * every matching visitor — a winning redirect becomes an ongoing redirect.
     * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
     * cleared via `POST /experiments/{id}/end-rollout`.
     */
    rolloutVariantId?: string | null;

    /**
     * ISO-8601 timestamp when the experiment most recently entered a running state.
     */
    startedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
     */
    stoppedAt?: string | null;

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
     */
    targetingRules?: Experiment.TargetingRules | null;

    /**
     * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
     * `personalization` is always-on targeting.
     */
    type?: 'ab' | 'multivariate' | 'personalization' | null;

    /**
     * ISO-8601 timestamp for the last persisted update, if any.
     */
    updatedAt?: string | null;

    /**
     * Declared winning variant — reporting metadata only. Records which variant won;
     * does NOT change what visitors are served. Set at stop time or later via
     * `POST /experiments/{id}/winner`.
     */
    winnerVariantId?: string | null;
  }

  export namespace Experiment {
    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    export interface AnalysisConfig {
      confidenceLevel: number;

      method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

      version: number;

      boundary?: string | null;

      cuped?: AnalysisConfig.Cuped | null;

      outcomeWindowDays?: number | null;

      planning?: AnalysisConfig.Planning | null;

      sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
    }

    export namespace AnalysisConfig {
      export interface Cuped {
        covariate: string;

        enabled: boolean;

        prePeriodDays: number;
      }

      export interface Planning {
        mode: 'MANUAL_TARGET' | 'POWER';

        targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

        baseline?: number | null;

        minimumDetectableEffect?: number | null;

        power?: number | null;
      }

      export namespace Planning {
        export interface TargetVisitorsByVariant {
          /**
           * Variant identifier covered by this fixed-horizon target.
           */
          variantId: string;

          /**
           * Unique exposed visitors required for this variant.
           */
          visitors: number;
        }
      }
    }

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    export interface AnalysisMetricSnapshot {
      eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

      eventName: string;

      goalId: string;

      metricType: 'CONVERSION' | 'VALUE';

      winsorize: boolean;

      winsorizePercentile: number;
    }

    export namespace AnalysisMetricSnapshot {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    export interface Metrics {
      /**
       * Primary success metric used in the results report.
       */
      primary?: Metrics.Primary | null;

      /**
       * Optional secondary metrics tracked alongside the primary goal.
       */
      secondary?: Array<Metrics.Secondary> | null;
    }

    export namespace Metrics {
      /**
       * Primary success metric used in the results report.
       */
      export interface Primary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Primary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Primary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }

      export interface Secondary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Secondary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Secondary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }
    }

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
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

export interface ExperimentRolloutResponse {
  experiment: ExperimentRolloutResponse.Experiment;

  /**
   * Whether the status change was also published to the current live version
   * immediately.
   */
  publishStatus: 'pending_publish' | 'published';

  /**
   * Number of unpublished version changes detected at the time of the lifecycle
   * action. Null when publishing was not requested or changes could not be
   * inspected. Values greater than 1 mean other unpublished work exists besides this
   * experiment state change; that work stays in draft.
   */
  concurrentVersionChanges?: number | null;
}

export namespace ExperimentRolloutResponse {
  export interface Experiment {
    /**
     * Unique identifier for the experiment.
     */
    id: string;

    /**
     * ISO-8601 timestamp when the experiment was created.
     */
    createdAt: string;

    /**
     * Stable code-facing key for the experiment. Use this with the headless SDK
     * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
     * application code.
     */
    key: string;

    /**
     * Short, human-readable experiment name.
     */
    name: string;

    /**
     * Lifecycle state. `draft` is editable, `running` is active, `paused` is
     * temporarily inactive, and `completed` is permanently stopped.
     */
    status: 'completed' | 'draft' | 'paused' | 'running';

    /**
     * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
     * enrollment without deleting the experiment.
     */
    trafficAllocation: number;

    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    analysisConfig?: Experiment.AnalysisConfig | null;

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    analysisMetricSnapshot?: Experiment.AnalysisMetricSnapshot | null;

    /**
     * ISO-8601 timestamp when the analysis plan was locked at experiment start.
     */
    analysisStartedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was archived. Archived experiments are
     * left out of the list unless `archived=true`, and cannot start, resume, or roll
     * out until unarchived.
     */
    archivedAt?: string | null;

    /**
     * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
     * experiment hypothesis field.
     */
    description?: string | null;

    /**
     * Organization folder this experiment is filed in, or `null` when unassigned.
     * Filter the list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * For redirect variants, whether the original page query string should be
     * forwarded onto the redirect URL.
     */
    includeQueryString?: boolean | null;

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    metrics?: Experiment.Metrics | null;

    /**
     * Variant currently rolled out to 100% of targeted traffic on a completed
     * experiment. When set (and not the control), the runtime keeps serving it to
     * every matching visitor — a winning redirect becomes an ongoing redirect.
     * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
     * cleared via `POST /experiments/{id}/end-rollout`.
     */
    rolloutVariantId?: string | null;

    /**
     * ISO-8601 timestamp when the experiment most recently entered a running state.
     */
    startedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
     */
    stoppedAt?: string | null;

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
     */
    targetingRules?: Experiment.TargetingRules | null;

    /**
     * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
     * `personalization` is always-on targeting.
     */
    type?: 'ab' | 'multivariate' | 'personalization' | null;

    /**
     * ISO-8601 timestamp for the last persisted update, if any.
     */
    updatedAt?: string | null;

    /**
     * Declared winning variant — reporting metadata only. Records which variant won;
     * does NOT change what visitors are served. Set at stop time or later via
     * `POST /experiments/{id}/winner`.
     */
    winnerVariantId?: string | null;
  }

  export namespace Experiment {
    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    export interface AnalysisConfig {
      confidenceLevel: number;

      method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

      version: number;

      boundary?: string | null;

      cuped?: AnalysisConfig.Cuped | null;

      outcomeWindowDays?: number | null;

      planning?: AnalysisConfig.Planning | null;

      sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
    }

    export namespace AnalysisConfig {
      export interface Cuped {
        covariate: string;

        enabled: boolean;

        prePeriodDays: number;
      }

      export interface Planning {
        mode: 'MANUAL_TARGET' | 'POWER';

        targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

        baseline?: number | null;

        minimumDetectableEffect?: number | null;

        power?: number | null;
      }

      export namespace Planning {
        export interface TargetVisitorsByVariant {
          /**
           * Variant identifier covered by this fixed-horizon target.
           */
          variantId: string;

          /**
           * Unique exposed visitors required for this variant.
           */
          visitors: number;
        }
      }
    }

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    export interface AnalysisMetricSnapshot {
      eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

      eventName: string;

      goalId: string;

      metricType: 'CONVERSION' | 'VALUE';

      winsorize: boolean;

      winsorizePercentile: number;
    }

    export namespace AnalysisMetricSnapshot {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    export interface Metrics {
      /**
       * Primary success metric used in the results report.
       */
      primary?: Metrics.Primary | null;

      /**
       * Optional secondary metrics tracked alongside the primary goal.
       */
      secondary?: Array<Metrics.Secondary> | null;
    }

    export namespace Metrics {
      /**
       * Primary success metric used in the results report.
       */
      export interface Primary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Primary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Primary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }

      export interface Secondary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Secondary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Secondary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }
    }

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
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

export interface ExperimentEndRolloutResponse {
  experiment: ExperimentEndRolloutResponse.Experiment;

  /**
   * Whether the status change was also published to the current live version
   * immediately.
   */
  publishStatus: 'pending_publish' | 'published';

  /**
   * Number of unpublished version changes detected at the time of the lifecycle
   * action. Null when publishing was not requested or changes could not be
   * inspected. Values greater than 1 mean other unpublished work exists besides this
   * experiment state change; that work stays in draft.
   */
  concurrentVersionChanges?: number | null;
}

export namespace ExperimentEndRolloutResponse {
  export interface Experiment {
    /**
     * Unique identifier for the experiment.
     */
    id: string;

    /**
     * ISO-8601 timestamp when the experiment was created.
     */
    createdAt: string;

    /**
     * Stable code-facing key for the experiment. Use this with the headless SDK
     * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
     * application code.
     */
    key: string;

    /**
     * Short, human-readable experiment name.
     */
    name: string;

    /**
     * Lifecycle state. `draft` is editable, `running` is active, `paused` is
     * temporarily inactive, and `completed` is permanently stopped.
     */
    status: 'completed' | 'draft' | 'paused' | 'running';

    /**
     * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
     * enrollment without deleting the experiment.
     */
    trafficAllocation: number;

    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    analysisConfig?: Experiment.AnalysisConfig | null;

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    analysisMetricSnapshot?: Experiment.AnalysisMetricSnapshot | null;

    /**
     * ISO-8601 timestamp when the analysis plan was locked at experiment start.
     */
    analysisStartedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was archived. Archived experiments are
     * left out of the list unless `archived=true`, and cannot start, resume, or roll
     * out until unarchived.
     */
    archivedAt?: string | null;

    /**
     * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
     * experiment hypothesis field.
     */
    description?: string | null;

    /**
     * Organization folder this experiment is filed in, or `null` when unassigned.
     * Filter the list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * For redirect variants, whether the original page query string should be
     * forwarded onto the redirect URL.
     */
    includeQueryString?: boolean | null;

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    metrics?: Experiment.Metrics | null;

    /**
     * Variant currently rolled out to 100% of targeted traffic on a completed
     * experiment. When set (and not the control), the runtime keeps serving it to
     * every matching visitor — a winning redirect becomes an ongoing redirect.
     * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
     * cleared via `POST /experiments/{id}/end-rollout`.
     */
    rolloutVariantId?: string | null;

    /**
     * ISO-8601 timestamp when the experiment most recently entered a running state.
     */
    startedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
     */
    stoppedAt?: string | null;

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
     */
    targetingRules?: Experiment.TargetingRules | null;

    /**
     * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
     * `personalization` is always-on targeting.
     */
    type?: 'ab' | 'multivariate' | 'personalization' | null;

    /**
     * ISO-8601 timestamp for the last persisted update, if any.
     */
    updatedAt?: string | null;

    /**
     * Declared winning variant — reporting metadata only. Records which variant won;
     * does NOT change what visitors are served. Set at stop time or later via
     * `POST /experiments/{id}/winner`.
     */
    winnerVariantId?: string | null;
  }

  export namespace Experiment {
    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    export interface AnalysisConfig {
      confidenceLevel: number;

      method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

      version: number;

      boundary?: string | null;

      cuped?: AnalysisConfig.Cuped | null;

      outcomeWindowDays?: number | null;

      planning?: AnalysisConfig.Planning | null;

      sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
    }

    export namespace AnalysisConfig {
      export interface Cuped {
        covariate: string;

        enabled: boolean;

        prePeriodDays: number;
      }

      export interface Planning {
        mode: 'MANUAL_TARGET' | 'POWER';

        targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

        baseline?: number | null;

        minimumDetectableEffect?: number | null;

        power?: number | null;
      }

      export namespace Planning {
        export interface TargetVisitorsByVariant {
          /**
           * Variant identifier covered by this fixed-horizon target.
           */
          variantId: string;

          /**
           * Unique exposed visitors required for this variant.
           */
          visitors: number;
        }
      }
    }

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    export interface AnalysisMetricSnapshot {
      eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

      eventName: string;

      goalId: string;

      metricType: 'CONVERSION' | 'VALUE';

      winsorize: boolean;

      winsorizePercentile: number;
    }

    export namespace AnalysisMetricSnapshot {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    export interface Metrics {
      /**
       * Primary success metric used in the results report.
       */
      primary?: Metrics.Primary | null;

      /**
       * Optional secondary metrics tracked alongside the primary goal.
       */
      secondary?: Array<Metrics.Secondary> | null;
    }

    export namespace Metrics {
      /**
       * Primary success metric used in the results report.
       */
      export interface Primary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Primary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Primary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }

      export interface Secondary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Secondary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Secondary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }
    }

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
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

export interface ExperimentWinnerResponse {
  /**
   * Unique identifier for the experiment.
   */
  id: string;

  /**
   * ISO-8601 timestamp when the experiment was created.
   */
  createdAt: string;

  /**
   * Stable code-facing key for the experiment. Use this with the headless SDK
   * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
   * application code.
   */
  key: string;

  /**
   * Short, human-readable experiment name.
   */
  name: string;

  /**
   * Lifecycle state. `draft` is editable, `running` is active, `paused` is
   * temporarily inactive, and `completed` is permanently stopped.
   */
  status: 'completed' | 'draft' | 'paused' | 'running';

  /**
   * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
   * enrollment without deleting the experiment.
   */
  trafficAllocation: number;

  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  analysisConfig?: ExperimentWinnerResponse.AnalysisConfig | null;

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  analysisMetricSnapshot?: ExperimentWinnerResponse.AnalysisMetricSnapshot | null;

  /**
   * ISO-8601 timestamp when the analysis plan was locked at experiment start.
   */
  analysisStartedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was archived. Archived experiments are
   * left out of the list unless `archived=true`, and cannot start, resume, or roll
   * out until unarchived.
   */
  archivedAt?: string | null;

  /**
   * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
   * experiment hypothesis field.
   */
  description?: string | null;

  /**
   * Organization folder this experiment is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * For redirect variants, whether the original page query string should be
   * forwarded onto the redirect URL.
   */
  includeQueryString?: boolean | null;

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  metrics?: ExperimentWinnerResponse.Metrics | null;

  /**
   * Variant currently rolled out to 100% of targeted traffic on a completed
   * experiment. When set (and not the control), the runtime keeps serving it to
   * every matching visitor — a winning redirect becomes an ongoing redirect.
   * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
   * cleared via `POST /experiments/{id}/end-rollout`.
   */
  rolloutVariantId?: string | null;

  /**
   * ISO-8601 timestamp when the experiment most recently entered a running state.
   */
  startedAt?: string | null;

  /**
   * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
   */
  stoppedAt?: string | null;

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
   */
  targetingRules?: ExperimentWinnerResponse.TargetingRules | null;

  /**
   * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
   * `personalization` is always-on targeting.
   */
  type?: 'ab' | 'multivariate' | 'personalization' | null;

  /**
   * ISO-8601 timestamp for the last persisted update, if any.
   */
  updatedAt?: string | null;

  /**
   * Declared winning variant — reporting metadata only. Records which variant won;
   * does NOT change what visitors are served. Set at stop time or later via
   * `POST /experiments/{id}/winner`.
   */
  winnerVariantId?: string | null;
}

export namespace ExperimentWinnerResponse {
  /**
   * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
   * analysis in GraphQL.
   */
  export interface AnalysisConfig {
    confidenceLevel: number;

    method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

    version: number;

    boundary?: string | null;

    cuped?: AnalysisConfig.Cuped | null;

    outcomeWindowDays?: number | null;

    planning?: AnalysisConfig.Planning | null;

    sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
  }

  export namespace AnalysisConfig {
    export interface Cuped {
      covariate: string;

      enabled: boolean;

      prePeriodDays: number;
    }

    export interface Planning {
      mode: 'MANUAL_TARGET' | 'POWER';

      targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

      baseline?: number | null;

      minimumDetectableEffect?: number | null;

      power?: number | null;
    }

    export namespace Planning {
      export interface TargetVisitorsByVariant {
        /**
         * Variant identifier covered by this fixed-horizon target.
         */
        variantId: string;

        /**
         * Unique exposed visitors required for this variant.
         */
        visitors: number;
      }
    }
  }

  /**
   * Primary metric definition frozen with the analysis plan at start time.
   */
  export interface AnalysisMetricSnapshot {
    eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

    eventName: string;

    goalId: string;

    metricType: 'CONVERSION' | 'VALUE';

    winsorize: boolean;

    winsorizePercentile: number;
  }

  export namespace AnalysisMetricSnapshot {
    export interface EventMatcher {
      /**
       * Event name required by this OR branch.
       */
      eventName: string;

      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      filter?: EventMatcher.Filter | null;
    }

    export namespace EventMatcher {
      /**
       * Versioned analytics filter using catalog property IDs and operators.
       */
      export interface Filter {
        filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

        version: 1;
      }

      export namespace Filter {
        export interface UnionMember0 {
          children: Array<UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2>;

          kind: 'and' | 'or';
        }

        export namespace UnionMember0 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember1 {
          child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

          kind: 'not';
        }

        export namespace UnionMember1 {
          export interface UnionMember0 {
            children: Array<unknown>;

            kind: 'and' | 'or';
          }

          export interface UnionMember1 {
            child: unknown;

            kind: 'not';
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }

        export interface UnionMember2 {
          kind: 'predicate';

          operator:
            | 'eq'
            | 'neq'
            | 'gt'
            | 'gte'
            | 'lt'
            | 'lte'
            | 'contains'
            | 'not_contains'
            | 'contains_ci'
            | 'not_contains_ci'
            | 'starts_with'
            | 'ends_with'
            | 'in'
            | 'not_in'
            | 'exists'
            | 'missing'
            | 'is_null';

          property: string;

          path?: Array<string>;

          type?: 'string' | 'number' | 'boolean';

          value?: string | number | boolean | Array<string | number | boolean>;
        }
      }
    }
  }

  /**
   * Configured success metrics. The read shape mirrors the write shape — `metrics`
   * from a GET response can be PATCHed back without modification.
   */
  export interface Metrics {
    /**
     * Primary success metric used in the results report.
     */
    primary?: Metrics.Primary | null;

    /**
     * Optional secondary metrics tracked alongside the primary goal.
     */
    secondary?: Array<Metrics.Secondary> | null;
  }

  export namespace Metrics {
    /**
     * Primary success metric used in the results report.
     */
    export interface Primary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Primary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Primary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    export interface Secondary {
      /**
       * Stable identifier for selecting this saved goal in experiment results queries.
       */
      goalId: string;

      /**
       * Complete OR-list of event matchers. Each matcher is an event name plus an
       * optional analytics filter. When set, also send `eventName`, matching one of the
       * matcher event names.
       */
      eventMatchers?: Array<Secondary.EventMatcher> | null;

      /**
       * Name of the event used to measure success for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric is derived from an existing funnel
       * definition.
       */
      funnelId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Secondary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }
  }

  /**
   * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
   * and runtime visitor-context or accumulated-property rules. Same shape as the
   * create/patch input.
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

export interface ExperimentPauseResponse {
  experiment: ExperimentPauseResponse.Experiment;

  /**
   * Whether the status change was also published to the current live version
   * immediately.
   */
  publishStatus: 'pending_publish' | 'published';

  /**
   * Number of unpublished version changes detected at the time of the lifecycle
   * action. Null when publishing was not requested or changes could not be
   * inspected. Values greater than 1 mean other unpublished work exists besides this
   * experiment state change; that work stays in draft.
   */
  concurrentVersionChanges?: number | null;
}

export namespace ExperimentPauseResponse {
  export interface Experiment {
    /**
     * Unique identifier for the experiment.
     */
    id: string;

    /**
     * ISO-8601 timestamp when the experiment was created.
     */
    createdAt: string;

    /**
     * Stable code-facing key for the experiment. Use this with the headless SDK
     * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
     * application code.
     */
    key: string;

    /**
     * Short, human-readable experiment name.
     */
    name: string;

    /**
     * Lifecycle state. `draft` is editable, `running` is active, `paused` is
     * temporarily inactive, and `completed` is permanently stopped.
     */
    status: 'completed' | 'draft' | 'paused' | 'running';

    /**
     * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
     * enrollment without deleting the experiment.
     */
    trafficAllocation: number;

    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    analysisConfig?: Experiment.AnalysisConfig | null;

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    analysisMetricSnapshot?: Experiment.AnalysisMetricSnapshot | null;

    /**
     * ISO-8601 timestamp when the analysis plan was locked at experiment start.
     */
    analysisStartedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was archived. Archived experiments are
     * left out of the list unless `archived=true`, and cannot start, resume, or roll
     * out until unarchived.
     */
    archivedAt?: string | null;

    /**
     * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
     * experiment hypothesis field.
     */
    description?: string | null;

    /**
     * Organization folder this experiment is filed in, or `null` when unassigned.
     * Filter the list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * For redirect variants, whether the original page query string should be
     * forwarded onto the redirect URL.
     */
    includeQueryString?: boolean | null;

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    metrics?: Experiment.Metrics | null;

    /**
     * Variant currently rolled out to 100% of targeted traffic on a completed
     * experiment. When set (and not the control), the runtime keeps serving it to
     * every matching visitor — a winning redirect becomes an ongoing redirect.
     * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
     * cleared via `POST /experiments/{id}/end-rollout`.
     */
    rolloutVariantId?: string | null;

    /**
     * ISO-8601 timestamp when the experiment most recently entered a running state.
     */
    startedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
     */
    stoppedAt?: string | null;

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
     */
    targetingRules?: Experiment.TargetingRules | null;

    /**
     * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
     * `personalization` is always-on targeting.
     */
    type?: 'ab' | 'multivariate' | 'personalization' | null;

    /**
     * ISO-8601 timestamp for the last persisted update, if any.
     */
    updatedAt?: string | null;

    /**
     * Declared winning variant — reporting metadata only. Records which variant won;
     * does NOT change what visitors are served. Set at stop time or later via
     * `POST /experiments/{id}/winner`.
     */
    winnerVariantId?: string | null;
  }

  export namespace Experiment {
    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    export interface AnalysisConfig {
      confidenceLevel: number;

      method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

      version: number;

      boundary?: string | null;

      cuped?: AnalysisConfig.Cuped | null;

      outcomeWindowDays?: number | null;

      planning?: AnalysisConfig.Planning | null;

      sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
    }

    export namespace AnalysisConfig {
      export interface Cuped {
        covariate: string;

        enabled: boolean;

        prePeriodDays: number;
      }

      export interface Planning {
        mode: 'MANUAL_TARGET' | 'POWER';

        targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

        baseline?: number | null;

        minimumDetectableEffect?: number | null;

        power?: number | null;
      }

      export namespace Planning {
        export interface TargetVisitorsByVariant {
          /**
           * Variant identifier covered by this fixed-horizon target.
           */
          variantId: string;

          /**
           * Unique exposed visitors required for this variant.
           */
          visitors: number;
        }
      }
    }

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    export interface AnalysisMetricSnapshot {
      eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

      eventName: string;

      goalId: string;

      metricType: 'CONVERSION' | 'VALUE';

      winsorize: boolean;

      winsorizePercentile: number;
    }

    export namespace AnalysisMetricSnapshot {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    export interface Metrics {
      /**
       * Primary success metric used in the results report.
       */
      primary?: Metrics.Primary | null;

      /**
       * Optional secondary metrics tracked alongside the primary goal.
       */
      secondary?: Array<Metrics.Secondary> | null;
    }

    export namespace Metrics {
      /**
       * Primary success metric used in the results report.
       */
      export interface Primary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Primary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Primary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }

      export interface Secondary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Secondary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Secondary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }
    }

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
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

export interface ExperimentResumeResponse {
  experiment: ExperimentResumeResponse.Experiment;

  /**
   * Whether the status change was also published to the current live version
   * immediately.
   */
  publishStatus: 'pending_publish' | 'published';

  /**
   * Number of unpublished version changes detected at the time of the lifecycle
   * action. Null when publishing was not requested or changes could not be
   * inspected. Values greater than 1 mean other unpublished work exists besides this
   * experiment state change; that work stays in draft.
   */
  concurrentVersionChanges?: number | null;
}

export namespace ExperimentResumeResponse {
  export interface Experiment {
    /**
     * Unique identifier for the experiment.
     */
    id: string;

    /**
     * ISO-8601 timestamp when the experiment was created.
     */
    createdAt: string;

    /**
     * Stable code-facing key for the experiment. Use this with the headless SDK
     * `getExperimentByKey()` API instead of hard-coding opaque experiment IDs into
     * application code.
     */
    key: string;

    /**
     * Short, human-readable experiment name.
     */
    name: string;

    /**
     * Lifecycle state. `draft` is editable, `running` is active, `paused` is
     * temporarily inactive, and `completed` is permanently stopped.
     */
    status: 'completed' | 'draft' | 'paused' | 'running';

    /**
     * Percent of eligible traffic assigned into the experiment. Use 0 to fully disable
     * enrollment without deleting the experiment.
     */
    trafficAllocation: number;

    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    analysisConfig?: Experiment.AnalysisConfig | null;

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    analysisMetricSnapshot?: Experiment.AnalysisMetricSnapshot | null;

    /**
     * ISO-8601 timestamp when the analysis plan was locked at experiment start.
     */
    analysisStartedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was archived. Archived experiments are
     * left out of the list unless `archived=true`, and cannot start, resume, or roll
     * out until unarchived.
     */
    archivedAt?: string | null;

    /**
     * Optional human-readable hypothesis or summary. In GraphQL this is backed by the
     * experiment hypothesis field.
     */
    description?: string | null;

    /**
     * Organization folder this experiment is filed in, or `null` when unassigned.
     * Filter the list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * For redirect variants, whether the original page query string should be
     * forwarded onto the redirect URL.
     */
    includeQueryString?: boolean | null;

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    metrics?: Experiment.Metrics | null;

    /**
     * Variant currently rolled out to 100% of targeted traffic on a completed
     * experiment. When set (and not the control), the runtime keeps serving it to
     * every matching visitor — a winning redirect becomes an ongoing redirect.
     * Independent of `winnerVariantId`. Set via `POST /experiments/{id}/rollout`;
     * cleared via `POST /experiments/{id}/end-rollout`.
     */
    rolloutVariantId?: string | null;

    /**
     * ISO-8601 timestamp when the experiment most recently entered a running state.
     */
    startedAt?: string | null;

    /**
     * ISO-8601 timestamp when the experiment was completed, if it has been stopped.
     */
    stoppedAt?: string | null;

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
     */
    targetingRules?: Experiment.TargetingRules | null;

    /**
     * Experiment mode. `ab` and `multivariate` use traffic allocation and results;
     * `personalization` is always-on targeting.
     */
    type?: 'ab' | 'multivariate' | 'personalization' | null;

    /**
     * ISO-8601 timestamp for the last persisted update, if any.
     */
    updatedAt?: string | null;

    /**
     * Declared winning variant — reporting metadata only. Records which variant won;
     * does NOT change what visitors are served. Set at stop time or later via
     * `POST /experiments/{id}/winner`.
     */
    winnerVariantId?: string | null;
  }

  export namespace Experiment {
    /**
     * Normalized statistical analysis plan. Missing legacy rows resolve to Bayesian
     * analysis in GraphQL.
     */
    export interface AnalysisConfig {
      confidenceLevel: number;

      method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

      version: number;

      boundary?: string | null;

      cuped?: AnalysisConfig.Cuped | null;

      outcomeWindowDays?: number | null;

      planning?: AnalysisConfig.Planning | null;

      sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
    }

    export namespace AnalysisConfig {
      export interface Cuped {
        covariate: string;

        enabled: boolean;

        prePeriodDays: number;
      }

      export interface Planning {
        mode: 'MANUAL_TARGET' | 'POWER';

        targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

        baseline?: number | null;

        minimumDetectableEffect?: number | null;

        power?: number | null;
      }

      export namespace Planning {
        export interface TargetVisitorsByVariant {
          /**
           * Variant identifier covered by this fixed-horizon target.
           */
          variantId: string;

          /**
           * Unique exposed visitors required for this variant.
           */
          visitors: number;
        }
      }
    }

    /**
     * Primary metric definition frozen with the analysis plan at start time.
     */
    export interface AnalysisMetricSnapshot {
      eventMatchers: Array<AnalysisMetricSnapshot.EventMatcher>;

      eventName: string;

      goalId: string;

      metricType: 'CONVERSION' | 'VALUE';

      winsorize: boolean;

      winsorizePercentile: number;
    }

    export namespace AnalysisMetricSnapshot {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    /**
     * Configured success metrics. The read shape mirrors the write shape — `metrics`
     * from a GET response can be PATCHed back without modification.
     */
    export interface Metrics {
      /**
       * Primary success metric used in the results report.
       */
      primary?: Metrics.Primary | null;

      /**
       * Optional secondary metrics tracked alongside the primary goal.
       */
      secondary?: Array<Metrics.Secondary> | null;
    }

    export namespace Metrics {
      /**
       * Primary success metric used in the results report.
       */
      export interface Primary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Primary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Primary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }

      export interface Secondary {
        /**
         * Stable identifier for selecting this saved goal in experiment results queries.
         */
        goalId: string;

        /**
         * Complete OR-list of event matchers. Each matcher is an event name plus an
         * optional analytics filter. When set, also send `eventName`, matching one of the
         * matcher event names.
         */
        eventMatchers?: Array<Secondary.EventMatcher> | null;

        /**
         * Name of the event used to measure success for this metric.
         */
        eventName?: string | null;

        /**
         * Optional funnel identifier when the metric is derived from an existing funnel
         * definition.
         */
        funnelId?: string | null;

        valueMode?: boolean | null;

        winsorize?: boolean | null;

        winsorizePercentile?: number | null;
      }

      export namespace Secondary {
        export interface EventMatcher {
          /**
           * Event name required by this OR branch.
           */
          eventName: string;

          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          filter?: EventMatcher.Filter | null;
        }

        export namespace EventMatcher {
          /**
           * Versioned analytics filter using catalog property IDs and operators.
           */
          export interface Filter {
            filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

            version: 1;
          }

          export namespace Filter {
            export interface UnionMember0 {
              children: Array<
                UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
              >;

              kind: 'and' | 'or';
            }

            export namespace UnionMember0 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember1 {
              child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

              kind: 'not';
            }

            export namespace UnionMember1 {
              export interface UnionMember0 {
                children: Array<unknown>;

                kind: 'and' | 'or';
              }

              export interface UnionMember1 {
                child: unknown;

                kind: 'not';
              }

              export interface UnionMember2 {
                kind: 'predicate';

                operator:
                  | 'eq'
                  | 'neq'
                  | 'gt'
                  | 'gte'
                  | 'lt'
                  | 'lte'
                  | 'contains'
                  | 'not_contains'
                  | 'contains_ci'
                  | 'not_contains_ci'
                  | 'starts_with'
                  | 'ends_with'
                  | 'in'
                  | 'not_in'
                  | 'exists'
                  | 'missing'
                  | 'is_null';

                property: string;

                path?: Array<string>;

                type?: 'string' | 'number' | 'boolean';

                value?: string | number | boolean | Array<string | number | boolean>;
              }
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }
        }
      }
    }

    /**
     * Eligibility rules: URL-pattern globs, query-param conditions, visitor status,
     * and runtime visitor-context or accumulated-property rules. Same shape as the
     * create/patch input.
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

export interface ExperimentResultsResponse {
  /**
   * Aggregate performance metrics for each variant in the experiment over the
   * experiment runtime window.
   */
  variants: Array<ExperimentResultsResponse.Variant>;
}

export namespace ExperimentResultsResponse {
  export interface Variant {
    /**
     * Variant ID this result row belongs to.
     */
    id: string;

    /**
     * Conversions divided by impressions for this variant.
     */
    conversionRate: number;

    /**
     * Number of post-exposure conversions attributed to the variant.
     */
    conversions: number;

    /**
     * Number of distinct experiment-impression events counted for the variant.
     */
    impressions: number;

    /**
     * Whether this variant is the experiment control. Exactly one variant per
     * experiment is the control.
     */
    isControl: boolean;

    /**
     * Human-readable variant name as configured on the experiment (e.g. `Control`,
     * `Treatment`). Lets callers label results without a separate lookup against
     * `/experiment-variants`.
     */
    name: string;

    /**
     * Bayesian probability that this variant is the best-performing option among all
     * variants in the experiment.
     */
    probabilityToBeBest: number;
  }
}

export interface ExperimentAnalysisResponse {
  analysisCutoffAt: string;

  analysisState:
    | 'ANALYSIS_UNAVAILABLE'
    | 'COLLECTING_DATA'
    | 'FINALIZING_OUTCOMES'
    | 'INCONCLUSIVE_STOPPED_EARLY'
    | 'READY';

  dataQuality: ExperimentAnalysisResponse.DataQuality;

  exploratory: boolean;

  exposureCutoffAt: string;

  method: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL';

  metricType: 'conversion' | 'value';

  variants: Array<ExperimentAnalysisResponse.Variant>;

  bayesian?: ExperimentAnalysisResponse.Bayesian | null;

  evidenceState?: 'EVIDENCE_OF_HARM' | 'EVIDENCE_OF_IMPROVEMENT' | 'NO_CONCLUSION' | null;

  frequentist?: ExperimentAnalysisResponse.Frequentist | null;

  sequential?: ExperimentAnalysisResponse.Sequential | null;
}

export namespace ExperimentAnalysisResponse {
  export interface DataQuality {
    crossoverVisitors: number;

    missingVisitorIdImpressions: number;

    sampleRatioMismatch: 'FAIL' | 'NOT_EVALUATED' | 'PASS';

    sampleRatioMismatchPValue?: number | null;
  }

  export interface Variant {
    id: string;

    conversionRate: number;

    conversions: number;

    impressions: number;

    isControl: boolean;

    name: string;

    observedVisitors: number;

    visitors: number;

    meanValue?: number | null;
  }

  export interface Bayesian {
    variants: Array<Bayesian.Variant>;
  }

  export namespace Bayesian {
    export interface Variant {
      id: string;

      credibleInterval: Variant.CredibleInterval;

      expectedLoss: number;

      probabilityToBeBest: number;
    }

    export namespace Variant {
      export interface CredibleInterval {
        lower: number;

        upper?: number | null;
      }
    }
  }

  export interface Frequentist {
    comparisonAlpha: number;

    comparisons: Array<Frequentist.Comparison>;

    familywiseAlpha: number;

    cuped?: Frequentist.Cuped | null;
  }

  export namespace Frequentist {
    export interface Comparison {
      adjustedPValue: number;

      confidenceInterval: Comparison.ConfidenceInterval;

      controlId: string;

      degreesOfFreedom: number;

      effect: number;

      evidence: 'EVIDENCE_OF_HARM' | 'EVIDENCE_OF_IMPROVEMENT' | 'NO_CONCLUSION';

      pValue: number;

      standardError: number;

      treatmentId: string;

      relativeLift?: number | null;
    }

    export namespace Comparison {
      export interface ConfidenceInterval {
        lower: number;

        upper?: number | null;
      }
    }

    export interface Cuped {
      adjustedVariance: number;

      coverage: number;

      rawVariance: number;

      status: 'APPLIED' | 'FALLBACK_MISSING_COVARIATE' | 'FALLBACK_ZERO_VARIANCE';

      correlation?: number | null;

      theta?: number | null;

      varianceReduction?: number | null;
    }
  }

  export interface Sequential {
    comparisonAlpha: number;

    comparisons: Array<Sequential.Comparison>;

    estimatorVersion: string;

    familywiseAlpha: number;
  }

  export namespace Sequential {
    export interface Comparison {
      controlId: string;

      controlVisitors: number;

      effect: number;

      evidence: 'EVIDENCE_OF_HARM' | 'EVIDENCE_OF_IMPROVEMENT' | 'NO_CONCLUSION';

      lowerBound: number;

      treatmentId: string;

      treatmentVisitors: number;

      upperBound?: number | null;
    }
  }
}

export interface ExperimentHealthResponse {
  experimentId: string;

  /**
   * Whether the experiment reaches visitors as configured.
   */
  status:
    | 'HEALTHY'
    | 'NOT_MEASURED'
    | 'NOT_RUNNING'
    | 'NO_RECENT_VISITORS'
    | 'UNEVEN_SPLIT'
    | 'WAITING_FOR_VISITORS';

  /**
   * Distinct visitors exposed since the test started. 0 when it is not running.
   */
  visitors: number;

  /**
   * ISO-8601 timestamp of the last visitor exposed to a variant since the test
   * started. Null when none has been, or when the experiment is not running.
   */
  lastExposureAt?: string | null;
}

export interface ExperimentResultsTimeSeriesResponse {
  /**
   * Per-day metrics for each variant. Days with no impression rows are omitted from
   * the response.
   */
  days: Array<ExperimentResultsTimeSeriesResponse.Day>;
}

export namespace ExperimentResultsTimeSeriesResponse {
  export interface Day {
    /**
     * UTC calendar day in `YYYY-MM-DD` format.
     */
    date: string;

    variants: Array<Day.Variant>;
  }

  export namespace Day {
    export interface Variant {
      id: string;

      conversionRate: number;

      conversions: number;

      impressions: number;
    }
  }
}

export interface ExperimentSessionReplaysResponse {
  /**
   * Sessions in which a `$experiment_impression` event for this experiment was
   * recorded, ordered newest first by session start time.
   */
  entities: Array<ExperimentSessionReplaysResponse.Entity>;

  pagination: ExperimentSessionReplaysResponse.Pagination;
}

export namespace ExperimentSessionReplaysResponse {
  export interface Entity {
    /**
     * Time between the first and last events recorded for this session, in whole
     * seconds.
     */
    durationSeconds: number;

    /**
     * Number of distinct page paths visited during this session.
     */
    pageCount: number;

    /**
     * Deep link to the in-app replay viewer for this session. Requires an
     * authenticated session in the Ours Privacy app for an account that owns this
     * experiment — not embeddable in customer-facing emails.
     */
    replayUrl: string;

    /**
     * Session identifier (`dp_sid`). Combine with `visitorId` and the `YYYY-MM-DD`
     * date of `startTime` to deep-link to a replay outside of the response
     * `replayUrl`.
     */
    sessionId: string;

    /**
     * ISO-8601 timestamp of the first event recorded in this session. Sessions are
     * ordered newest first by this field.
     */
    startTime: string;

    /**
     * Human-readable name of the variant the visitor was assigned for the recorded
     * impression. May be empty if the variant has been deleted since the impression
     * fired.
     */
    variantName: string;

    /**
     * Visitor identifier whose session is recorded here.
     */
    visitorId: string;
  }

  export interface Pagination {
    hasMore: boolean;

    nextCursor?: string | null;
  }
}

export interface ExperimentListParams extends CursorParams {
  /**
   * Omit or send `false` to list unarchived experiments; send `true` to list only
   * archived ones.
   */
  archived?: boolean;

  /**
   * Optional folder filter: a folder ID lists only the experiments in that folder,
   * and `__unassigned` lists the experiments in no folder. Empty values apply no
   * filter.
   */
  folder?: '__unassigned' | '' | (string & {});

  /**
   * Optional case-insensitive text search matched against experiment ID, name, and
   * description.
   */
  search?: string;

  /**
   * Order of the whole list. Names ignore case and accents and read digits as
   * numbers. Sorting by start puts experiments that never started last. Empty or
   * omitted sorts by most recently updated. Keep it the same while paging.
   */
  sort?:
    | 'CREATED_ASC'
    | 'CREATED_DESC'
    | 'NAME_ASC'
    | 'NAME_DESC'
    | 'STARTED_ASC'
    | 'STARTED_DESC'
    | 'UPDATED_ASC'
    | 'UPDATED_DESC'
    | '';

  /**
   * Optional lifecycle-state filter. Empty values apply no filter.
   */
  status?: 'completed' | 'draft' | 'paused' | 'running' | '';

  /**
   * Optional experiment-type filter. Empty values apply no filter.
   */
  type?: 'ab' | 'multivariate' | 'personalization' | '';
}

export interface ExperimentCreateParams {
  /**
   * ID of the experiment settings record that owns this experiment. Call
   * `GET /rest/v1/experiment-settings` first if you need to discover the correct ID
   * for the current account.
   */
  experimentSettingsId: string;

  /**
   * Short experiment name.
   */
  name: string;

  /**
   * Optional draft analysis method. Server-owned statistical constants are
   * normalized before storage.
   */
  analysisConfig?: ExperimentCreateParams.AnalysisConfig | null;

  /**
   * Optional human-readable label for the baseline control variant. Defaults to
   * Control.
   */
  controlName?: string | null;

  /**
   * Weight of the auto-created control variant, as a percentage (1–100). Defaults to
   * 100 (a new experiment is all control until treatments are added). The control
   * must keep at least 1% — a 0% control leaves visitors with no bucket to assign at
   * runtime. As treatments are added the control is reconciled to the remainder (100
   * − Σ treatment weights), so it normally does not need to be set explicitly.
   */
  controlWeight?: number | null;

  /**
   * Optional hypothesis or operator note.
   */
  description?: string | null;

  /**
   * Whether redirect variants in this experiment should preserve the original
   * request query string.
   */
  includeQueryString?: boolean | null;

  /**
   * Optional stable code-facing key. When omitted, the API slugifies the name
   * automatically.
   */
  key?: string | null;

  /**
   * Goal events. If you send `metrics.primary`, `metrics.primary.eventName` must be
   * a non-blank string. A primary event is required to start `ab` and `multivariate`
   * experiments, but not always-on `personalization`.
   */
  metrics?: ExperimentCreateParams.Metrics | null;

  /**
   * Eligibility rules — URL patterns, query-param conditions, visitor status, and
   * visitor-context or accumulated-property rules. Omit to inherit defaults.
   */
  targetingRules?: ExperimentCreateParams.TargetingRules | null;

  /**
   * Initial traffic allocation percentage from 0 to 100.
   */
  trafficAllocation?: number | null;

  /**
   * Experiment mode to create. `ab` and `multivariate` use traffic allocation and
   * results; `personalization` is always-on targeting. Omit to create a standard
   * `ab` experiment.
   */
  type?: 'ab' | 'multivariate' | 'personalization' | null;
}

export namespace ExperimentCreateParams {
  /**
   * Optional draft analysis method. Server-owned statistical constants are
   * normalized before storage.
   */
  export interface AnalysisConfig {
    cupedEnabled?: boolean | null;

    method?: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL' | null;

    outcomeWindowDays?: number | null;

    planning?: AnalysisConfig.Planning | null;

    sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
  }

  export namespace AnalysisConfig {
    export interface Planning {
      mode: 'MANUAL_TARGET' | 'POWER';

      targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

      baseline?: number | null;

      minimumDetectableEffect?: number | null;

      power?: number | null;
    }

    export namespace Planning {
      export interface TargetVisitorsByVariant {
        variantId: string;

        visitors: number;
      }
    }
  }

  /**
   * Goal events. If you send `metrics.primary`, `metrics.primary.eventName` must be
   * a non-blank string. A primary event is required to start `ab` and `multivariate`
   * experiments, but not always-on `personalization`.
   */
  export interface Metrics {
    /**
     * Primary success metric. Filtered goals require an explicit stable `eventName`
     * anchor plus the complete `eventMatchers` array.
     */
    primary?: Metrics.Primary | null;

    /**
     * Optional secondary metrics tracked alongside the primary goal.
     */
    secondary?: Array<Metrics.Secondary> | null;
  }

  export namespace Metrics {
    /**
     * Primary success metric. Filtered goals require an explicit stable `eventName`
     * anchor plus the complete `eventMatchers` array.
     */
    export interface Primary {
      /**
       * Complete OR-list of event matchers. Filtered goals require the explicit stable
       * `eventName` anchor and every matcher on replacement.
       */
      eventMatchers?: Array<Primary.EventMatcher> | null;

      /**
       * Event name to use as the goal for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric should be derived from an existing
       * funnel definition.
       */
      funnelId?: string | null;

      /**
       * Optional stable identifier for this goal. Use the returned identifier to select
       * this saved goal in results queries.
       */
      goalId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Primary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    export interface Secondary {
      /**
       * Complete OR-list of event matchers. Filtered goals require the explicit stable
       * `eventName` anchor and every matcher on replacement.
       */
      eventMatchers?: Array<Secondary.EventMatcher> | null;

      /**
       * Event name to use as the goal for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric should be derived from an existing
       * funnel definition.
       */
      funnelId?: string | null;

      /**
       * Optional stable identifier for this goal. Use the returned identifier to select
       * this saved goal in results queries.
       */
      goalId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Secondary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }
  }

  /**
   * Eligibility rules — URL patterns, query-param conditions, visitor status, and
   * visitor-context or accumulated-property rules. Omit to inherit defaults.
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

export interface ExperimentUpdateParams {
  /**
   * Updated draft analysis method. This field is locked once an experiment starts.
   */
  analysisConfig?: ExperimentUpdateParams.AnalysisConfig | null;

  /**
   * Updated experiment hypothesis or operator note.
   */
  description?: string | null;

  /**
   * Updated redirect query-string forwarding behavior for the experiment.
   */
  includeQueryString?: boolean | null;

  /**
   * Updated stable code-facing key. When blank, the API falls back to a slugified
   * key derived from the current experiment name. Renaming a non-draft legacy
   * experiment with no stored key preserves its current name-derived key.
   */
  key?: string | null;

  /**
   * Updated goal metrics. Send the full nested object — replaces the previous value,
   * not merged. Preserve every filtered matcher and filter returned by GET or the
   * request returns `FILTERED_EXPERIMENT_METRIC_REQUIRES_FULL_REPLACEMENT`.
   */
  metrics?: ExperimentUpdateParams.Metrics | null;

  /**
   * Updated experiment name.
   */
  name?: string | null;

  /**
   * Updated eligibility rules. Send the full nested object — replaces the previous
   * value, not merged.
   */
  targetingRules?: ExperimentUpdateParams.TargetingRules | null;

  /**
   * Updated traffic allocation percentage from 0 to 100.
   */
  trafficAllocation?: number | null;
}

export namespace ExperimentUpdateParams {
  /**
   * Updated draft analysis method. This field is locked once an experiment starts.
   */
  export interface AnalysisConfig {
    cupedEnabled?: boolean | null;

    method?: 'BAYESIAN' | 'FREQUENTIST' | 'SEQUENTIAL' | null;

    outcomeWindowDays?: number | null;

    planning?: AnalysisConfig.Planning | null;

    sidedness?: 'GREATER_THAN_CONTROL' | 'TWO_SIDED' | null;
  }

  export namespace AnalysisConfig {
    export interface Planning {
      mode: 'MANUAL_TARGET' | 'POWER';

      targetVisitorsByVariant: Array<Planning.TargetVisitorsByVariant>;

      baseline?: number | null;

      minimumDetectableEffect?: number | null;

      power?: number | null;
    }

    export namespace Planning {
      export interface TargetVisitorsByVariant {
        variantId: string;

        visitors: number;
      }
    }
  }

  /**
   * Updated goal metrics. Send the full nested object — replaces the previous value,
   * not merged. Preserve every filtered matcher and filter returned by GET or the
   * request returns `FILTERED_EXPERIMENT_METRIC_REQUIRES_FULL_REPLACEMENT`.
   */
  export interface Metrics {
    /**
     * Primary success metric. Filtered goals require an explicit stable `eventName`
     * anchor plus the complete `eventMatchers` array.
     */
    primary?: Metrics.Primary | null;

    /**
     * Optional secondary metrics tracked alongside the primary goal.
     */
    secondary?: Array<Metrics.Secondary> | null;
  }

  export namespace Metrics {
    /**
     * Primary success metric. Filtered goals require an explicit stable `eventName`
     * anchor plus the complete `eventMatchers` array.
     */
    export interface Primary {
      /**
       * Complete OR-list of event matchers. Filtered goals require the explicit stable
       * `eventName` anchor and every matcher on replacement.
       */
      eventMatchers?: Array<Primary.EventMatcher> | null;

      /**
       * Event name to use as the goal for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric should be derived from an existing
       * funnel definition.
       */
      funnelId?: string | null;

      /**
       * Optional stable identifier for this goal. Use the returned identifier to select
       * this saved goal in results queries.
       */
      goalId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Primary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }

    export interface Secondary {
      /**
       * Complete OR-list of event matchers. Filtered goals require the explicit stable
       * `eventName` anchor and every matcher on replacement.
       */
      eventMatchers?: Array<Secondary.EventMatcher> | null;

      /**
       * Event name to use as the goal for this metric.
       */
      eventName?: string | null;

      /**
       * Optional funnel identifier when the metric should be derived from an existing
       * funnel definition.
       */
      funnelId?: string | null;

      /**
       * Optional stable identifier for this goal. Use the returned identifier to select
       * this saved goal in results queries.
       */
      goalId?: string | null;

      valueMode?: boolean | null;

      winsorize?: boolean | null;

      winsorizePercentile?: number | null;
    }

    export namespace Secondary {
      export interface EventMatcher {
        /**
         * Event name required by this OR branch.
         */
        eventName: string;

        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        filter?: EventMatcher.Filter | null;
      }

      export namespace EventMatcher {
        /**
         * Versioned analytics filter using catalog property IDs and operators.
         */
        export interface Filter {
          filter: Filter.UnionMember0 | Filter.UnionMember1 | Filter.UnionMember2;

          version: 1;
        }

        export namespace Filter {
          export interface UnionMember0 {
            children: Array<
              UnionMember0.UnionMember0 | UnionMember0.UnionMember1 | UnionMember0.UnionMember2
            >;

            kind: 'and' | 'or';
          }

          export namespace UnionMember0 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember1 {
            child: UnionMember1.UnionMember0 | UnionMember1.UnionMember1 | UnionMember1.UnionMember2;

            kind: 'not';
          }

          export namespace UnionMember1 {
            export interface UnionMember0 {
              children: Array<unknown>;

              kind: 'and' | 'or';
            }

            export interface UnionMember1 {
              child: unknown;

              kind: 'not';
            }

            export interface UnionMember2 {
              kind: 'predicate';

              operator:
                | 'eq'
                | 'neq'
                | 'gt'
                | 'gte'
                | 'lt'
                | 'lte'
                | 'contains'
                | 'not_contains'
                | 'contains_ci'
                | 'not_contains_ci'
                | 'starts_with'
                | 'ends_with'
                | 'in'
                | 'not_in'
                | 'exists'
                | 'missing'
                | 'is_null';

              property: string;

              path?: Array<string>;

              type?: 'string' | 'number' | 'boolean';

              value?: string | number | boolean | Array<string | number | boolean>;
            }
          }

          export interface UnionMember2 {
            kind: 'predicate';

            operator:
              | 'eq'
              | 'neq'
              | 'gt'
              | 'gte'
              | 'lt'
              | 'lte'
              | 'contains'
              | 'not_contains'
              | 'contains_ci'
              | 'not_contains_ci'
              | 'starts_with'
              | 'ends_with'
              | 'in'
              | 'not_in'
              | 'exists'
              | 'missing'
              | 'is_null';

            property: string;

            path?: Array<string>;

            type?: 'string' | 'number' | 'boolean';

            value?: string | number | boolean | Array<string | number | boolean>;
          }
        }
      }
    }
  }

  /**
   * Updated eligibility rules. Send the full nested object — replaces the previous
   * value, not merged.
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

export interface ExperimentStartParams {
  /**
   * When true (the default), atomically publish the experiment, its variants, and
   * its experiment settings as a new version after starting — this is the canonical
   * publish path for experiment changes. Other unpublished changes stay in draft,
   * unless the account has never published a version; its first version includes
   * everything. Pass `false` explicitly to stage the change without publishing; the
   * response will report `pending_publish` and a separate `POST /rest/v1/versions`
   * call is then required.
   */
  publishAfterStart?: boolean;
}

export interface ExperimentStopParams {
  /**
   * Optional variant to roll out to 100% of traffic immediately on stop — the
   * explicit serving decision that keeps the winning experience live (a winning
   * redirect becomes an ongoing redirect). Must be a non-control variant. Reverse
   * later with end-rollout.
   */
  rolloutVariantId?: string;

  /**
   * Optional declared winner to record (reporting metadata only — does not change
   * what visitors are served).
   */
  winnerVariantId?: string;
}

export interface ExperimentRolloutParams {
  /**
   * Non-control variant to roll out to 100% of targeted traffic. The runtime keeps
   * serving it to every matching visitor — a winning redirect becomes an ongoing
   * redirect. Reverse via end-rollout. The experiment must be completed.
   */
  variantId: string;
}

export interface ExperimentWinnerParams {
  /**
   * Variant to record as the declared winner (reporting metadata only — does not
   * change what visitors are served). Omit to clear the declared winner. The
   * experiment must be completed.
   */
  winnerVariantId?: string;
}

export interface ExperimentPauseParams {
  /**
   * When true (default on the REST surface), publish this experiment as a new
   * version immediately after pausing it. Other unpublished changes stay in draft,
   * unless the account has never published a version; its first version includes
   * everything. Pass `false` explicitly to stage the change without publishing; the
   * response will report `pending_publish`.
   */
  publishAfterPause?: boolean;
}

export interface ExperimentResumeParams {
  /**
   * When true (default on the REST surface), publish this experiment and its
   * experiment settings as a new version immediately after resuming it. Other
   * unpublished changes stay in draft, unless the account has never published a
   * version; its first version includes everything. Pass `false` explicitly to stage
   * the change without publishing; the response will report `pending_publish`.
   */
  publishAfterResume?: boolean;
}

export interface ExperimentResultsParams {
  /**
   * Legacy selector or override for the conversion event name. Use `goalId` to
   * select a specific saved goal when multiple goals share an event name. When both
   * are omitted, the experiment primary metric is used.
   */
  eventName?: string;

  /**
   * Optional identifier of a saved goal to report. Use this to distinguish goals
   * that share an event name.
   */
  goalId?: string;
}

export interface ExperimentAnalysisParams {
  /**
   * Legacy selector or override for the conversion event name. Use `goalId` to
   * select a specific saved goal when multiple goals share an event name. When both
   * are omitted, the experiment primary metric is used.
   */
  eventName?: string;

  /**
   * Optional identifier of a saved goal to report. Use this to distinguish goals
   * that share an event name.
   */
  goalId?: string;
}

export interface ExperimentResultsTimeSeriesParams {
  /**
   * Inclusive upper bound of the response window, as a UTC calendar day in
   * `YYYY-MM-DD` format. Defaults to the experiment stop date for completed
   * experiments, or today for running experiments. Values after that are silently
   * clamped. The window between `startDate` and `endDate` must be 366 days or fewer.
   */
  endDate?: string;

  /**
   * Legacy selector or override for the conversion event name. Use `goalId` to
   * select a specific saved goal when multiple goals share an event name. When both
   * are omitted, the experiment primary metric is used.
   */
  eventName?: string;

  /**
   * Optional identifier of a saved goal to report. Use this to distinguish goals
   * that share an event name.
   */
  goalId?: string;

  /**
   * Inclusive lower bound of the response window, as a UTC calendar day in
   * `YYYY-MM-DD` format. Defaults to the experiment start date when omitted. Values
   * before the experiment started are silently clamped to the experiment start.
   */
  startDate?: string;
}

export interface ExperimentSessionReplaysParams {
  /**
   * Opaque pagination cursor from pagination.nextCursor in the previous response. Do
   * not decode or modify it. Malformed cursors return 400 Bad Request.
   */
  cursor?: string;

  /**
   * Maximum number of sessions to return. Defaults to 25. Must be at least 1; values
   * above 100 are clamped to 100.
   */
  limit?: number;

  /**
   * Optional filter to a single variant ID. Returns sessions for all variants when
   * omitted.
   */
  variant_id?: string;
}

export declare namespace Experiments {
  export {
    type ExperimentListResponse as ExperimentListResponse,
    type ExperimentCreateResponse as ExperimentCreateResponse,
    type ExperimentRetrieveResponse as ExperimentRetrieveResponse,
    type ExperimentUpdateResponse as ExperimentUpdateResponse,
    type ExperimentDeleteResponse as ExperimentDeleteResponse,
    type ExperimentDuplicateResponse as ExperimentDuplicateResponse,
    type ExperimentStartResponse as ExperimentStartResponse,
    type ExperimentArchiveResponse as ExperimentArchiveResponse,
    type ExperimentUnarchiveResponse as ExperimentUnarchiveResponse,
    type ExperimentStopResponse as ExperimentStopResponse,
    type ExperimentRolloutResponse as ExperimentRolloutResponse,
    type ExperimentEndRolloutResponse as ExperimentEndRolloutResponse,
    type ExperimentWinnerResponse as ExperimentWinnerResponse,
    type ExperimentPauseResponse as ExperimentPauseResponse,
    type ExperimentResumeResponse as ExperimentResumeResponse,
    type ExperimentResultsResponse as ExperimentResultsResponse,
    type ExperimentAnalysisResponse as ExperimentAnalysisResponse,
    type ExperimentHealthResponse as ExperimentHealthResponse,
    type ExperimentResultsTimeSeriesResponse as ExperimentResultsTimeSeriesResponse,
    type ExperimentSessionReplaysResponse as ExperimentSessionReplaysResponse,
    type ExperimentListResponsesCursor as ExperimentListResponsesCursor,
    type ExperimentListParams as ExperimentListParams,
    type ExperimentCreateParams as ExperimentCreateParams,
    type ExperimentUpdateParams as ExperimentUpdateParams,
    type ExperimentStartParams as ExperimentStartParams,
    type ExperimentStopParams as ExperimentStopParams,
    type ExperimentRolloutParams as ExperimentRolloutParams,
    type ExperimentWinnerParams as ExperimentWinnerParams,
    type ExperimentPauseParams as ExperimentPauseParams,
    type ExperimentResumeParams as ExperimentResumeParams,
    type ExperimentResultsParams as ExperimentResultsParams,
    type ExperimentAnalysisParams as ExperimentAnalysisParams,
    type ExperimentResultsTimeSeriesParams as ExperimentResultsTimeSeriesParams,
    type ExperimentSessionReplaysParams as ExperimentSessionReplaysParams,
  };
}
