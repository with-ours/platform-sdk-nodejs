// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Surveys extends APIResource {
  /**
   * List surveys, most recently updated first, with cursor pagination and optional
   * `search` (name) and `status` filters. Entries omit the questions and display
   * options; fetch a survey by id for them. A survey changed while you page moves to
   * the front, so it can be skipped; to change every survey, collect the ids first.
   * Requires API-key scope or current OAuth user permission: survey:list
   */
  list(
    query: SurveyListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<SurveyListResponsesCursor, SurveyListResponse> {
    return this._client.getAPIList('/rest/v1/surveys', Cursor<SurveyListResponse>, { query, ...options });
  }

  /**
   * Create a draft survey, blank or from a template (`templateId`). To build a
   * survey from your own full definition, create it and then send the complete
   * `definition`, plus any `presentation` or `settings` changes, with
   * `PATCH /rest/v1/surveys/{id}`. A new survey is a draft until
   * `POST /rest/v1/surveys/{id}/publish`. The response includes `shortId` for the
   * install snippets. Requires API-key scope or current OAuth user permission:
   * survey:create
   */
  create(body: SurveyCreateParams, options?: RequestOptions): APIPromise<SurveyCreateResponse> {
    return this._client.post('/rest/v1/surveys', { body, ...options });
  }

  /**
   * Fetch a survey with its questions, display options, settings, status, and
   * `shortId` for the install snippets. Returns 404 when no survey matches the id.
   * Requires API-key scope or current OAuth user permission: survey:find
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<SurveyRetrieveResponse> {
    return this._client.get(path`/rest/v1/surveys/${id}`, options);
  }

  /**
   * Edit a survey. `definition` replaces the whole definition; `presentation` and
   * `settings` are JSON merge patches, so send only the keys to change and `null`
   * resets a key to its default. Each is validated before saving, and errors name
   * the failing path. None of them can be cleared with a top-level `null`. Edits to
   * a live survey reach your sites with the next version publish. Requires API-key
   * scope or current OAuth user permission: survey:update
   */
  update(id: string, body: SurveyUpdateParams, options?: RequestOptions): APIPromise<SurveyUpdateResponse> {
    return this._client.patch(path`/rest/v1/surveys/${id}`, { body, ...options });
  }

  /**
   * Delete a survey. A live survey stops loading on your sites without a version
   * publish. Its results are no longer available through the survey endpoints;
   * responses already recorded stay in your events. Requires API-key scope or
   * current OAuth user permission: survey:delete
   */
  delete(id: string, options?: RequestOptions): APIPromise<SurveyDeleteResponse> {
    return this._client.delete(path`/rest/v1/surveys/${id}`, options);
  }

  /**
   * Copy a survey as a new draft with a new id and `shortId`, named with a ` (Copy)`
   * suffix. The copy keeps the questions, display options, and settings. Requires
   * API-key scope or current OAuth user permission: survey:create, survey:find
   */
  duplicate(id: string, options?: RequestOptions): APIPromise<SurveyDuplicateResponse> {
    return this._client.post(path`/rest/v1/surveys/${id}/duplicate`, options);
  }

  /**
   * Set a draft or closed survey live. Your sites show it once a new version is
   * published; by default this call publishes one right away (`publishAfter: true`),
   * carrying only this survey and its web source. The request body is optional.
   * Install it with the `shortId`, for example
   * `<div data-ours-survey-inline="SHORT_ID"></div>` plus the survey script.
   * Requires API-key scope or current OAuth user permission: survey:publish
   */
  publish(
    id: string,
    body: SurveyPublishParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SurveyPublishResponse> {
    return this._client.post(path`/rest/v1/surveys/${id}/publish`, { body, ...options });
  }

  /**
   * Close a live survey so it stops showing on your sites and accepting responses
   * once a new version is published; by default this call publishes one right away
   * (`publishAfter: true`). Publish it again to reopen it. The request body is
   * optional. Requires API-key scope or current OAuth user permission:
   * survey:publish
   */
  close(
    id: string,
    body: SurveyCloseParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SurveyCloseResponse> {
    return this._client.post(path`/rest/v1/surveys/${id}/close`, { body, ...options });
  }

  /**
   * Aggregate results for a survey over a date window: times shown, started,
   * completed, and dismissed, response and completion rates, median time to
   * complete, and NPS when the survey has an NPS question. Also returns the same
   * metrics for the preceding window of equal length. Contains no individual
   * answers. Requires API-key scope or current OAuth user permission:
   * report:survey-results
   */
  summary(
    id: string,
    query: SurveySummaryParams,
    options?: RequestOptions,
  ): APIPromise<SurveySummaryResponse> {
    return this._client.get(path`/rest/v1/surveys/${id}/summary`, { query, ...options });
  }

  /**
   * Per-question aggregate results for a date window: answer counts and percentages
   * for choice, scale, yes/no, and consent questions, averages for number and rating
   * questions, and NPS or CSAT scores. Free-text answers are counted, not returned.
   * Requires API-key scope or current OAuth user permission: report:survey-results
   */
  results(
    id: string,
    query: SurveyResultsParams,
    options?: RequestOptions,
  ): APIPromise<SurveyResultsResponse> {
    return this._client.get(path`/rest/v1/surveys/${id}/results`, { query, ...options });
  }
}

export type SurveyListResponsesCursor = Cursor<SurveyListResponse>;

export interface SurveyListResponse {
  id: string;

  accountId: string;

  /**
   * The survey launcher script for the install snippets, for example
   * `<script src="EMBED_SCRIPT_URL" data-ours-survey="SHORT_ID" async></script>`.
   */
  embedScriptUrl: string;

  /**
   * Full-page survey link to send by email or text. Add `?your_hidden_field=value`
   * to pass hidden fields.
   */
  hostedUrl: string;

  name: string;

  /**
   * Short id used by the install snippets and the survey link, for example
   * `<div data-ours-survey-inline="SHORT_ID"></div>` or
   * `data-ours-survey="SHORT_ID"` on the survey script.
   */
  shortId: string;

  /**
   * `draft` has never gone live; `live` is shown on your sites once the latest
   * version is published; `closed` is no longer shown and accepts no new responses.
   */
  status: 'draft' | 'live' | 'closed';

  /**
   * When the survey was last closed.
   */
  closedAt?: string | null;

  createdAt?: string | null;

  createdByUserId?: string | null;

  /**
   * When the survey last went live.
   */
  publishedAt?: string | null;

  /**
   * Template the survey started from, if any.
   */
  templateId?: string | null;

  updatedAt?: string | null;

  updatedByUserId?: string | null;
}

export interface SurveyCreateResponse {
  id: string;

  accountId: string;

  /**
   * Questions, logic, and endings: `schemaVersion: 1`, `title`, `pages` (each with
   * an `id` and 1-50 `elements`), at least one entry in `endings`, plus optional
   * `hiddenFields`, `variables`, `logic`, `settings`, and `theme`. Element `type` is
   * one of short_text, long_text, email, phone, number, single_choice,
   * multiple_choice, dropdown, rating, nps, csat, yes_no, date, consent, or
   * statement. single_choice, multiple_choice, and dropdown need
   * `choices: [{ "id": "…", "label": { "default": "…" } }]`; the
   * `patient-experience` template has examples. Visitor-facing text is an object
   * such as `{ "default": "How likely are you to recommend us?" }`. Read a survey
   * created from a template for a complete example.
   */
  definition: { [key: string]: unknown };

  /**
   * The survey launcher script for the install snippets, for example
   * `<script src="EMBED_SCRIPT_URL" data-ours-survey="SHORT_ID" async></script>`.
   */
  embedScriptUrl: string;

  /**
   * Full-page survey link to send by email or text. Add `?your_hidden_field=value`
   * to pass hidden fields.
   */
  hostedUrl: string;

  name: string;

  /**
   * How and where the survey appears: `mode` (popover, modal, widget, inline, or
   * hosted), `trigger` (`type` pageLoad, delay, scroll, exitIntent, click, or
   * manual, with `delaySeconds`, `scrollPercent`, or `selector`), `targeting`
   * (`urlRules` of `{ op, value }`, `urlMatch`, `devices`, `sampleRate`,
   * `frequency`, `waitDaysAfterDismiss`), `launcher` (`position`, `label`,
   * `openIn`), and `width` in pixels.
   */
  presentation: { [key: string]: unknown };

  /**
   * Response settings: `responseLimit`, `closesAt` (ISO 8601 timestamp),
   * `collectPartialResponses`, and `webSourceId`, the web source that records
   * responses on the survey link.
   */
  settings: { [key: string]: unknown };

  /**
   * Short id used by the install snippets and the survey link, for example
   * `<div data-ours-survey-inline="SHORT_ID"></div>` or
   * `data-ours-survey="SHORT_ID"` on the survey script.
   */
  shortId: string;

  /**
   * `draft` has never gone live; `live` is shown on your sites once the latest
   * version is published; `closed` is no longer shown and accepts no new responses.
   */
  status: 'draft' | 'live' | 'closed';

  /**
   * When the survey was last closed.
   */
  closedAt?: string | null;

  createdAt?: string | null;

  createdByUserId?: string | null;

  /**
   * When the survey last went live.
   */
  publishedAt?: string | null;

  /**
   * Template the survey started from, if any.
   */
  templateId?: string | null;

  updatedAt?: string | null;

  updatedByUserId?: string | null;
}

export interface SurveyRetrieveResponse {
  id: string;

  accountId: string;

  /**
   * Questions, logic, and endings: `schemaVersion: 1`, `title`, `pages` (each with
   * an `id` and 1-50 `elements`), at least one entry in `endings`, plus optional
   * `hiddenFields`, `variables`, `logic`, `settings`, and `theme`. Element `type` is
   * one of short_text, long_text, email, phone, number, single_choice,
   * multiple_choice, dropdown, rating, nps, csat, yes_no, date, consent, or
   * statement. single_choice, multiple_choice, and dropdown need
   * `choices: [{ "id": "…", "label": { "default": "…" } }]`; the
   * `patient-experience` template has examples. Visitor-facing text is an object
   * such as `{ "default": "How likely are you to recommend us?" }`. Read a survey
   * created from a template for a complete example.
   */
  definition: { [key: string]: unknown };

  /**
   * The survey launcher script for the install snippets, for example
   * `<script src="EMBED_SCRIPT_URL" data-ours-survey="SHORT_ID" async></script>`.
   */
  embedScriptUrl: string;

  /**
   * Full-page survey link to send by email or text. Add `?your_hidden_field=value`
   * to pass hidden fields.
   */
  hostedUrl: string;

  name: string;

  /**
   * How and where the survey appears: `mode` (popover, modal, widget, inline, or
   * hosted), `trigger` (`type` pageLoad, delay, scroll, exitIntent, click, or
   * manual, with `delaySeconds`, `scrollPercent`, or `selector`), `targeting`
   * (`urlRules` of `{ op, value }`, `urlMatch`, `devices`, `sampleRate`,
   * `frequency`, `waitDaysAfterDismiss`), `launcher` (`position`, `label`,
   * `openIn`), and `width` in pixels.
   */
  presentation: { [key: string]: unknown };

  /**
   * Response settings: `responseLimit`, `closesAt` (ISO 8601 timestamp),
   * `collectPartialResponses`, and `webSourceId`, the web source that records
   * responses on the survey link.
   */
  settings: { [key: string]: unknown };

  /**
   * Short id used by the install snippets and the survey link, for example
   * `<div data-ours-survey-inline="SHORT_ID"></div>` or
   * `data-ours-survey="SHORT_ID"` on the survey script.
   */
  shortId: string;

  /**
   * `draft` has never gone live; `live` is shown on your sites once the latest
   * version is published; `closed` is no longer shown and accepts no new responses.
   */
  status: 'draft' | 'live' | 'closed';

  /**
   * When the survey was last closed.
   */
  closedAt?: string | null;

  createdAt?: string | null;

  createdByUserId?: string | null;

  /**
   * When the survey last went live.
   */
  publishedAt?: string | null;

  /**
   * Template the survey started from, if any.
   */
  templateId?: string | null;

  updatedAt?: string | null;

  updatedByUserId?: string | null;
}

export interface SurveyUpdateResponse {
  id: string;

  accountId: string;

  /**
   * Questions, logic, and endings: `schemaVersion: 1`, `title`, `pages` (each with
   * an `id` and 1-50 `elements`), at least one entry in `endings`, plus optional
   * `hiddenFields`, `variables`, `logic`, `settings`, and `theme`. Element `type` is
   * one of short_text, long_text, email, phone, number, single_choice,
   * multiple_choice, dropdown, rating, nps, csat, yes_no, date, consent, or
   * statement. single_choice, multiple_choice, and dropdown need
   * `choices: [{ "id": "…", "label": { "default": "…" } }]`; the
   * `patient-experience` template has examples. Visitor-facing text is an object
   * such as `{ "default": "How likely are you to recommend us?" }`. Read a survey
   * created from a template for a complete example.
   */
  definition: { [key: string]: unknown };

  /**
   * The survey launcher script for the install snippets, for example
   * `<script src="EMBED_SCRIPT_URL" data-ours-survey="SHORT_ID" async></script>`.
   */
  embedScriptUrl: string;

  /**
   * Full-page survey link to send by email or text. Add `?your_hidden_field=value`
   * to pass hidden fields.
   */
  hostedUrl: string;

  name: string;

  /**
   * How and where the survey appears: `mode` (popover, modal, widget, inline, or
   * hosted), `trigger` (`type` pageLoad, delay, scroll, exitIntent, click, or
   * manual, with `delaySeconds`, `scrollPercent`, or `selector`), `targeting`
   * (`urlRules` of `{ op, value }`, `urlMatch`, `devices`, `sampleRate`,
   * `frequency`, `waitDaysAfterDismiss`), `launcher` (`position`, `label`,
   * `openIn`), and `width` in pixels.
   */
  presentation: { [key: string]: unknown };

  /**
   * Response settings: `responseLimit`, `closesAt` (ISO 8601 timestamp),
   * `collectPartialResponses`, and `webSourceId`, the web source that records
   * responses on the survey link.
   */
  settings: { [key: string]: unknown };

  /**
   * Short id used by the install snippets and the survey link, for example
   * `<div data-ours-survey-inline="SHORT_ID"></div>` or
   * `data-ours-survey="SHORT_ID"` on the survey script.
   */
  shortId: string;

  /**
   * `draft` has never gone live; `live` is shown on your sites once the latest
   * version is published; `closed` is no longer shown and accepts no new responses.
   */
  status: 'draft' | 'live' | 'closed';

  /**
   * When the survey was last closed.
   */
  closedAt?: string | null;

  createdAt?: string | null;

  createdByUserId?: string | null;

  /**
   * When the survey last went live.
   */
  publishedAt?: string | null;

  /**
   * Template the survey started from, if any.
   */
  templateId?: string | null;

  updatedAt?: string | null;

  updatedByUserId?: string | null;
}

export interface SurveyDeleteResponse {
  id: string;

  deleted: true;
}

export interface SurveyDuplicateResponse {
  id: string;

  accountId: string;

  /**
   * Questions, logic, and endings: `schemaVersion: 1`, `title`, `pages` (each with
   * an `id` and 1-50 `elements`), at least one entry in `endings`, plus optional
   * `hiddenFields`, `variables`, `logic`, `settings`, and `theme`. Element `type` is
   * one of short_text, long_text, email, phone, number, single_choice,
   * multiple_choice, dropdown, rating, nps, csat, yes_no, date, consent, or
   * statement. single_choice, multiple_choice, and dropdown need
   * `choices: [{ "id": "…", "label": { "default": "…" } }]`; the
   * `patient-experience` template has examples. Visitor-facing text is an object
   * such as `{ "default": "How likely are you to recommend us?" }`. Read a survey
   * created from a template for a complete example.
   */
  definition: { [key: string]: unknown };

  /**
   * The survey launcher script for the install snippets, for example
   * `<script src="EMBED_SCRIPT_URL" data-ours-survey="SHORT_ID" async></script>`.
   */
  embedScriptUrl: string;

  /**
   * Full-page survey link to send by email or text. Add `?your_hidden_field=value`
   * to pass hidden fields.
   */
  hostedUrl: string;

  name: string;

  /**
   * How and where the survey appears: `mode` (popover, modal, widget, inline, or
   * hosted), `trigger` (`type` pageLoad, delay, scroll, exitIntent, click, or
   * manual, with `delaySeconds`, `scrollPercent`, or `selector`), `targeting`
   * (`urlRules` of `{ op, value }`, `urlMatch`, `devices`, `sampleRate`,
   * `frequency`, `waitDaysAfterDismiss`), `launcher` (`position`, `label`,
   * `openIn`), and `width` in pixels.
   */
  presentation: { [key: string]: unknown };

  /**
   * Response settings: `responseLimit`, `closesAt` (ISO 8601 timestamp),
   * `collectPartialResponses`, and `webSourceId`, the web source that records
   * responses on the survey link.
   */
  settings: { [key: string]: unknown };

  /**
   * Short id used by the install snippets and the survey link, for example
   * `<div data-ours-survey-inline="SHORT_ID"></div>` or
   * `data-ours-survey="SHORT_ID"` on the survey script.
   */
  shortId: string;

  /**
   * `draft` has never gone live; `live` is shown on your sites once the latest
   * version is published; `closed` is no longer shown and accepts no new responses.
   */
  status: 'draft' | 'live' | 'closed';

  /**
   * When the survey was last closed.
   */
  closedAt?: string | null;

  createdAt?: string | null;

  createdByUserId?: string | null;

  /**
   * When the survey last went live.
   */
  publishedAt?: string | null;

  /**
   * Template the survey started from, if any.
   */
  templateId?: string | null;

  updatedAt?: string | null;

  updatedByUserId?: string | null;
}

export interface SurveyPublishResponse {
  /**
   * `published` when a new version went out with this change; `pending_publish` when
   * it waits for the next version publish.
   */
  publishStatus: 'published' | 'pending_publish';

  survey: SurveyPublishResponse.Survey;

  /**
   * Unpublished version changes found when the change was made, including this one.
   * The others stay in draft, unless the account had never published a version. Null
   * when no publish was requested or the changes could not be counted.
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

export namespace SurveyPublishResponse {
  export interface Survey {
    id: string;

    accountId: string;

    /**
     * Questions, logic, and endings: `schemaVersion: 1`, `title`, `pages` (each with
     * an `id` and 1-50 `elements`), at least one entry in `endings`, plus optional
     * `hiddenFields`, `variables`, `logic`, `settings`, and `theme`. Element `type` is
     * one of short_text, long_text, email, phone, number, single_choice,
     * multiple_choice, dropdown, rating, nps, csat, yes_no, date, consent, or
     * statement. single_choice, multiple_choice, and dropdown need
     * `choices: [{ "id": "…", "label": { "default": "…" } }]`; the
     * `patient-experience` template has examples. Visitor-facing text is an object
     * such as `{ "default": "How likely are you to recommend us?" }`. Read a survey
     * created from a template for a complete example.
     */
    definition: { [key: string]: unknown };

    /**
     * The survey launcher script for the install snippets, for example
     * `<script src="EMBED_SCRIPT_URL" data-ours-survey="SHORT_ID" async></script>`.
     */
    embedScriptUrl: string;

    /**
     * Full-page survey link to send by email or text. Add `?your_hidden_field=value`
     * to pass hidden fields.
     */
    hostedUrl: string;

    name: string;

    /**
     * How and where the survey appears: `mode` (popover, modal, widget, inline, or
     * hosted), `trigger` (`type` pageLoad, delay, scroll, exitIntent, click, or
     * manual, with `delaySeconds`, `scrollPercent`, or `selector`), `targeting`
     * (`urlRules` of `{ op, value }`, `urlMatch`, `devices`, `sampleRate`,
     * `frequency`, `waitDaysAfterDismiss`), `launcher` (`position`, `label`,
     * `openIn`), and `width` in pixels.
     */
    presentation: { [key: string]: unknown };

    /**
     * Response settings: `responseLimit`, `closesAt` (ISO 8601 timestamp),
     * `collectPartialResponses`, and `webSourceId`, the web source that records
     * responses on the survey link.
     */
    settings: { [key: string]: unknown };

    /**
     * Short id used by the install snippets and the survey link, for example
     * `<div data-ours-survey-inline="SHORT_ID"></div>` or
     * `data-ours-survey="SHORT_ID"` on the survey script.
     */
    shortId: string;

    /**
     * `draft` has never gone live; `live` is shown on your sites once the latest
     * version is published; `closed` is no longer shown and accepts no new responses.
     */
    status: 'draft' | 'live' | 'closed';

    /**
     * When the survey was last closed.
     */
    closedAt?: string | null;

    createdAt?: string | null;

    createdByUserId?: string | null;

    /**
     * When the survey last went live.
     */
    publishedAt?: string | null;

    /**
     * Template the survey started from, if any.
     */
    templateId?: string | null;

    updatedAt?: string | null;

    updatedByUserId?: string | null;
  }
}

export interface SurveyCloseResponse {
  /**
   * `published` when a new version went out with this change; `pending_publish` when
   * it waits for the next version publish.
   */
  publishStatus: 'published' | 'pending_publish';

  survey: SurveyCloseResponse.Survey;

  /**
   * Unpublished version changes found when the change was made, including this one.
   * The others stay in draft, unless the account had never published a version. Null
   * when no publish was requested or the changes could not be counted.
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

export namespace SurveyCloseResponse {
  export interface Survey {
    id: string;

    accountId: string;

    /**
     * Questions, logic, and endings: `schemaVersion: 1`, `title`, `pages` (each with
     * an `id` and 1-50 `elements`), at least one entry in `endings`, plus optional
     * `hiddenFields`, `variables`, `logic`, `settings`, and `theme`. Element `type` is
     * one of short_text, long_text, email, phone, number, single_choice,
     * multiple_choice, dropdown, rating, nps, csat, yes_no, date, consent, or
     * statement. single_choice, multiple_choice, and dropdown need
     * `choices: [{ "id": "…", "label": { "default": "…" } }]`; the
     * `patient-experience` template has examples. Visitor-facing text is an object
     * such as `{ "default": "How likely are you to recommend us?" }`. Read a survey
     * created from a template for a complete example.
     */
    definition: { [key: string]: unknown };

    /**
     * The survey launcher script for the install snippets, for example
     * `<script src="EMBED_SCRIPT_URL" data-ours-survey="SHORT_ID" async></script>`.
     */
    embedScriptUrl: string;

    /**
     * Full-page survey link to send by email or text. Add `?your_hidden_field=value`
     * to pass hidden fields.
     */
    hostedUrl: string;

    name: string;

    /**
     * How and where the survey appears: `mode` (popover, modal, widget, inline, or
     * hosted), `trigger` (`type` pageLoad, delay, scroll, exitIntent, click, or
     * manual, with `delaySeconds`, `scrollPercent`, or `selector`), `targeting`
     * (`urlRules` of `{ op, value }`, `urlMatch`, `devices`, `sampleRate`,
     * `frequency`, `waitDaysAfterDismiss`), `launcher` (`position`, `label`,
     * `openIn`), and `width` in pixels.
     */
    presentation: { [key: string]: unknown };

    /**
     * Response settings: `responseLimit`, `closesAt` (ISO 8601 timestamp),
     * `collectPartialResponses`, and `webSourceId`, the web source that records
     * responses on the survey link.
     */
    settings: { [key: string]: unknown };

    /**
     * Short id used by the install snippets and the survey link, for example
     * `<div data-ours-survey-inline="SHORT_ID"></div>` or
     * `data-ours-survey="SHORT_ID"` on the survey script.
     */
    shortId: string;

    /**
     * `draft` has never gone live; `live` is shown on your sites once the latest
     * version is published; `closed` is no longer shown and accepts no new responses.
     */
    status: 'draft' | 'live' | 'closed';

    /**
     * When the survey was last closed.
     */
    closedAt?: string | null;

    createdAt?: string | null;

    createdByUserId?: string | null;

    /**
     * When the survey last went live.
     */
    publishedAt?: string | null;

    /**
     * Template the survey started from, if any.
     */
    templateId?: string | null;

    updatedAt?: string | null;

    updatedByUserId?: string | null;
  }
}

export interface SurveySummaryResponse {
  current: SurveySummaryResponse.Current;

  /**
   * The same metrics for `previousRange`, for comparison.
   */
  previous: SurveySummaryResponse.Previous;

  /**
   * Window of the same length immediately before `range`.
   */
  previousRange: SurveySummaryResponse.PreviousRange;

  range: SurveySummaryResponse.Range;

  surveyId: string;

  /**
   * The organization's reporting time zone the days were counted in (UTC unless
   * set).
   */
  timeZone: string;

  /**
   * Question the NPS score is computed from, if the survey has one.
   */
  npsElementId?: string | null;
}

export namespace SurveySummaryResponse {
  export interface Current {
    completed: number;

    /**
     * Closed without completing.
     */
    dismissed: number;

    npsResponses: number;

    /**
     * Distinct visitors who started.
     */
    respondents: number;

    /**
     * Times the survey was displayed.
     */
    shown: number;

    /**
     * Responses with at least one answered page.
     */
    started: number;

    /**
     * Completed divided by started, as a percentage. Null when nothing was started.
     */
    completionRate?: number | null;

    lastResponseAt?: string | null;

    medianSecondsToComplete?: number | null;

    /**
     * Promoters minus detractors as a percentage of NPS answers. Null without NPS
     * answers.
     */
    npsScore?: number | null;

    /**
     * Started divided by shown, as a percentage. Null when nothing was shown.
     */
    responseRate?: number | null;
  }

  /**
   * The same metrics for `previousRange`, for comparison.
   */
  export interface Previous {
    completed: number;

    /**
     * Closed without completing.
     */
    dismissed: number;

    npsResponses: number;

    /**
     * Distinct visitors who started.
     */
    respondents: number;

    /**
     * Times the survey was displayed.
     */
    shown: number;

    /**
     * Responses with at least one answered page.
     */
    started: number;

    /**
     * Completed divided by started, as a percentage. Null when nothing was started.
     */
    completionRate?: number | null;

    lastResponseAt?: string | null;

    medianSecondsToComplete?: number | null;

    /**
     * Promoters minus detractors as a percentage of NPS answers. Null without NPS
     * answers.
     */
    npsScore?: number | null;

    /**
     * Started divided by shown, as a percentage. Null when nothing was shown.
     */
    responseRate?: number | null;
  }

  /**
   * Window of the same length immediately before `range`.
   */
  export interface PreviousRange {
    from: string;

    to: string;
  }

  export interface Range {
    from: string;

    to: string;
  }
}

export interface SurveyResultsResponse {
  questions: Array<SurveyResultsResponse.Question>;

  surveyId: string;

  /**
   * Responses in scope after filters.
   */
  totalResponses: number;
}

export namespace SurveyResultsResponse {
  export interface Question {
    answered: number;

    /**
     * True when the question has answers but has since been removed from the survey.
     */
    archived: boolean;

    /**
     * Answer distribution for choice, scale, yes/no, and consent questions.
     */
    buckets: Array<Question.Bucket>;

    elementId: string;

    elementType: string;

    pageId: string;

    title: string;

    nps?: Question.Nps | null;

    numeric?: Question.Numeric | null;

    /**
     * Top-box share for CSAT questions.
     */
    satisfiedPercent?: number | null;

    scale?: number | null;
  }

  export namespace Question {
    export interface Bucket {
      count: number;

      label: string;

      /**
       * Share of the responses that answered this question.
       */
      percent: number;

      /**
       * Choice id, scale number, or true/false. `__other__` groups write-ins and removed
       * choices.
       */
      value: string;
    }

    export interface Nps {
      detractors: number;

      passives: number;

      promoters: number;

      score: number;
    }

    export interface Numeric {
      max?: number | null;

      mean?: number | null;

      median?: number | null;

      min?: number | null;
    }
  }
}

export interface SurveyListParams extends CursorParams {
  /**
   * Case-insensitive match on the survey name.
   */
  search?: string;

  /**
   * `draft` has never gone live; `live` is shown on your sites once the latest
   * version is published; `closed` is no longer shown and accepts no new responses.
   */
  status?: 'draft' | 'live' | 'closed';
}

export interface SurveyCreateParams {
  /**
   * Survey name shown in the dashboard.
   */
  name: string;

  /**
   * Start from a ready-made template: `nps`, `csat`, `patient-experience`,
   * `appointment-request`. Omit for a blank survey with one open question.
   */
  templateId?: 'nps' | 'csat' | 'patient-experience' | 'appointment-request';
}

export interface SurveyUpdateParams {
  /**
   * Questions, logic, and endings: `schemaVersion: 1`, `title`, `pages` (each with
   * an `id` and 1-50 `elements`), at least one entry in `endings`, plus optional
   * `hiddenFields`, `variables`, `logic`, `settings`, and `theme`. Element `type` is
   * one of short_text, long_text, email, phone, number, single_choice,
   * multiple_choice, dropdown, rating, nps, csat, yes_no, date, consent, or
   * statement. single_choice, multiple_choice, and dropdown need
   * `choices: [{ "id": "…", "label": { "default": "…" } }]`; the
   * `patient-experience` template has examples. Visitor-facing text is an object
   * such as `{ "default": "How likely are you to recommend us?" }`. Read a survey
   * created from a template for a complete example. Replaces the whole definition.
   */
  definition?: { [key: string]: unknown };

  /**
   * New survey name.
   */
  name?: string;

  /**
   * How and where the survey appears: `mode` (popover, modal, widget, inline, or
   * hosted), `trigger` (`type` pageLoad, delay, scroll, exitIntent, click, or
   * manual, with `delaySeconds`, `scrollPercent`, or `selector`), `targeting`
   * (`urlRules` of `{ op, value }`, `urlMatch`, `devices`, `sampleRate`,
   * `frequency`, `waitDaysAfterDismiss`), `launcher` (`position`, `label`,
   * `openIn`), and `width` in pixels. A JSON merge patch: send only the keys to
   * change; a null value resets that key to its default.
   */
  presentation?: { [key: string]: unknown };

  /**
   * Response settings: `responseLimit`, `closesAt` (ISO 8601 timestamp),
   * `collectPartialResponses`, and `webSourceId`, the web source that records
   * responses on the survey link. A JSON merge patch: send only the keys to change;
   * a null value resets that key to its default.
   */
  settings?: { [key: string]: unknown };
}

export interface SurveyPublishParams {
  /**
   * Publish a new version right away so your sites pick up the change. Defaults to
   * true. Needs version publish access; without it, or when `false`, the change
   * waits for the next version publish, `publishStatus` is `pending_publish`, and
   * `pendingReason` says why. That version carries only this survey and, when going
   * live, its web source; other unpublished changes stay drafts.
   */
  publishAfter?: boolean;
}

export interface SurveyCloseParams {
  /**
   * Publish a new version right away so your sites pick up the change. Defaults to
   * true. Needs version publish access; without it, or when `false`, the change
   * waits for the next version publish, `publishStatus` is `pending_publish`, and
   * `pendingReason` says why. That version carries only this survey and, when going
   * live, its web source; other unpublished changes stay drafts.
   */
  publishAfter?: boolean;
}

export interface SurveySummaryParams {
  /**
   * Inclusive start of the reporting window, a calendar day in the organization
   * reporting time zone (UTC unless set), in `YYYY-MM-DD` format. The window spans
   * at most 93 days.
   */
  from: string;

  /**
   * Inclusive end of the reporting window, a calendar day in the organization
   * reporting time zone (UTC unless set), in `YYYY-MM-DD` format. Must be on or
   * after `from`.
   */
  to: string;

  /**
   * Limit answer analysis, including the NPS score, to completed responses. Shown
   * and started counts always include every response.
   */
  completedOnly?: boolean;

  /**
   * Only count responses collected in these display modes. JSON-encoded array, for
   * example `["popover","inline"]`.
   */
  displayModes?: string;

  /**
   * Only count responses submitted on page URLs containing this text.
   */
  pageUrlContains?: string;
}

export interface SurveyResultsParams {
  /**
   * Inclusive start of the reporting window, a calendar day in the organization
   * reporting time zone (UTC unless set), in `YYYY-MM-DD` format. The window spans
   * at most 93 days.
   */
  from: string;

  /**
   * Inclusive end of the reporting window, a calendar day in the organization
   * reporting time zone (UTC unless set), in `YYYY-MM-DD` format. Must be on or
   * after `from`.
   */
  to: string;

  /**
   * Limit answer analysis, including the NPS score, to completed responses. Shown
   * and started counts always include every response.
   */
  completedOnly?: boolean;

  /**
   * Only count responses collected in these display modes. JSON-encoded array, for
   * example `["popover","inline"]`.
   */
  displayModes?: string;

  /**
   * Only count responses submitted on page URLs containing this text.
   */
  pageUrlContains?: string;
}

export declare namespace Surveys {
  export {
    type SurveyListResponse as SurveyListResponse,
    type SurveyCreateResponse as SurveyCreateResponse,
    type SurveyRetrieveResponse as SurveyRetrieveResponse,
    type SurveyUpdateResponse as SurveyUpdateResponse,
    type SurveyDeleteResponse as SurveyDeleteResponse,
    type SurveyDuplicateResponse as SurveyDuplicateResponse,
    type SurveyPublishResponse as SurveyPublishResponse,
    type SurveyCloseResponse as SurveyCloseResponse,
    type SurveySummaryResponse as SurveySummaryResponse,
    type SurveyResultsResponse as SurveyResultsResponse,
    type SurveyListResponsesCursor as SurveyListResponsesCursor,
    type SurveyListParams as SurveyListParams,
    type SurveyCreateParams as SurveyCreateParams,
    type SurveyUpdateParams as SurveyUpdateParams,
    type SurveyPublishParams as SurveyPublishParams,
    type SurveyCloseParams as SurveyCloseParams,
    type SurveySummaryParams as SurveySummaryParams,
    type SurveyResultsParams as SurveyResultsParams,
  };
}
