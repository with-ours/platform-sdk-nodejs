// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Issues extends APIResource {
  /**
   * List the problems found across the account, in one state, most severe and most
   * recently changed first. Each issue says what is wrong, why it matters, and what
   * was checked. Only issues in areas the caller can read are returned: consent
   * needs `consentSettings:list`, `webScanner:list`, and `webScanner:find`, web
   * scanner `webScanner:list`, destinations `destination:list`, sources
   * `source:list`, and data governance `globalDispatch:list`; setup issues need no
   * more. API keys cannot hold the analytics and account read scopes, so those
   * issues are not returned to an API key. Use `GET /rest/v1/issues/{id}` for how to
   * fix one, then `POST /rest/v1/issues/{id}/snooze`, `/ignore`, `/resolve`, or
   * `/reopen` to triage it. Requires the Issues feature. Requires API-key scope or
   * current OAuth user permission: issue:list
   */
  list(
    query: IssueListParams,
    options?: RequestOptions,
  ): PagePromise<IssueListResponsesCursor, IssueListResponse> {
    return this._client.getAPIList('/rest/v1/issues', Cursor<IssueListResponse>, { query, ...options });
  }

  /**
   * Fetch one issue with its affected items, the newest page of its history, and a
   * guide to fixing it with links to the dashboard pages where the fix is made. An
   * issue in an area the caller cannot read returns 404, the same as a missing id.
   * Requires the Issues feature. Requires API-key scope or current OAuth user
   * permission: issue:find
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<IssueRetrieveResponse> {
    return this._client.get(path`/rest/v1/issues/${id}`, options);
  }

  /**
   * Page through every change to an issue: when it opened, reopened, and was
   * snoozed, ignored, or resolved, and by whom. Pass `pagination.nextCursor` as
   * `cursor` for older changes. Requires the Issues feature. Requires API-key scope
   * or current OAuth user permission: issue:find
   */
  history(
    id: string,
    query: IssueHistoryParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<IssueHistoryResponse> {
    return this._client.get(path`/rest/v1/issues/${id}/history`, { query, ...options });
  }

  /**
   * Hide an open or snoozed issue until a time up to 180 days ahead, with a reason.
   * It reopens on its own at that time, or sooner if a later check finds new
   * affected items or a worse severity. Snoozing changes only the issue, never the
   * product setting behind it. Requires the issue:triage scope and the read scope of
   * the issue area. Requires API-key scope or current OAuth user permission:
   * issue:triage
   */
  snooze(id: string, body: IssueSnoozeParams, options?: RequestOptions): APIPromise<IssueSnoozeResponse> {
    return this._client.post(path`/rest/v1/issues/${id}/snooze`, { body, ...options });
  }

  /**
   * Stop showing an open or snoozed issue as work to do, with a reason such as an
   * accepted risk or a false positive. It stays ignored until a later check finds
   * new affected items or a worse severity, or someone reopens it. Requires the
   * issue:triage scope and the read scope of the issue area. Requires API-key scope
   * or current OAuth user permission: issue:triage
   */
  ignore(id: string, body: IssueIgnoreParams, options?: RequestOptions): APIPromise<IssueIgnoreResponse> {
    return this._client.post(path`/rest/v1/issues/${id}/ignore`, { body, ...options });
  }

  /**
   * Mark an open, snoozed, or ignored issue fixed. The next check reopens it if the
   * problem is still there. Requires the issue:triage scope and the read scope of
   * the issue area. Requires API-key scope or current OAuth user permission:
   * issue:triage
   */
  resolve(
    id: string,
    body: IssueResolveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<IssueResolveResponse> {
    return this._client.post(path`/rest/v1/issues/${id}/resolve`, { body, ...options });
  }

  /**
   * Reopen a snoozed, ignored, or resolved issue so it shows as work to do again.
   * Requires the issue:triage scope and the read scope of the issue area. Requires
   * API-key scope or current OAuth user permission: issue:triage
   */
  reopen(id: string, options?: RequestOptions): APIPromise<IssueReopenResponse> {
    return this._client.post(path`/rest/v1/issues/${id}/reopen`, options);
  }

  /**
   * Fix one vendor on a `consent.cmp-uncategorized-vendors` issue: add it to the
   * issue's consent banner, in a consent category you choose, covering every host
   * the latest scans found for it. `vendor` is one of the issue's
   * `affectedMemberKeys`; `category` is the `value` of one of the banner's
   * categories, from `GET /rest/v1/consent-settings/{id}` with the issue's
   * `subjectId`. This changes the saved banner, not the live one: the vendor stays
   * on the issue, counted in `facts.unpublishedVendorCount`, until you publish with
   * `POST /rest/v1/versions` (list the banner in `includeConsentSettings` to publish
   * only it) and the next daily check runs. Requires API-key scope or current OAuth
   * user permission: issue:triage, consentSettings:list, consentSettings:update,
   * webScanner:list, webScanner:find, webScanner:update
   */
  addVendorToCmp(
    id: string,
    body: IssueAddVendorToCmpParams,
    options?: RequestOptions,
  ): APIPromise<IssueAddVendorToCmpResponse> {
    return this._client.post(path`/rest/v1/issues/${id}/add-vendor-to-cmp`, { body, ...options });
  }
}

export type IssueListResponsesCursor = Cursor<IssueListResponse>;

export interface IssueListResponse {
  id: string;

  /**
   * The grouped findings under this issue, such as hosts, vendors, or event names.
   */
  affectedMemberKeys: Array<string>;

  /**
   * The product area the issue belongs to.
   */
  area:
    | 'CONSENT'
    | 'WEB_SCANNER'
    | 'DESTINATIONS'
    | 'SOURCES'
    | 'DATA_GOVERNANCE'
    | 'ANALYTICS'
    | 'SETUP'
    | 'ACCOUNT';

  /**
   * The check missed its expected run, so the issue may be out of date.
   */
  checkDelayed: boolean;

  /**
   * A newer check has started and not finished.
   */
  checkPending: boolean;

  /**
   * The issue type: the check that found it.
   */
  detector: string;

  /**
   * Counts, flags, and categories the check recorded. Never event payloads.
   */
  facts: { [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown } };

  firstSeenAt: string;

  /**
   * Why the issue matters.
   */
  impact: string;

  /**
   * When the issue last opened, changed severity, or gained affected members.
   */
  lastMaterialChangeAt: string;

  /**
   * Starts at 1 and goes up each time the problem returns after a verified fix.
   */
  occurrence: number;

  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';

  state: 'OPEN' | 'SNOOZED' | 'RESOLVED' | 'IGNORED';

  /**
   * The id of the checked item.
   */
  subjectId: string;

  /**
   * What was checked, such as a web scanner or a destination.
   */
  subjectKind: string;

  title: string;

  lastCheckedAt?: string | null;

  /**
   * How a resolved issue was resolved: `AUTO` when a later check proved the problem
   * gone, `PERSON` when someone marked it fixed, `NO_LONGER_APPLICABLE` when the
   * checked item was disabled or deleted.
   */
  resolution?: 'AUTO' | 'PERSON' | 'NO_LONGER_APPLICABLE' | null;

  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  triage?: IssueListResponse.Triage | null;
}

export namespace IssueListResponse {
  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  export interface Triage {
    at: string;

    userId: string;

    ignoreReason?: 'ACCEPTED_RISK' | 'FALSE_POSITIVE' | 'NOT_RELEVANT' | 'OTHER' | null;

    note?: string | null;

    snoozedUntil?: string | null;

    snoozeReason?: 'FIX_IN_PROGRESS' | 'PLANNED' | 'WAITING_ON_SOMEONE' | 'OTHER' | null;
  }
}

export interface IssueRetrieveResponse {
  id: string;

  /**
   * The grouped findings under this issue, such as hosts, vendors, or event names.
   */
  affectedMemberKeys: Array<string>;

  /**
   * The product area the issue belongs to.
   */
  area:
    | 'CONSENT'
    | 'WEB_SCANNER'
    | 'DESTINATIONS'
    | 'SOURCES'
    | 'DATA_GOVERNANCE'
    | 'ANALYTICS'
    | 'SETUP'
    | 'ACCOUNT';

  /**
   * The check missed its expected run, so the issue may be out of date.
   */
  checkDelayed: boolean;

  /**
   * A newer check has started and not finished.
   */
  checkPending: boolean;

  /**
   * The issue type: the check that found it.
   */
  detector: string;

  /**
   * Counts, flags, and categories the check recorded. Never event payloads.
   */
  facts: { [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown } };

  firstSeenAt: string;

  /**
   * Why the issue matters.
   */
  impact: string;

  /**
   * When the issue last opened, changed severity, or gained affected members.
   */
  lastMaterialChangeAt: string;

  /**
   * Starts at 1 and goes up each time the problem returns after a verified fix.
   */
  occurrence: number;

  resolvedValues: IssueRetrieveResponse.ResolvedValues;

  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';

  state: 'OPEN' | 'SNOOZED' | 'RESOLVED' | 'IGNORED';

  /**
   * The id of the checked item.
   */
  subjectId: string;

  /**
   * What was checked, such as a web scanner or a destination.
   */
  subjectKind: string;

  title: string;

  lastCheckedAt?: string | null;

  /**
   * How a resolved issue was resolved: `AUTO` when a later check proved the problem
   * gone, `PERSON` when someone marked it fixed, `NO_LONGER_APPLICABLE` when the
   * checked item was disabled or deleted.
   */
  resolution?: 'AUTO' | 'PERSON' | 'NO_LONGER_APPLICABLE' | null;

  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  triage?: IssueRetrieveResponse.Triage | null;
}

export namespace IssueRetrieveResponse {
  export interface ResolvedValues {
    /**
     * The newest page of changes. Use GET /rest/v1/issues/{id}/history for older
     * pages.
     */
    history: ResolvedValues.History;

    /**
     * How to understand and fix this type of issue. Null for a type without a guide.
     */
    guide?: ResolvedValues.Guide | null;
  }

  export namespace ResolvedValues {
    /**
     * The newest page of changes. Use GET /rest/v1/issues/{id}/history for older
     * pages.
     */
    export interface History {
      /**
       * Changes to the issue, newest first, 25 a page.
       */
      entities: Array<History.Entity>;

      pagination: History.Pagination;
    }

    export namespace History {
      export interface Entity {
        at: string;

        kind: 'OPENED' | 'REOPENED' | 'SNOOZED' | 'IGNORED' | 'RESOLVED';

        occurrence: number;

        cause?: 'NEW_MEMBER' | 'WORSE_SEVERITY' | 'SNOOZE_ENDED' | 'STILL_PRESENT' | 'PERSON' | null;

        ignoreReason?: 'ACCEPTED_RISK' | 'FALSE_POSITIVE' | 'NOT_RELEVANT' | 'OTHER' | null;

        resolution?: 'AUTO' | 'PERSON' | 'NO_LONGER_APPLICABLE' | null;

        snoozedUntil?: string | null;

        snoozeReason?: 'FIX_IN_PROGRESS' | 'PLANNED' | 'WAITING_ON_SOMEONE' | 'OTHER' | null;

        /**
         * Set when a person made the change.
         */
        userId?: string | null;
      }

      export interface Pagination {
        hasMore: boolean;

        nextCursor?: string | null;
      }
    }

    /**
     * How to understand and fix this type of issue. Null for a type without a guide.
     */
    export interface Guide {
      actions: Array<Guide.Action>;

      explanation: string;

      howToFix: string;
    }

    export namespace Guide {
      export interface Action {
        id: string;

        label: string;

        /**
         * The dashboard page where the fix is made.
         */
        path: string;
      }
    }
  }

  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  export interface Triage {
    at: string;

    userId: string;

    ignoreReason?: 'ACCEPTED_RISK' | 'FALSE_POSITIVE' | 'NOT_RELEVANT' | 'OTHER' | null;

    note?: string | null;

    snoozedUntil?: string | null;

    snoozeReason?: 'FIX_IN_PROGRESS' | 'PLANNED' | 'WAITING_ON_SOMEONE' | 'OTHER' | null;
  }
}

export interface IssueHistoryResponse {
  /**
   * Changes to the issue, newest first, 25 a page.
   */
  entities: Array<IssueHistoryResponse.Entity>;

  pagination: IssueHistoryResponse.Pagination;
}

export namespace IssueHistoryResponse {
  export interface Entity {
    at: string;

    kind: 'OPENED' | 'REOPENED' | 'SNOOZED' | 'IGNORED' | 'RESOLVED';

    occurrence: number;

    cause?: 'NEW_MEMBER' | 'WORSE_SEVERITY' | 'SNOOZE_ENDED' | 'STILL_PRESENT' | 'PERSON' | null;

    ignoreReason?: 'ACCEPTED_RISK' | 'FALSE_POSITIVE' | 'NOT_RELEVANT' | 'OTHER' | null;

    resolution?: 'AUTO' | 'PERSON' | 'NO_LONGER_APPLICABLE' | null;

    snoozedUntil?: string | null;

    snoozeReason?: 'FIX_IN_PROGRESS' | 'PLANNED' | 'WAITING_ON_SOMEONE' | 'OTHER' | null;

    /**
     * Set when a person made the change.
     */
    userId?: string | null;
  }

  export interface Pagination {
    hasMore: boolean;

    nextCursor?: string | null;
  }
}

export interface IssueSnoozeResponse {
  id: string;

  /**
   * The grouped findings under this issue, such as hosts, vendors, or event names.
   */
  affectedMemberKeys: Array<string>;

  /**
   * The product area the issue belongs to.
   */
  area:
    | 'CONSENT'
    | 'WEB_SCANNER'
    | 'DESTINATIONS'
    | 'SOURCES'
    | 'DATA_GOVERNANCE'
    | 'ANALYTICS'
    | 'SETUP'
    | 'ACCOUNT';

  /**
   * The check missed its expected run, so the issue may be out of date.
   */
  checkDelayed: boolean;

  /**
   * A newer check has started and not finished.
   */
  checkPending: boolean;

  /**
   * The issue type: the check that found it.
   */
  detector: string;

  /**
   * Counts, flags, and categories the check recorded. Never event payloads.
   */
  facts: { [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown } };

  firstSeenAt: string;

  /**
   * Why the issue matters.
   */
  impact: string;

  /**
   * When the issue last opened, changed severity, or gained affected members.
   */
  lastMaterialChangeAt: string;

  /**
   * Starts at 1 and goes up each time the problem returns after a verified fix.
   */
  occurrence: number;

  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';

  state: 'OPEN' | 'SNOOZED' | 'RESOLVED' | 'IGNORED';

  /**
   * The id of the checked item.
   */
  subjectId: string;

  /**
   * What was checked, such as a web scanner or a destination.
   */
  subjectKind: string;

  title: string;

  lastCheckedAt?: string | null;

  /**
   * How a resolved issue was resolved: `AUTO` when a later check proved the problem
   * gone, `PERSON` when someone marked it fixed, `NO_LONGER_APPLICABLE` when the
   * checked item was disabled or deleted.
   */
  resolution?: 'AUTO' | 'PERSON' | 'NO_LONGER_APPLICABLE' | null;

  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  triage?: IssueSnoozeResponse.Triage | null;
}

export namespace IssueSnoozeResponse {
  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  export interface Triage {
    at: string;

    userId: string;

    ignoreReason?: 'ACCEPTED_RISK' | 'FALSE_POSITIVE' | 'NOT_RELEVANT' | 'OTHER' | null;

    note?: string | null;

    snoozedUntil?: string | null;

    snoozeReason?: 'FIX_IN_PROGRESS' | 'PLANNED' | 'WAITING_ON_SOMEONE' | 'OTHER' | null;
  }
}

export interface IssueIgnoreResponse {
  id: string;

  /**
   * The grouped findings under this issue, such as hosts, vendors, or event names.
   */
  affectedMemberKeys: Array<string>;

  /**
   * The product area the issue belongs to.
   */
  area:
    | 'CONSENT'
    | 'WEB_SCANNER'
    | 'DESTINATIONS'
    | 'SOURCES'
    | 'DATA_GOVERNANCE'
    | 'ANALYTICS'
    | 'SETUP'
    | 'ACCOUNT';

  /**
   * The check missed its expected run, so the issue may be out of date.
   */
  checkDelayed: boolean;

  /**
   * A newer check has started and not finished.
   */
  checkPending: boolean;

  /**
   * The issue type: the check that found it.
   */
  detector: string;

  /**
   * Counts, flags, and categories the check recorded. Never event payloads.
   */
  facts: { [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown } };

  firstSeenAt: string;

  /**
   * Why the issue matters.
   */
  impact: string;

  /**
   * When the issue last opened, changed severity, or gained affected members.
   */
  lastMaterialChangeAt: string;

  /**
   * Starts at 1 and goes up each time the problem returns after a verified fix.
   */
  occurrence: number;

  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';

  state: 'OPEN' | 'SNOOZED' | 'RESOLVED' | 'IGNORED';

  /**
   * The id of the checked item.
   */
  subjectId: string;

  /**
   * What was checked, such as a web scanner or a destination.
   */
  subjectKind: string;

  title: string;

  lastCheckedAt?: string | null;

  /**
   * How a resolved issue was resolved: `AUTO` when a later check proved the problem
   * gone, `PERSON` when someone marked it fixed, `NO_LONGER_APPLICABLE` when the
   * checked item was disabled or deleted.
   */
  resolution?: 'AUTO' | 'PERSON' | 'NO_LONGER_APPLICABLE' | null;

  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  triage?: IssueIgnoreResponse.Triage | null;
}

export namespace IssueIgnoreResponse {
  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  export interface Triage {
    at: string;

    userId: string;

    ignoreReason?: 'ACCEPTED_RISK' | 'FALSE_POSITIVE' | 'NOT_RELEVANT' | 'OTHER' | null;

    note?: string | null;

    snoozedUntil?: string | null;

    snoozeReason?: 'FIX_IN_PROGRESS' | 'PLANNED' | 'WAITING_ON_SOMEONE' | 'OTHER' | null;
  }
}

export interface IssueResolveResponse {
  id: string;

  /**
   * The grouped findings under this issue, such as hosts, vendors, or event names.
   */
  affectedMemberKeys: Array<string>;

  /**
   * The product area the issue belongs to.
   */
  area:
    | 'CONSENT'
    | 'WEB_SCANNER'
    | 'DESTINATIONS'
    | 'SOURCES'
    | 'DATA_GOVERNANCE'
    | 'ANALYTICS'
    | 'SETUP'
    | 'ACCOUNT';

  /**
   * The check missed its expected run, so the issue may be out of date.
   */
  checkDelayed: boolean;

  /**
   * A newer check has started and not finished.
   */
  checkPending: boolean;

  /**
   * The issue type: the check that found it.
   */
  detector: string;

  /**
   * Counts, flags, and categories the check recorded. Never event payloads.
   */
  facts: { [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown } };

  firstSeenAt: string;

  /**
   * Why the issue matters.
   */
  impact: string;

  /**
   * When the issue last opened, changed severity, or gained affected members.
   */
  lastMaterialChangeAt: string;

  /**
   * Starts at 1 and goes up each time the problem returns after a verified fix.
   */
  occurrence: number;

  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';

  state: 'OPEN' | 'SNOOZED' | 'RESOLVED' | 'IGNORED';

  /**
   * The id of the checked item.
   */
  subjectId: string;

  /**
   * What was checked, such as a web scanner or a destination.
   */
  subjectKind: string;

  title: string;

  lastCheckedAt?: string | null;

  /**
   * How a resolved issue was resolved: `AUTO` when a later check proved the problem
   * gone, `PERSON` when someone marked it fixed, `NO_LONGER_APPLICABLE` when the
   * checked item was disabled or deleted.
   */
  resolution?: 'AUTO' | 'PERSON' | 'NO_LONGER_APPLICABLE' | null;

  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  triage?: IssueResolveResponse.Triage | null;
}

export namespace IssueResolveResponse {
  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  export interface Triage {
    at: string;

    userId: string;

    ignoreReason?: 'ACCEPTED_RISK' | 'FALSE_POSITIVE' | 'NOT_RELEVANT' | 'OTHER' | null;

    note?: string | null;

    snoozedUntil?: string | null;

    snoozeReason?: 'FIX_IN_PROGRESS' | 'PLANNED' | 'WAITING_ON_SOMEONE' | 'OTHER' | null;
  }
}

export interface IssueReopenResponse {
  id: string;

  /**
   * The grouped findings under this issue, such as hosts, vendors, or event names.
   */
  affectedMemberKeys: Array<string>;

  /**
   * The product area the issue belongs to.
   */
  area:
    | 'CONSENT'
    | 'WEB_SCANNER'
    | 'DESTINATIONS'
    | 'SOURCES'
    | 'DATA_GOVERNANCE'
    | 'ANALYTICS'
    | 'SETUP'
    | 'ACCOUNT';

  /**
   * The check missed its expected run, so the issue may be out of date.
   */
  checkDelayed: boolean;

  /**
   * A newer check has started and not finished.
   */
  checkPending: boolean;

  /**
   * The issue type: the check that found it.
   */
  detector: string;

  /**
   * Counts, flags, and categories the check recorded. Never event payloads.
   */
  facts: { [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown } };

  firstSeenAt: string;

  /**
   * Why the issue matters.
   */
  impact: string;

  /**
   * When the issue last opened, changed severity, or gained affected members.
   */
  lastMaterialChangeAt: string;

  /**
   * Starts at 1 and goes up each time the problem returns after a verified fix.
   */
  occurrence: number;

  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';

  state: 'OPEN' | 'SNOOZED' | 'RESOLVED' | 'IGNORED';

  /**
   * The id of the checked item.
   */
  subjectId: string;

  /**
   * What was checked, such as a web scanner or a destination.
   */
  subjectKind: string;

  title: string;

  lastCheckedAt?: string | null;

  /**
   * How a resolved issue was resolved: `AUTO` when a later check proved the problem
   * gone, `PERSON` when someone marked it fixed, `NO_LONGER_APPLICABLE` when the
   * checked item was disabled or deleted.
   */
  resolution?: 'AUTO' | 'PERSON' | 'NO_LONGER_APPLICABLE' | null;

  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  triage?: IssueReopenResponse.Triage | null;
}

export namespace IssueReopenResponse {
  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  export interface Triage {
    at: string;

    userId: string;

    ignoreReason?: 'ACCEPTED_RISK' | 'FALSE_POSITIVE' | 'NOT_RELEVANT' | 'OTHER' | null;

    note?: string | null;

    snoozedUntil?: string | null;

    snoozeReason?: 'FIX_IN_PROGRESS' | 'PLANNED' | 'WAITING_ON_SOMEONE' | 'OTHER' | null;
  }
}

export interface IssueAddVendorToCmpResponse {
  id: string;

  /**
   * The grouped findings under this issue, such as hosts, vendors, or event names.
   */
  affectedMemberKeys: Array<string>;

  /**
   * The product area the issue belongs to.
   */
  area:
    | 'CONSENT'
    | 'WEB_SCANNER'
    | 'DESTINATIONS'
    | 'SOURCES'
    | 'DATA_GOVERNANCE'
    | 'ANALYTICS'
    | 'SETUP'
    | 'ACCOUNT';

  /**
   * The check missed its expected run, so the issue may be out of date.
   */
  checkDelayed: boolean;

  /**
   * A newer check has started and not finished.
   */
  checkPending: boolean;

  /**
   * The issue type: the check that found it.
   */
  detector: string;

  /**
   * Counts, flags, and categories the check recorded. Never event payloads.
   */
  facts: { [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown } };

  firstSeenAt: string;

  /**
   * Why the issue matters.
   */
  impact: string;

  /**
   * When the issue last opened, changed severity, or gained affected members.
   */
  lastMaterialChangeAt: string;

  /**
   * Starts at 1 and goes up each time the problem returns after a verified fix.
   */
  occurrence: number;

  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';

  state: 'OPEN' | 'SNOOZED' | 'RESOLVED' | 'IGNORED';

  /**
   * The id of the checked item.
   */
  subjectId: string;

  /**
   * What was checked, such as a web scanner or a destination.
   */
  subjectKind: string;

  title: string;

  lastCheckedAt?: string | null;

  /**
   * How a resolved issue was resolved: `AUTO` when a later check proved the problem
   * gone, `PERSON` when someone marked it fixed, `NO_LONGER_APPLICABLE` when the
   * checked item was disabled or deleted.
   */
  resolution?: 'AUTO' | 'PERSON' | 'NO_LONGER_APPLICABLE' | null;

  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  triage?: IssueAddVendorToCmpResponse.Triage | null;
}

export namespace IssueAddVendorToCmpResponse {
  /**
   * What a person recorded when they snoozed, ignored, or resolved the issue.
   */
  export interface Triage {
    at: string;

    userId: string;

    ignoreReason?: 'ACCEPTED_RISK' | 'FALSE_POSITIVE' | 'NOT_RELEVANT' | 'OTHER' | null;

    note?: string | null;

    snoozedUntil?: string | null;

    snoozeReason?: 'FIX_IN_PROGRESS' | 'PLANNED' | 'WAITING_ON_SOMEONE' | 'OTHER' | null;
  }
}

export interface IssueListParams extends CursorParams {
  /**
   * Which queue to list. `OPEN` is the work to do; a snooze that has ended reopens
   * before the list is read.
   */
  state: 'OPEN' | 'SNOOZED' | 'RESOLVED' | 'IGNORED';

  /**
   * Only issues in this product area.
   */
  area?:
    | 'CONSENT'
    | 'WEB_SCANNER'
    | 'DESTINATIONS'
    | 'SOURCES'
    | 'DATA_GOVERNANCE'
    | 'ANALYTICS'
    | 'SETUP'
    | 'ACCOUNT';

  /**
   * Only issues of this severity.
   */
  severity?: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';
}

export interface IssueHistoryParams {
  /**
   * Opaque pagination cursor from pagination.nextCursor in the previous response.
   */
  cursor?: string;
}

export interface IssueSnoozeParams {
  reason: 'FIX_IN_PROGRESS' | 'PLANNED' | 'WAITING_ON_SOMEONE' | 'OTHER';

  /**
   * ISO 8601 time when the issue reopens, up to 180 days ahead. A check that finds
   * new affected members or a worse severity reopens it sooner.
   */
  until: string;

  /**
   * Optional note shown in the issue history, up to 280 characters.
   */
  note?: string;
}

export interface IssueIgnoreParams {
  reason: 'ACCEPTED_RISK' | 'FALSE_POSITIVE' | 'NOT_RELEVANT' | 'OTHER';

  /**
   * Optional note shown in the issue history, up to 280 characters.
   */
  note?: string;
}

export interface IssueResolveParams {
  /**
   * Optional note shown in the issue history, up to 280 characters.
   */
  note?: string;
}

export interface IssueAddVendorToCmpParams {
  /**
   * The `value` of one of the banner's consent categories. The banner is the consent
   * settings whose id is the issue's `subjectId`.
   */
  category: string;

  /**
   * The vendor to add, exactly as it appears in the issue's `affectedMemberKeys`.
   */
  vendor: string;
}

export declare namespace Issues {
  export {
    type IssueListResponse as IssueListResponse,
    type IssueRetrieveResponse as IssueRetrieveResponse,
    type IssueHistoryResponse as IssueHistoryResponse,
    type IssueSnoozeResponse as IssueSnoozeResponse,
    type IssueIgnoreResponse as IssueIgnoreResponse,
    type IssueResolveResponse as IssueResolveResponse,
    type IssueReopenResponse as IssueReopenResponse,
    type IssueAddVendorToCmpResponse as IssueAddVendorToCmpResponse,
    type IssueListResponsesCursor as IssueListResponsesCursor,
    type IssueListParams as IssueListParams,
    type IssueHistoryParams as IssueHistoryParams,
    type IssueSnoozeParams as IssueSnoozeParams,
    type IssueIgnoreParams as IssueIgnoreParams,
    type IssueResolveParams as IssueResolveParams,
    type IssueAddVendorToCmpParams as IssueAddVendorToCmpParams,
  };
}
