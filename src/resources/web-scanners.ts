// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class WebScanners extends APIResource {
  /**
   * List every web scanner for this account. Not paginated — accounts have a small
   * number of scanners in practice, so the response always fits in a single page.
   * Requires API-key scope or current OAuth user permission: webScanner:list
   *
   * @example
   * ```ts
   * const webScanners = await client.webScanners.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<WebScannerListResponse> {
    return this._client.get('/rest/v1/web-scanners', options);
  }

  /**
   * Create a new web scanner for a root domain. Call GET /rest/v1/web-scanners first
   * to check for an existing scanner: each successful request creates a new scanner,
   * even when the root domain is already used. If the response is ambiguous, check
   * the list before retrying to avoid creating a duplicate. A first scan is enqueued
   * automatically after creation on a best-effort basis; the returned entity may not
   * yet reflect asynchronous scan-state changes. `rootDomain` is required; missing,
   * empty, or malformed values are rejected as HTTP 400. Everything else falls back
   * to defaults (`status: Enabled`, `urlLimit: 1000`, `scanSchedule: weekly`, no
   * excluded patterns, no extra seed URLs). Invalid configuration or account limits
   * return HTTP 409. Requires scope: `webScanner:create`. Requires API-key scope or
   * current OAuth user permission: webScanner:create
   *
   * @example
   * ```ts
   * const webScanner = await client.webScanners.create({
   *   rootDomain: 'x',
   * });
   * ```
   */
  create(body: WebScannerCreateParams, options?: RequestOptions): APIPromise<WebScannerCreateResponse> {
    return this._client.post('/rest/v1/web-scanners', { body, ...options });
  }

  /**
   * Find a single web scanner by ID. Requires API-key scope or current OAuth user
   * permission: webScanner:find
   *
   * @example
   * ```ts
   * const webScanner = await client.webScanners.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<WebScannerRetrieveResponse> {
    return this._client.get(path`/rest/v1/web-scanners/${id}`, options);
  }

  /**
   * Partially update a web scanner. Only the fields you send are changed; omitted
   * fields keep their current value. List-valued fields (`excludedPatterns`,
   * `includedUrls`) are replaced wholesale when sent. If `rootDomain` is provided
   * and malformed, the request is rejected as HTTP 400. Use
   * `POST /rest/v1/web-scanners/{id}/trigger` to start a new scan after edits.
   * Requires API-key scope or current OAuth user permission: webScanner:update
   *
   * @example
   * ```ts
   * const webScanner = await client.webScanners.update('id');
   * ```
   */
  update(
    id: string,
    body: WebScannerUpdateParams,
    options?: RequestOptions,
  ): APIPromise<WebScannerUpdateResponse> {
    return this._client.patch(path`/rest/v1/web-scanners/${id}`, { body, ...options });
  }

  /**
   * Delete a web scanner. Associated suppression rules are deleted in the same
   * operation. Requires API-key scope or current OAuth user permission:
   * webScanner:delete
   *
   * @example
   * ```ts
   * const webScanner = await client.webScanners.delete('id');
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<WebScannerDeleteResponse> {
    return this._client.delete(path`/rest/v1/web-scanners/${id}`, options);
  }

  /**
   * Manually kick off a new scan for this web scanner. The request body is empty (or
   * `{}`). A successful response means the request was accepted; because the scan
   * starts asynchronously, the returned entity may still reflect pre-trigger values
   * for fields like `scanStatus` and `lastScanStartedAt`. When the scan finishes,
   * `latestScanFailure` on GET /rest/v1/web-scanners/{id}/summary says whether it
   * failed. The trigger is rate-limited: a 409 is returned if another scan is
   * already in flight, or if this production monitor has `urlLimit >= 5000` and its
   * previous scan completed within the last 10 minutes; the reason is in the
   * response `error` field. Requires API-key scope or current OAuth user permission:
   * webScanner:trigger
   *
   * @example
   * ```ts
   * const response = await client.webScanners.trigger('id');
   * ```
   */
  trigger(id: string, options?: RequestOptions): APIPromise<WebScannerTriggerResponse> {
    return this._client.post(path`/rest/v1/web-scanners/${id}/trigger`, options);
  }

  /**
   * Start a normal full scan with short-lived credentials supplied by your
   * scheduler. Every in-scope page in this scan uses the credentials. Set
   * `scanSchedule` to `manual` when your scheduler should be the only source of
   * scans. Credential values are not returned or included in scan results. Requires
   * API-key scope or current OAuth user permission: webScanner:trigger
   *
   * @example
   * ```ts
   * const response = await client.webScanners.authenticatedScan(
   *   'id',
   *   {
   *     credentials: [
   *       {
   *         location: 'header',
   *         name: 'Authorization',
   *         value: 'Bearer YOUR_TOKEN',
   *       },
   *     ],
   *     expiresInHours: 2,
   *   },
   * );
   * ```
   */
  authenticatedScan(
    id: string,
    body: WebScannerAuthenticatedScanParams,
    options?: RequestOptions,
  ): APIPromise<WebScannerAuthenticatedScanResponse> {
    return this._client.post(path`/rest/v1/web-scanners/${id}/authenticated-scan`, { body, ...options });
  }

  /**
   * Queue an isolated verification capture for one exact in-scope page. This does
   * not update monitor history, inventory counts, or the monitor-wide last-scanned
   * timestamp. Poll the verification-run endpoint with the returned id for terminal
   * evidence. A scanner allows one targeted run at a time; a claim older than 13
   * hours (the 12-hour state-machine execution limit plus a one-hour margin) is
   * considered free. Requires API-key scope or current OAuth user permission:
   * webScanner:trigger
   *
   * @example
   * ```ts
   * const response = await client.webScanners.targetedScan(
   *   'id',
   *   { targetUrl: 'https://example.com/privacy' },
   * );
   * ```
   */
  targetedScan(
    id: string,
    body: WebScannerTargetedScanParams,
    options?: RequestOptions,
  ): APIPromise<WebScannerTargetedScanResponse> {
    return this._client.post(path`/rest/v1/web-scanners/${id}/targeted-scan`, { body, ...options });
  }

  /**
   * Read a UUID-addressed one-page verification run. The run is isolated from normal
   * monitor history and is returned only when it belongs to the requested scanner.
   * Requires API-key scope or current OAuth user permission: webScanner:find
   *
   * @example
   * ```ts
   * const response = await client.webScanners.verificationRun(
   *   'id',
   *   { runId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
   * );
   * ```
   */
  verificationRun(
    id: string,
    query: WebScannerVerificationRunParams,
    options?: RequestOptions,
  ): APIPromise<WebScannerVerificationRunResponse> {
    return this._client.get(path`/rest/v1/web-scanners/${id}/verification-run`, { query, ...options });
  }

  /**
   * List the one-page verification runs recorded for this scanner, newest first,
   * each with its own capture counts. Verification runs are isolated from monitor
   * history and never affect inventory counts or the monitor-wide last-scanned
   * timestamp. Requires API-key scope or current OAuth user permission:
   * webScanner:find
   *
   * @example
   * ```ts
   * const response = await client.webScanners.verificationRuns(
   *   'id',
   * );
   * ```
   */
  verificationRuns(
    id: string,
    query: WebScannerVerificationRunsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WebScannerVerificationRunsResponse> {
    return this._client.get(path`/rest/v1/web-scanners/${id}/verification-runs`, { query, ...options });
  }

  /**
   * List the scan runs recorded for this scanner, newest first, one per UTC day.
   * Pass an entry's `runDate` as `date` to read that run from the summary, findings,
   * cookies, or decision queue. A missing id and an id this credential cannot access
   * return the same 404. Requires API-key scope or current OAuth user permission:
   * webScanner:find
   *
   * @example
   * ```ts
   * const response = await client.webScanners.runs('id');
   * ```
   */
  runs(
    id: string,
    query: WebScannerRunsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WebScannerRunsResponse> {
    return this._client.get(path`/rest/v1/web-scanners/${id}/runs`, { query, ...options });
  }

  /**
   * List the third-party trackers (requests) found on a scan run, with their risk,
   * category, the pages they were seen on, redacted deterministic PII/PHI data-flow
   * metadata, and whether each host is already covered by a CMP consent service.
   * Data-flow findings include only recipient metadata, categories, source
   * locations, safe query/body field names when available, and counts; matched
   * query, body, and pathname values are never returned. Defaults to the latest run;
   * pass `date` (a day listed by `GET /rest/v1/web-scanners/{id}/runs`) to read an
   * earlier run. Documented exception to the cursor-pagination standard: paginates
   * with `limit` and `offset` because each run is an immutable snapshot. A host that
   * is neither covered (`coveredByCmp: false`) nor matched by a suppression rule
   * still needs a triage decision — resolve it by adding the host to a CMP consent
   * service or by creating a suppression rule with
   * `POST /rest/v1/web-scanner-rules`. Use `GET /rest/v1/web-scanners/{id}/summary`
   * for the rolled-up counts. Requires API-key scope or current OAuth user
   * permission: webScanner:find
   *
   * @example
   * ```ts
   * const response = await client.webScanners.findings('id');
   * ```
   */
  findings(
    id: string,
    query: WebScannerFindingsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WebScannerFindingsResponse> {
    return this._client.get(path`/rest/v1/web-scanners/${id}/findings`, { query, ...options });
  }

  /**
   * List the cookies and local-storage entries observed on a scan run. Defaults to
   * the latest run; pass `date` (a day listed by
   * `GET /rest/v1/web-scanners/{id}/runs`) to read an earlier run. Cookies paginate
   * with `limit` and `offset` (a documented exception to the cursor-pagination
   * standard, since each run is an immutable snapshot); local-storage entries are
   * returned in full. A missing id and an id this credential cannot access return
   * the same 404. Requires API-key scope or current OAuth user permission:
   * webScanner:find
   *
   * @example
   * ```ts
   * const response = await client.webScanners.cookies(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  cookies(
    id: string,
    query: WebScannerCookiesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WebScannerCookiesResponse> {
    return this._client.get(path`/rest/v1/web-scanners/${id}/cookies`, { query, ...options });
  }

  /**
   * Compliance summary for a scan run — the rolled-up "what does this site look
   * like, and what still needs a decision" view, assembled server-side so you do not
   * have to page every finding. Includes total host/vendor/cookie counts, captured
   * privacy policies and host coverage, a breakdown by risk and by category,
   * coverage (how many hosts are already covered by a CMP consent service or a
   * suppression rule vs. how many still need a decision), the new/removed host delta
   * versus the previous run, up to 10 highest-risk hosts that still need a decision,
   * the homepage consent check (which third parties were contacted before any
   * choice, after Reject all, and with Global Privacy Control on), and the
   * Content-Security-Policy gap for each first-party hostname. After a consent or
   * CSP fix, trigger a full scan with `POST /rest/v1/web-scanners/{id}/trigger` and
   * read this summary again to confirm it. A null privacyPolicyUrl means that no
   * policy was captured for the hostname. Defaults to the latest run; pass `date` (a
   * day listed by `GET /rest/v1/web-scanners/{id}/runs`) to read an earlier run.
   * Clear a host that needs a decision by adding it to a CMP consent service or
   * creating a suppression rule with `POST /rest/v1/web-scanner-rules`. When the
   * scanner has no completed runs, every count is 0 and `runDate` is null. Requires
   * API-key scope or current OAuth user permission: webScanner:find
   *
   * @example
   * ```ts
   * const response = await client.webScanners.summary('id');
   * ```
   */
  summary(
    id: string,
    query: WebScannerSummaryParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WebScannerSummaryResponse> {
    return this._client.get(path`/rest/v1/web-scanners/${id}/summary`, { query, ...options });
  }

  /**
   * List every normalized host in the selected scan run that is neither covered by a
   * current CMP consent service nor matched by an active suppression rule. A host
   * the run's consent check contacted before any choice, after Reject all, or with
   * Global Privacy Control on is included even when the crawl did not request it,
   * with `consentViolations` naming those states. Results are sorted by risk and
   * hostname. Continue with pagination.nextCursor while preserving runRevision and
   * coverageRevision; changed evidence, including a consent check that finishes
   * mid-read, returns HTTP 400 and requires restarting from the first page.
   * Historical runs are evaluated against current coverage configuration. Requires
   * API-key scope or current OAuth user permission: webScanner:find
   *
   * @example
   * ```ts
   * const response = await client.webScanners.decisionQueue(
   *   'id',
   * );
   * ```
   */
  decisionQueue(
    id: string,
    query: WebScannerDecisionQueueParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WebScannerDecisionQueueResponse> {
    return this._client.get(path`/rest/v1/web-scanners/${id}/decision-queue`, { query, ...options });
  }

  /**
   * Resolve one hostname from a revision-bound Web Scanner decision queue by
   * creating an exact-host suppression rule. The request is bound to the reviewed
   * run, and retrying the same idempotency key returns the recorded outcome without
   * repeating the write. Requires API-key scope or current OAuth user permission:
   * webScanner:update
   *
   * @example
   * ```ts
   * const response =
   *   await client.webScanners.resolveCoverageGap('id', {
   *     coverageRevision: 'x',
   *     hostname: 'x',
   *     idempotencyKey: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     runDate: '2019-12-27T18:11:19.117Z',
   *     runRevision: 'x',
   *     suppression: { reason: 'ignore' },
   *   });
   * ```
   */
  resolveCoverageGap(
    id: string,
    body: WebScannerResolveCoverageGapParams,
    options?: RequestOptions,
  ): APIPromise<WebScannerResolveCoverageGapResponse> {
    return this._client.post(path`/rest/v1/web-scanners/${id}/resolve-coverage-gap`, { body, ...options });
  }
}

export interface WebScannerListResponse {
  entities: Array<WebScannerListResponse.Entity>;
}

export namespace WebScannerListResponse {
  export interface Entity {
    id: string;

    accountId: string;

    rootDomain: string;

    scanSchedule: 'daily' | 'manual' | 'monthly' | 'weekly';

    scanStatus: 'idle' | 'scanning';

    status: 'Disabled' | 'Enabled';

    createdAt?: string | null;

    excludedPatterns?: Array<string> | null;

    includedUrls?: Array<string> | null;

    lastRunCookieCount?: number | null;

    lastRunHighRiskRequestCount?: number | null;

    lastRunRequestCount?: number | null;

    lastRunSuccessUrlCount?: number | null;

    lastScannedAt?: string | null;

    lastScanStartedAt?: string | null;

    name?: string | null;

    nextScheduledScanAt?: string | null;

    updatedAt?: string | null;

    urlLimit?: number | null;
  }
}

export interface WebScannerCreateResponse {
  id: string;

  accountId: string;

  rootDomain: string;

  scanSchedule: 'daily' | 'manual' | 'monthly' | 'weekly';

  scanStatus: 'idle' | 'scanning';

  status: 'Disabled' | 'Enabled';

  createdAt?: string | null;

  excludedPatterns?: Array<string> | null;

  includedUrls?: Array<string> | null;

  lastRunCookieCount?: number | null;

  lastRunHighRiskRequestCount?: number | null;

  lastRunRequestCount?: number | null;

  lastRunSuccessUrlCount?: number | null;

  lastScannedAt?: string | null;

  lastScanStartedAt?: string | null;

  name?: string | null;

  nextScheduledScanAt?: string | null;

  updatedAt?: string | null;

  urlLimit?: number | null;
}

export interface WebScannerRetrieveResponse {
  id: string;

  accountId: string;

  rootDomain: string;

  scanSchedule: 'daily' | 'manual' | 'monthly' | 'weekly';

  scanStatus: 'idle' | 'scanning';

  status: 'Disabled' | 'Enabled';

  createdAt?: string | null;

  excludedPatterns?: Array<string> | null;

  includedUrls?: Array<string> | null;

  lastRunCookieCount?: number | null;

  lastRunHighRiskRequestCount?: number | null;

  lastRunRequestCount?: number | null;

  lastRunSuccessUrlCount?: number | null;

  lastScannedAt?: string | null;

  lastScanStartedAt?: string | null;

  name?: string | null;

  nextScheduledScanAt?: string | null;

  updatedAt?: string | null;

  urlLimit?: number | null;
}

export interface WebScannerUpdateResponse {
  id: string;

  accountId: string;

  rootDomain: string;

  scanSchedule: 'daily' | 'manual' | 'monthly' | 'weekly';

  scanStatus: 'idle' | 'scanning';

  status: 'Disabled' | 'Enabled';

  createdAt?: string | null;

  excludedPatterns?: Array<string> | null;

  includedUrls?: Array<string> | null;

  lastRunCookieCount?: number | null;

  lastRunHighRiskRequestCount?: number | null;

  lastRunRequestCount?: number | null;

  lastRunSuccessUrlCount?: number | null;

  lastScannedAt?: string | null;

  lastScanStartedAt?: string | null;

  name?: string | null;

  nextScheduledScanAt?: string | null;

  updatedAt?: string | null;

  urlLimit?: number | null;
}

export interface WebScannerDeleteResponse {
  /**
   * The id of the web scanner that was deleted.
   */
  id: string;

  /**
   * True when the scanner and its rules were deleted.
   */
  deleted: boolean;
}

export interface WebScannerTriggerResponse {
  id: string;

  accountId: string;

  rootDomain: string;

  scanSchedule: 'daily' | 'manual' | 'monthly' | 'weekly';

  scanStatus: 'idle' | 'scanning';

  status: 'Disabled' | 'Enabled';

  createdAt?: string | null;

  excludedPatterns?: Array<string> | null;

  includedUrls?: Array<string> | null;

  lastRunCookieCount?: number | null;

  lastRunHighRiskRequestCount?: number | null;

  lastRunRequestCount?: number | null;

  lastRunSuccessUrlCount?: number | null;

  lastScannedAt?: string | null;

  lastScanStartedAt?: string | null;

  name?: string | null;

  nextScheduledScanAt?: string | null;

  updatedAt?: string | null;

  urlLimit?: number | null;
}

export interface WebScannerAuthenticatedScanResponse {
  id: string;

  accountId: string;

  rootDomain: string;

  scanSchedule: 'daily' | 'manual' | 'monthly' | 'weekly';

  scanStatus: 'idle' | 'scanning';

  status: 'Disabled' | 'Enabled';

  createdAt?: string | null;

  excludedPatterns?: Array<string> | null;

  includedUrls?: Array<string> | null;

  lastRunCookieCount?: number | null;

  lastRunHighRiskRequestCount?: number | null;

  lastRunRequestCount?: number | null;

  lastRunSuccessUrlCount?: number | null;

  lastScannedAt?: string | null;

  lastScanStartedAt?: string | null;

  name?: string | null;

  nextScheduledScanAt?: string | null;

  updatedAt?: string | null;

  urlLimit?: number | null;
}

export interface WebScannerTargetedScanResponse {
  id: string;

  createdAt: string;

  requestedUrl: string;

  scannerId: string;

  status: 'queued' | 'in_progress' | 'completed' | 'failed';

  cause?: string | null;

  completedAt?: string | null;

  resolvedUrl?: string | null;

  run?: WebScannerTargetedScanResponse.Run | null;
}

export namespace WebScannerTargetedScanResponse {
  export interface Run {
    cookieCount: number;

    localStorageCount: number;

    requestCount: number;

    vendorCount: number;

    metadata?: Run.Metadata | null;

    summary_generated_at?: string | null;
  }

  export namespace Run {
    export interface Metadata {
      failed_urls: Array<Metadata.FailedURL>;

      success_urls: Array<string>;

      excluded_patterns?: Array<string> | null;

      excluded_urls?: Array<string> | null;
    }

    export namespace Metadata {
      export interface FailedURL {
        url: string;

        details?: string | null;

        status_code?: number | null;
      }
    }
  }
}

export interface WebScannerVerificationRunResponse {
  id: string;

  createdAt: string;

  requestedUrl: string;

  scannerId: string;

  status: 'queued' | 'in_progress' | 'completed' | 'failed';

  cause?: string | null;

  completedAt?: string | null;

  resolvedUrl?: string | null;

  run?: WebScannerVerificationRunResponse.Run | null;
}

export namespace WebScannerVerificationRunResponse {
  export interface Run {
    cookieCount: number;

    localStorageCount: number;

    requestCount: number;

    vendorCount: number;

    metadata?: Run.Metadata | null;

    summary_generated_at?: string | null;
  }

  export namespace Run {
    export interface Metadata {
      failed_urls: Array<Metadata.FailedURL>;

      success_urls: Array<string>;

      excluded_patterns?: Array<string> | null;

      excluded_urls?: Array<string> | null;
    }

    export namespace Metadata {
      export interface FailedURL {
        url: string;

        details?: string | null;

        status_code?: number | null;
      }
    }
  }
}

export interface WebScannerVerificationRunsResponse {
  items: Array<WebScannerVerificationRunsResponse.Item>;
}

export namespace WebScannerVerificationRunsResponse {
  export interface Item {
    id: string;

    createdAt: string;

    requestedUrl: string;

    scannerId: string;

    status: 'queued' | 'in_progress' | 'completed' | 'failed';

    cause?: string | null;

    completedAt?: string | null;

    resolvedUrl?: string | null;

    run?: Item.Run | null;
  }

  export namespace Item {
    export interface Run {
      cookieCount: number;

      localStorageCount: number;

      requestCount: number;

      vendorCount: number;

      metadata?: Run.Metadata | null;

      summary_generated_at?: string | null;
    }

    export namespace Run {
      export interface Metadata {
        failed_urls: Array<Metadata.FailedURL>;

        success_urls: Array<string>;

        excluded_patterns?: Array<string> | null;

        excluded_urls?: Array<string> | null;
      }

      export namespace Metadata {
        export interface FailedURL {
          url: string;

          details?: string | null;

          status_code?: number | null;
        }
      }
    }
  }
}

export interface WebScannerRunsResponse {
  entities: Array<WebScannerRunsResponse.Entity>;

  pagination: WebScannerRunsResponse.Pagination;
}

export namespace WebScannerRunsResponse {
  export interface Entity {
    /**
     * When the run was recorded. Pass it as `date` to read that run.
     */
    runDate: string;
  }

  export interface Pagination {
    hasMore: boolean;

    nextCursor?: string | null;
  }
}

export interface WebScannerFindingsResponse {
  /**
   * True when more findings are available beyond the current window.
   */
  hasMore: boolean;

  /**
   * Third-party trackers seen on the run. `coveredByCmp` is true when the host is
   * already mapped to a CMP consent service, and `coveredByCategory` names the
   * consent category of that service (for example `necessary`); `risk` is
   * high/medium/low/unknown. Hosts that are neither covered nor matched by a
   * suppression rule are the ones that need a triage decision — clear them by adding
   * the host to a CMP consent service or creating a suppression rule (POST
   * /rest/v1/web-scanner-rules).
   */
  items: Array<WebScannerFindingsResponse.Item>;

  /**
   * Total number of findings in the run.
   */
  total: number;
}

export namespace WebScannerFindingsResponse {
  export interface Item {
    coveredByCmp: boolean;

    hostname: string;

    seenOn: Array<string>;

    types: Array<
      | 'audio'
      | 'beacon'
      | 'document'
      | 'eventsource'
      | 'fedcm'
      | 'fetch'
      | 'font'
      | 'image'
      | 'manifest'
      | 'media'
      | 'other'
      | 'ping'
      | 'prefetch'
      | 'script'
      | 'stylesheet'
      | 'texttrack'
      | 'video'
      | 'websocket'
      | 'xhr'
    >;

    urls: Array<string>;

    category?: string | null;

    cookies?: Array<Item.Cookie> | null;

    coveredByCategory?: string | null;

    coveredByVendorLabel?: string | null;

    dataFlow?: Item.DataFlow | null;

    displayName?: string | null;

    privacyKeywords?: Array<string> | null;

    risk?: string | null;
  }

  export namespace Item {
    export interface Cookie {
      name: string;

      domain?: string | null;

      path?: string | null;

      value?: string | null;
    }

    export interface DataFlow {
      categories: Array<
        | 'credit_card'
        | 'date_of_birth'
        | 'diagnosis'
        | 'email'
        | 'health_condition'
        | 'health_plan_id'
        | 'ip_address'
        | 'medical_record_number'
        | 'medication'
        | 'phone'
        | 'ssn'
      >;

      recipient: DataFlow.Recipient;

      requestCount: number;

      signals: Array<DataFlow.Signal>;
    }

    export namespace DataFlow {
      export interface Recipient {
        hostname: string;

        category?: string | null;

        displayName?: string | null;

        risk?: string | null;
      }

      export interface Signal {
        category:
          | 'credit_card'
          | 'date_of_birth'
          | 'diagnosis'
          | 'email'
          | 'health_condition'
          | 'health_plan_id'
          | 'ip_address'
          | 'medical_record_number'
          | 'medication'
          | 'phone'
          | 'ssn';

        source: 'query_parameter' | 'request_body' | 'url_path';

        encoding?: string | null;

        field?: string | null;
      }
    }
  }
}

export interface WebScannerCookiesResponse {
  /**
   * Cookies observed on the run, paginated by `limit`/`offset`.
   */
  cookies: Array<WebScannerCookiesResponse.Cookie>;

  /**
   * True when more cookies are available beyond the current window.
   */
  hasMore: boolean;

  /**
   * Local-storage entries observed on the run. Returned in full (not paginated).
   */
  localStorage: Array<WebScannerCookiesResponse.LocalStorage>;

  totalCookies: number;

  totalLocalStorage: number;
}

export namespace WebScannerCookiesResponse {
  export interface Cookie {
    name: string;

    domain?: string | null;

    path?: string | null;

    value?: string | null;
  }

  export interface LocalStorage {
    name: string;

    value?: string | null;
  }
}

export interface WebScannerSummaryResponse {
  byCategory: Array<WebScannerSummaryResponse.ByCategory>;

  cookieCount: number;

  countsByRisk: WebScannerSummaryResponse.CountsByRisk;

  coverage: WebScannerSummaryResponse.Coverage;

  /**
   * Content-Security-Policy result for each crawled first-party hostname, most
   * serious gap first.
   */
  csp: Array<WebScannerSummaryResponse.Csp>;

  hostCount: number;

  localStorageCount: number;

  /**
   * Distinct privacy policies captured for first-party hostnames in the selected
   * scan run, including the bounded visible policy text.
   */
  privacyPolicies: Array<WebScannerSummaryResponse.PrivacyPolicy>;

  privacyPolicyCount: number;

  /**
   * Every successfully crawled first-party hostname and its captured privacy policy
   * URL. A null privacyPolicyUrl means no policy was captured for that hostname.
   */
  privacyPolicyHosts: Array<WebScannerSummaryResponse.PrivacyPolicyHost>;

  rootDomain: string;

  scannerId: string;

  scanStatus: 'idle' | 'scanning';

  /**
   * Up to 10 hosts that still need a decision (neither CMP-covered nor suppressed),
   * highest risk first. Clear each by adding the host to a CMP consent service or
   * creating a suppression rule (POST /rest/v1/web-scanner-rules) with the reason
   * that explains why it is allowed (baa, internal, approved, compliant, firstParty,
   * ignore).
   */
  topUncoveredHosts: Array<WebScannerSummaryResponse.TopUncoveredHost>;

  vendorCount: number;

  /**
   * Automated accessibility (WCAG 2.1/2.2 A + AA) rollup for the run: `score` is a
   * 0-100 site score (mean of per-page scores; higher is better), with distinct
   * rule-violation `countsByImpact` and the most frequently violated rules in
   * `topViolations` (each with the number of pages it appears on). Covers only the
   * machine-detectable subset of WCAG (~30-40%) — a high score is not a
   * certification of full conformance; manual audit is still required. Null when the
   * run audited no pages.
   */
  accessibility?: WebScannerSummaryResponse.Accessibility | null;

  /**
   * Consent check for this run: the homepage loaded before any choice, after Reject
   * all, after Accept all, and with Global Privacy Control on. Null when the run had
   * no consent check.
   */
  consentProbe?: WebScannerSummaryResponse.ConsentProbe | null;

  coverageRevision?: string | null;

  delta?: WebScannerSummaryResponse.Delta | null;

  /**
   * The scanner's latest finished scan attempt when it failed, whatever `date`
   * selects. A failed attempt keeps the earlier run's report, so check this before
   * reading the counts as current. Null while scanning, when the latest attempt
   * succeeded, or when evidence is unavailable.
   */
  latestScanFailure?: WebScannerSummaryResponse.LatestScanFailure | null;

  runDate?: string | null;

  runRevision?: string | null;

  /**
   * Pages the run crawled successfully. 0 means the run captured no pages, so zero
   * hosts is not a clean result. Null when there is no run or no crawl record for
   * it.
   */
  successUrlCount?: number | null;
}

export namespace WebScannerSummaryResponse {
  export interface ByCategory {
    category: string;

    hostCount: number;
  }

  export interface CountsByRisk {
    high: number;

    low: number;

    medium: number;

    unknown: number;
  }

  export interface Coverage {
    coveragePercent: number;

    coveredHostCount: number;

    needsDecisionHostCount: number;

    totalHostCount: number;
  }

  export interface Csp {
    /**
     * Third-party domains contacted from this hostname that the policy does not allow.
     */
    domainsNotInCsp: Array<string>;

    /**
     * Whether pages on this hostname sent a Content-Security-Policy.
     */
    hasCsp: boolean;

    /**
     * A crawled first-party hostname.
     */
    hostname: string;

    /**
     * The most serious policy gap, graded the same way as the dashboard and PDF
     * report. Null when the policy allows every third-party domain the scan observed.
     */
    gap?: 'no_policy' | 'missing_script_src' | 'missing_connect_src' | 'unallowed_domains' | null;
  }

  export interface PrivacyPolicy {
    hostnames: Array<string>;

    text: string;

    url: string;
  }

  export interface PrivacyPolicyHost {
    hostname: string;

    privacyPolicyUrl?: string | null;
  }

  export interface TopUncoveredHost {
    coveredByCmp: boolean;

    hostname: string;

    seenOn: Array<string>;

    types: Array<
      | 'audio'
      | 'beacon'
      | 'document'
      | 'eventsource'
      | 'fedcm'
      | 'fetch'
      | 'font'
      | 'image'
      | 'manifest'
      | 'media'
      | 'other'
      | 'ping'
      | 'prefetch'
      | 'script'
      | 'stylesheet'
      | 'texttrack'
      | 'video'
      | 'websocket'
      | 'xhr'
    >;

    urls: Array<string>;

    category?: string | null;

    cookies?: Array<TopUncoveredHost.Cookie> | null;

    coveredByCategory?: string | null;

    coveredByVendorLabel?: string | null;

    dataFlow?: TopUncoveredHost.DataFlow | null;

    displayName?: string | null;

    privacyKeywords?: Array<string> | null;

    risk?: string | null;
  }

  export namespace TopUncoveredHost {
    export interface Cookie {
      name: string;

      domain?: string | null;

      path?: string | null;

      value?: string | null;
    }

    export interface DataFlow {
      categories: Array<
        | 'credit_card'
        | 'date_of_birth'
        | 'diagnosis'
        | 'email'
        | 'health_condition'
        | 'health_plan_id'
        | 'ip_address'
        | 'medical_record_number'
        | 'medication'
        | 'phone'
        | 'ssn'
      >;

      recipient: DataFlow.Recipient;

      requestCount: number;

      signals: Array<DataFlow.Signal>;
    }

    export namespace DataFlow {
      export interface Recipient {
        hostname: string;

        category?: string | null;

        displayName?: string | null;

        risk?: string | null;
      }

      export interface Signal {
        category:
          | 'credit_card'
          | 'date_of_birth'
          | 'diagnosis'
          | 'email'
          | 'health_condition'
          | 'health_plan_id'
          | 'ip_address'
          | 'medical_record_number'
          | 'medication'
          | 'phone'
          | 'ssn';

        source: 'query_parameter' | 'request_body' | 'url_path';

        encoding?: string | null;

        field?: string | null;
      }
    }
  }

  /**
   * Automated accessibility (WCAG 2.1/2.2 A + AA) rollup for the run: `score` is a
   * 0-100 site score (mean of per-page scores; higher is better), with distinct
   * rule-violation `countsByImpact` and the most frequently violated rules in
   * `topViolations` (each with the number of pages it appears on). Covers only the
   * machine-detectable subset of WCAG (~30-40%) — a high score is not a
   * certification of full conformance; manual audit is still required. Null when the
   * run audited no pages.
   */
  export interface Accessibility {
    countsByImpact: Accessibility.CountsByImpact;

    engine: string;

    pagesEvaluated: number;

    score: number;

    topViolations: Array<Accessibility.TopViolation>;

    totalNodes: number;

    totalViolations: number;
  }

  export namespace Accessibility {
    export interface CountsByImpact {
      critical: number;

      minor: number;

      moderate: number;

      serious: number;
    }

    export interface TopViolation {
      id: string;

      help: string;

      helpUrl: string;

      nodeCount: number;

      pageCount: number;

      pages: Array<string>;

      sampleNodes: Array<TopViolation.SampleNode>;

      wcagTags: Array<string>;

      impact?: string | null;
    }

    export namespace TopViolation {
      export interface SampleNode {
        html: string;

        target: Array<string>;

        failureSummary?: string | null;
      }
    }
  }

  /**
   * Consent check for this run: the homepage loaded before any choice, after Reject
   * all, after Accept all, and with Global Privacy Control on. Null when the run had
   * no consent check.
   */
  export interface ConsentProbe {
    /**
     * Hosts contacted in a state where the visitor had not agreed. Empty when none
     * were observed. The Ours Privacy consent script host is never listed, since the
     * banner needs it; other contacted hosts may still be strictly necessary.
     */
    findings: Array<ConsentProbe.Finding>;

    /**
     * The page loaded in each consent state.
     */
    requestedUrl: string;

    /**
     * What each state captured. Empty until the check finishes.
     */
    states: Array<ConsentProbe.State>;

    /**
     * ours_consent_not_installed means the page has no Ours Privacy Consent
     * Management, so the Reject all and Accept all states could not be driven; the
     * baseline and gpc states are still captured. A failed check, or one where Ours
     * Consent is not installed, is never a clean result.
     */
    status: 'queued' | 'in_progress' | 'completed' | 'ours_consent_not_installed' | 'failed';

    /**
     * Why the check failed, or why Reject all and Accept all could not be tested.
     */
    cause?: string | null;

    completedAt?: string | null;
  }

  export namespace ConsentProbe {
    export interface Finding {
      hostnames: Array<string>;

      /**
       * tracker_before_consent: contacted before any choice; reject_not_honored:
       * contacted after Reject all; gpc_not_honored: contacted with Global Privacy
       * Control on.
       */
      kind: 'tracker_before_consent' | 'reject_not_honored' | 'gpc_not_honored';
    }

    export interface State {
      outcome: 'completed' | 'ours_consent_not_installed' | 'failed';

      /**
       * baseline is before any consent choice; reject_all and accept_all follow the
       * matching banner choice; gpc loads with Global Privacy Control on.
       */
      state: 'baseline' | 'reject_all' | 'accept_all' | 'gpc';

      cause?: string | null;

      cookieNames?: Array<string> | null;

      /**
       * Third-party hosts contacted in this state.
       */
      requestHostnames?: Array<string> | null;

      storageKeys?: Array<string> | null;
    }
  }

  export interface Delta {
    newHostCount: number;

    removedHostCount: number;
  }

  /**
   * The scanner's latest finished scan attempt when it failed, whatever `date`
   * selects. A failed attempt keeps the earlier run's report, so check this before
   * reading the counts as current. Null while scanning, when the latest attempt
   * succeeded, or when evidence is unavailable.
   */
  export interface LatestScanFailure {
    /**
     * How many pages failed to load in this attempt.
     */
    failedUrlCount: number;

    /**
     * The first 10 pages that failed to load, with the HTTP status when one was
     * returned.
     */
    failedUrls: Array<LatestScanFailure.FailedURL>;

    startedAt: string;

    completedAt?: string | null;
  }

  export namespace LatestScanFailure {
    export interface FailedURL {
      url: string;

      details?: string | null;

      status_code?: number | null;
    }
  }
}

export interface WebScannerDecisionQueueResponse {
  entities: Array<WebScannerDecisionQueueResponse.Entity>;

  pagination: WebScannerDecisionQueueResponse.Pagination;

  scannerId: string;

  total: number;

  coverageRevision?: string | null;

  runDate?: string | null;

  runRevision?: string | null;
}

export namespace WebScannerDecisionQueueResponse {
  export interface Entity {
    /**
     * Consent states in which this host was contacted although the visitor had not
     * agreed. Empty when none. A host can be listed from the consent check alone,
     * without crawl evidence; cover it in the consent banner or add a rule to clear
     * it, the same as any other row.
     */
    consentViolations: Array<'tracker_before_consent' | 'reject_not_honored' | 'gpc_not_honored'>;

    hostname: string;

    seenOn: Array<string>;

    category?: string | null;

    dataFlow?: Entity.DataFlow | null;

    displayName?: string | null;

    risk?: string | null;
  }

  export namespace Entity {
    export interface DataFlow {
      categories: Array<
        | 'credit_card'
        | 'date_of_birth'
        | 'diagnosis'
        | 'email'
        | 'health_condition'
        | 'health_plan_id'
        | 'ip_address'
        | 'medical_record_number'
        | 'medication'
        | 'phone'
        | 'ssn'
      >;

      recipient: DataFlow.Recipient;

      requestCount: number;

      signals: Array<DataFlow.Signal>;
    }

    export namespace DataFlow {
      export interface Recipient {
        hostname: string;

        category?: string | null;

        displayName?: string | null;

        risk?: string | null;
      }

      export interface Signal {
        category:
          | 'credit_card'
          | 'date_of_birth'
          | 'diagnosis'
          | 'email'
          | 'health_condition'
          | 'health_plan_id'
          | 'ip_address'
          | 'medical_record_number'
          | 'medication'
          | 'phone'
          | 'ssn';

        source: 'query_parameter' | 'request_body' | 'url_path';

        encoding?: string | null;

        field?: string | null;
      }
    }
  }

  export interface Pagination {
    hasMore: boolean;

    nextCursor?: string | null;
  }
}

export interface WebScannerResolveCoverageGapResponse {
  committedCoverageRevision: string;

  coverageSource: 'cmp' | 'suppression';

  effectState: 'preexisting_coverage' | 'suppression_active';

  hostname: string;

  status: 'already_resolved' | 'applied' | 'replayed';

  coveredByVendorLabel?: string | null;

  suppressionRuleId?: string | null;
}

export interface WebScannerCreateParams {
  /**
   * Root domain to crawl (e.g. `example.com`). Required on create. Missing or empty
   * values fail request validation as HTTP 400. Present-but-malformed values are
   * rejected as HTTP 400 with the validation reason in `details`.
   */
  rootDomain: string;

  /**
   * URL glob patterns to skip during crawl. Max 100 entries.
   */
  excludedPatterns?: Array<string> | null;

  /**
   * Additional seed URLs to include as crawl entry points. Each must be an http(s)
   * URL. Max 100 entries.
   */
  includedUrls?: Array<string> | null;

  /**
   * Optional display name for this web scanner.
   */
  name?: string | null;

  /**
   * How often the scanner crawls this monitor on its own: `daily`, `weekly`,
   * `monthly`, or `manual` to disable scheduled crawls and only run on demand.
   * Defaults to `weekly`. Cadences advance on UTC calendar days from the last
   * completed scan.
   */
  scanSchedule?: 'daily' | 'manual' | 'monthly' | 'weekly';

  /**
   * Whether this web scanner is enabled. Defaults to `Enabled`.
   */
  status?: 'Disabled' | 'Enabled';

  /**
   * Maximum URLs to crawl per scan (1–20,000). Defaults to 1,000 when omitted.
   */
  urlLimit?: number | null;
}

export interface WebScannerUpdateParams {
  excludedPatterns?: Array<string> | null;

  includedUrls?: Array<string> | null;

  name?: string | null;

  /**
   * Replace the scanner root domain. When provided, malformed values are rejected as
   * HTTP 400 with the validation reason in `details`.
   */
  rootDomain?: string | null;

  /**
   * How often the scanner crawls this monitor on its own: `daily`, `weekly`,
   * `monthly`, or `manual` to disable scheduled crawls and only run on demand.
   * Defaults to `weekly`. Cadences advance on UTC calendar days from the last
   * completed scan. Omit to leave the current cadence unchanged.
   */
  scanSchedule?: 'daily' | 'manual' | 'monthly' | 'weekly';

  status?: 'Disabled' | 'Enabled';

  urlLimit?: number | null;
}

export interface WebScannerAuthenticatedScanParams {
  /**
   * Short-lived credentials for this scan. Their values are not returned in API
   * responses or captured in scan results.
   */
  credentials: Array<WebScannerAuthenticatedScanParams.Credential>;

  /**
   * Whole-hour validity window for these credentials. Send a fresh credential for
   * every externally scheduled scan.
   */
  expiresInHours: number;
}

export namespace WebScannerAuthenticatedScanParams {
  export interface Credential {
    /**
     * Where to place the credential for first-party crawl requests. Header credentials
     * are not sent to third-party requests.
     */
    location: 'header' | 'cookie';

    /**
     * HTTP header or cookie name. Use `Authorization` for a bearer-style header.
     */
    name: string;

    /**
     * Complete credential value, including any required prefix such as `Bearer `.
     */
    value: string;
  }
}

export interface WebScannerTargetedScanParams {
  /**
   * Exact in-scope HTTP(S) page URL to verify. Fragments are removed; query
   * parameters are retained.
   */
  targetUrl: string;
}

export interface WebScannerVerificationRunParams {
  /**
   * Verification run UUID returned by the targeted scan command.
   */
  runId: string;
}

export interface WebScannerVerificationRunsParams {
  /**
   * How many runs to read, newest first. Defaults to 20, capped at 50.
   */
  limit?: number;
}

export interface WebScannerRunsParams {
  /**
   * Opaque pagination cursor from pagination.nextCursor in the previous response. Do
   * not decode or modify it. Malformed cursors return 400 Bad Request.
   */
  cursor?: string;

  /**
   * Maximum number of items to return. Defaults to 25; values below 1 are clamped to
   * 1 and values above 100 are clamped to 100.
   */
  limit?: number | null;
}

export interface WebScannerFindingsParams {
  /**
   * Which scan run to read: a day (`2026-05-15`) or an ISO-8601 timestamp, of which
   * only the UTC day is used. A day with no run returns 400; list run days with
   * `GET /rest/v1/web-scanners/{id}/runs`. Defaults to the most recent run when
   * omitted.
   */
  date?: string;

  /**
   * Maximum number of findings to return. Defaults to 25; must be between 1 and 100.
   */
  limit?: number;

  /**
   * Skip this many findings before returning. Use with `limit` for load-more paging.
   */
  offset?: number | null;
}

export interface WebScannerCookiesParams {
  /**
   * Which scan run to read: a day (`2026-05-15`) or an ISO-8601 timestamp, of which
   * only the UTC day is used. A day with no run returns 400; list run days with
   * `GET /rest/v1/web-scanners/{id}/runs`. Defaults to the most recent run when
   * omitted.
   */
  date?: string;

  /**
   * Maximum number of cookies to return, from 1 to 100. Defaults to 25.
   */
  limit?: number;

  /**
   * Skip this many cookies before returning. Use with `limit` for load-more paging.
   */
  offset?: number | null;
}

export interface WebScannerSummaryParams {
  coverageRevision?: string;

  /**
   * Which scan run to read: a day (`2026-05-15`) or an ISO-8601 timestamp, of which
   * only the UTC day is used. A day with no run returns 400; list run days with
   * `GET /rest/v1/web-scanners/{id}/runs`. Defaults to the most recent run when
   * omitted.
   */
  date?: string;

  runRevision?: string;
}

export interface WebScannerDecisionQueueParams {
  coverageRevision?: string;

  /**
   * Opaque pagination cursor from pagination.nextCursor in the previous response. Do
   * not decode or modify it. Malformed cursors return 400 Bad Request.
   */
  cursor?: string;

  /**
   * Which scan run to read: a day (`2026-05-15`) or an ISO-8601 timestamp, of which
   * only the UTC day is used. A day with no run returns 400; list run days with
   * `GET /rest/v1/web-scanners/{id}/runs`. Defaults to the most recent run when
   * omitted.
   */
  date?: string;

  /**
   * Maximum number of items to return. Defaults to 25; values below 1 are clamped to
   * 1 and values above 100 are clamped to 100.
   */
  limit?: number | null;

  runRevision?: string;
}

export interface WebScannerResolveCoverageGapParams {
  coverageRevision: string;

  hostname: string;

  idempotencyKey: string;

  runDate: string;

  runRevision: string;

  suppression: WebScannerResolveCoverageGapParams.Suppression;
}

export namespace WebScannerResolveCoverageGapParams {
  export interface Suppression {
    reason: 'ignore' | 'baa' | 'internal' | 'approved' | 'compliant' | 'firstParty' | 'other';

    notes?: string | null;
  }
}

export declare namespace WebScanners {
  export {
    type WebScannerListResponse as WebScannerListResponse,
    type WebScannerCreateResponse as WebScannerCreateResponse,
    type WebScannerRetrieveResponse as WebScannerRetrieveResponse,
    type WebScannerUpdateResponse as WebScannerUpdateResponse,
    type WebScannerDeleteResponse as WebScannerDeleteResponse,
    type WebScannerTriggerResponse as WebScannerTriggerResponse,
    type WebScannerAuthenticatedScanResponse as WebScannerAuthenticatedScanResponse,
    type WebScannerTargetedScanResponse as WebScannerTargetedScanResponse,
    type WebScannerVerificationRunResponse as WebScannerVerificationRunResponse,
    type WebScannerVerificationRunsResponse as WebScannerVerificationRunsResponse,
    type WebScannerRunsResponse as WebScannerRunsResponse,
    type WebScannerFindingsResponse as WebScannerFindingsResponse,
    type WebScannerCookiesResponse as WebScannerCookiesResponse,
    type WebScannerSummaryResponse as WebScannerSummaryResponse,
    type WebScannerDecisionQueueResponse as WebScannerDecisionQueueResponse,
    type WebScannerResolveCoverageGapResponse as WebScannerResolveCoverageGapResponse,
    type WebScannerCreateParams as WebScannerCreateParams,
    type WebScannerUpdateParams as WebScannerUpdateParams,
    type WebScannerAuthenticatedScanParams as WebScannerAuthenticatedScanParams,
    type WebScannerTargetedScanParams as WebScannerTargetedScanParams,
    type WebScannerVerificationRunParams as WebScannerVerificationRunParams,
    type WebScannerVerificationRunsParams as WebScannerVerificationRunsParams,
    type WebScannerRunsParams as WebScannerRunsParams,
    type WebScannerFindingsParams as WebScannerFindingsParams,
    type WebScannerCookiesParams as WebScannerCookiesParams,
    type WebScannerSummaryParams as WebScannerSummaryParams,
    type WebScannerDecisionQueueParams as WebScannerDecisionQueueParams,
    type WebScannerResolveCoverageGapParams as WebScannerResolveCoverageGapParams,
  };
}
