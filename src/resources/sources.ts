// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Sources extends APIResource {
  /**
   * List all sources for this account. Supports cursor pagination and optional
   * filters for `type`, `status`, and `nameContains`. Results are sorted by creation
   * date descending. Requires API-key scope or current OAuth user permission:
   * source:list
   */
  list(
    query: SourceListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<SourceListResponsesCursor, SourceListResponse> {
    return this._client.getAPIList('/rest/v1/sources', Cursor<SourceListResponse>, { query, ...options });
  }

  /**
   * Create a new source. Returns the full source entity (same shape as GET
   * /sources/{id}) so callers can read all server-assigned fields without a
   * follow-up GET. Requires API-key scope or current OAuth user permission:
   * source:create
   */
  create(body: SourceCreateParams, options?: RequestOptions): APIPromise<SourceCreateResponse> {
    return this._client.post('/rest/v1/sources', { body, ...options });
  }

  /**
   * Find a single source by ID. Requires API-key scope or current OAuth user
   * permission: source:view
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<SourceRetrieveResponse> {
    return this._client.get(path`/rest/v1/sources/${id}`, options);
  }

  /**
   * Partially update a source. Only the fields you send are changed; omitted fields
   * are unchanged. Send explicit `null` to clear a nullable field. Returns the full
   * source entity after the update. Requires API-key scope or current OAuth user
   * permission: source:update
   */
  update(id: string, body: SourceUpdateParams, options?: RequestOptions): APIPromise<SourceUpdateResponse> {
    return this._client.patch(path`/rest/v1/sources/${id}`, { body, ...options });
  }

  /**
   * Delete a source. Requires API-key scope or current OAuth user permission:
   * source:delete
   */
  delete(id: string, options?: RequestOptions): APIPromise<SourceDeleteResponse> {
    return this._client.delete(path`/rest/v1/sources/${id}`, options);
  }

  /**
   * Returns the install or ingest tokens for a source. The response is a
   * discriminated union on `sourceType`: pixel sources return
   * `{ sourceType: "pixel", token, testToken, installScript, testInstallScript, customDomain }`,
   * and webhook sources return
   * `{ sourceType: "webhook", token, testToken, ingestUrl, testIngestUrl, sampleCurl }`.
   * Inspect the source's `type` field (`GET /rest/v1/sources/{id}`) to know which
   * variant to expect. Pixel install scripts load from the first ready custom domain
   * unless `customDomain` names another ready domain or is empty for the Ours CDN;
   * `customDomain` in the response says which was used. Requires API-key scope or
   * current OAuth user permission: source:view
   */
  tokens(
    id: string,
    query: SourceTokensParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SourceTokensResponse> {
    return this._client.get(path`/rest/v1/sources/${id}/tokens`, { query, ...options });
  }
}

export type SourceListResponsesCursor = Cursor<SourceListResponse>;

export interface SourceListResponse {
  id: string;

  /**
   * Organization id that owns this source.
   */
  accountId: string;

  createdAt: string;

  /**
   * Whether published short-link campaign tags are forwarded to missing destination
   * UTM keys. Existing sources default to false.
   */
  forwardUtmToDestination: boolean;

  status: 'Disabled' | 'Enabled';

  type:
    | 'AlchemerWebhook'
    | 'AndroidNativeApi'
    | 'Branch'
    | 'CSharpApi'
    | 'CalComWebhooks'
    | 'CalendlyWebhook'
    | 'CallRail'
    | 'CallTrackingMetrics'
    | 'DotNetApi'
    | 'FacebookLeadAds'
    | 'FlutterApi'
    | 'FormsortWebhooks'
    | 'Formstack'
    | 'GoLangApi'
    | 'HTTPApiSource'
    | 'Healthie'
    | 'Heyflow'
    | 'HubspotAppActions'
    | 'HubspotFormWebhook'
    | 'JotFormWebhooks'
    | 'KotlinApi'
    | 'Liine'
    | 'Moonfall'
    | 'NodejsApi'
    | 'PHPApi'
    | 'PixelImage'
    | 'PythonApi'
    | 'ReactNativeApi'
    | 'RedirectSource'
    | 'RubyApi'
    | 'SegmentWebPlugin'
    | 'TypeformWebhooks'
    | 'Vonage'
    | 'WebSource'
    | 'Webhook'
    | 'WhatConverts'
    | 'iOSNativeApi';

  botControlMode?: 'Allow' | 'Block' | 'Threshold' | null;

  botScoreThreshold?: number | null;

  excludeRequestContext?: boolean | null;

  /**
   * Optional RFC-3339 expiry instant for a RedirectSource. Send null to clear it.
   */
  expiresAt?: string | null;

  /**
   * Organization folder this source is filed in, or `null` when unassigned. Filter
   * the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * Whether this source exists in the currently published version. A source that is
   * not published will not accept events.
   */
  isPublished?: boolean | null;

  name?: string | null;

  probabilisticIdentity?: SourceListResponse.ProbabilisticIdentity | null;

  projectAPIKey?: string | null;

  redirectUrl?: string | null;

  /**
   * Derived, read-only credential state.
   */
  resolvedValues?: SourceListResponse.ResolvedValues | null;

  selectedAccountId?: string | null;

  /**
   * Type-specific source settings. settings.dataImport contains a draft file,
   * warehouse or HTTP import definition, with transformation, schedule and
   * credential references. Account publication activates imports.
   */
  settings?: { [key: string]: unknown } | null;

  /**
   * Limits which domains can send events to the CDP. When set, only requests from
   * these domains are accepted for this source. Separate from experiment settings
   * `whitelistDomains`, which limits which domains can load your experiments.
   */
  whitelistDomains?: Array<string> | null;

  whitelistIps?: Array<string> | null;
}

export namespace SourceListResponse {
  export interface ProbabilisticIdentity {
    enabled: boolean;

    matchWindowMinutes: number;

    maxMatchesPerIp: number;
  }

  /**
   * Derived, read-only credential state.
   */
  export interface ResolvedValues {
    /**
     * Keys of the secrets that hold a stored value. A nested source secret uses its
     * full path, such as `settings.clientSecret`. Secret values are masked in
     * responses. On PATCH, send the mask back unchanged to keep a secret, a new value
     * to replace it, or `null` to clear it.
     */
    configuredSecretKeys: Array<string>;

    /**
     * Last-four previews for configured secrets with at least 12 printable ASCII
     * characters. An encrypted secret saved before hints were recorded has none, nor
     * does a value with whitespace; use `configuredSecretKeys` for state.
     */
    secretHints: Array<ResolvedValues.SecretHint>;
  }

  export namespace ResolvedValues {
    export interface SecretHint {
      /**
       * The last four characters of the stored value, after a mask.
       */
      hint: string;

      /**
       * Secret key, as in `configuredSecretKeys`.
       */
      key: string;
    }
  }
}

export interface SourceCreateResponse {
  id: string;

  /**
   * Organization id that owns this source.
   */
  accountId: string;

  createdAt: string;

  /**
   * Whether published short-link campaign tags are forwarded to missing destination
   * UTM keys. Existing sources default to false.
   */
  forwardUtmToDestination: boolean;

  status: 'Disabled' | 'Enabled';

  type:
    | 'AlchemerWebhook'
    | 'AndroidNativeApi'
    | 'Branch'
    | 'CSharpApi'
    | 'CalComWebhooks'
    | 'CalendlyWebhook'
    | 'CallRail'
    | 'CallTrackingMetrics'
    | 'DotNetApi'
    | 'FacebookLeadAds'
    | 'FlutterApi'
    | 'FormsortWebhooks'
    | 'Formstack'
    | 'GoLangApi'
    | 'HTTPApiSource'
    | 'Healthie'
    | 'Heyflow'
    | 'HubspotAppActions'
    | 'HubspotFormWebhook'
    | 'JotFormWebhooks'
    | 'KotlinApi'
    | 'Liine'
    | 'Moonfall'
    | 'NodejsApi'
    | 'PHPApi'
    | 'PixelImage'
    | 'PythonApi'
    | 'ReactNativeApi'
    | 'RedirectSource'
    | 'RubyApi'
    | 'SegmentWebPlugin'
    | 'TypeformWebhooks'
    | 'Vonage'
    | 'WebSource'
    | 'Webhook'
    | 'WhatConverts'
    | 'iOSNativeApi';

  botControlMode?: 'Allow' | 'Block' | 'Threshold' | null;

  botScoreThreshold?: number | null;

  excludeRequestContext?: boolean | null;

  /**
   * Optional RFC-3339 expiry instant for a RedirectSource. Send null to clear it.
   */
  expiresAt?: string | null;

  /**
   * Organization folder this source is filed in, or `null` when unassigned. Filter
   * the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * Whether this source exists in the currently published version. A source that is
   * not published will not accept events.
   */
  isPublished?: boolean | null;

  name?: string | null;

  probabilisticIdentity?: SourceCreateResponse.ProbabilisticIdentity | null;

  projectAPIKey?: string | null;

  redirectUrl?: string | null;

  /**
   * Derived, read-only credential state.
   */
  resolvedValues?: SourceCreateResponse.ResolvedValues | null;

  selectedAccountId?: string | null;

  /**
   * Type-specific source settings. settings.dataImport contains a draft file,
   * warehouse or HTTP import definition, with transformation, schedule and
   * credential references. Account publication activates imports.
   */
  settings?: { [key: string]: unknown } | null;

  /**
   * Limits which domains can send events to the CDP. When set, only requests from
   * these domains are accepted for this source. Separate from experiment settings
   * `whitelistDomains`, which limits which domains can load your experiments.
   */
  whitelistDomains?: Array<string> | null;

  whitelistIps?: Array<string> | null;
}

export namespace SourceCreateResponse {
  export interface ProbabilisticIdentity {
    enabled: boolean;

    matchWindowMinutes: number;

    maxMatchesPerIp: number;
  }

  /**
   * Derived, read-only credential state.
   */
  export interface ResolvedValues {
    /**
     * Keys of the secrets that hold a stored value. A nested source secret uses its
     * full path, such as `settings.clientSecret`. Secret values are masked in
     * responses. On PATCH, send the mask back unchanged to keep a secret, a new value
     * to replace it, or `null` to clear it.
     */
    configuredSecretKeys: Array<string>;

    /**
     * Last-four previews for configured secrets with at least 12 printable ASCII
     * characters. An encrypted secret saved before hints were recorded has none, nor
     * does a value with whitespace; use `configuredSecretKeys` for state.
     */
    secretHints: Array<ResolvedValues.SecretHint>;
  }

  export namespace ResolvedValues {
    export interface SecretHint {
      /**
       * The last four characters of the stored value, after a mask.
       */
      hint: string;

      /**
       * Secret key, as in `configuredSecretKeys`.
       */
      key: string;
    }
  }
}

export interface SourceRetrieveResponse {
  id: string;

  /**
   * Organization id that owns this source.
   */
  accountId: string;

  createdAt: string;

  /**
   * Whether published short-link campaign tags are forwarded to missing destination
   * UTM keys. Existing sources default to false.
   */
  forwardUtmToDestination: boolean;

  status: 'Disabled' | 'Enabled';

  type:
    | 'AlchemerWebhook'
    | 'AndroidNativeApi'
    | 'Branch'
    | 'CSharpApi'
    | 'CalComWebhooks'
    | 'CalendlyWebhook'
    | 'CallRail'
    | 'CallTrackingMetrics'
    | 'DotNetApi'
    | 'FacebookLeadAds'
    | 'FlutterApi'
    | 'FormsortWebhooks'
    | 'Formstack'
    | 'GoLangApi'
    | 'HTTPApiSource'
    | 'Healthie'
    | 'Heyflow'
    | 'HubspotAppActions'
    | 'HubspotFormWebhook'
    | 'JotFormWebhooks'
    | 'KotlinApi'
    | 'Liine'
    | 'Moonfall'
    | 'NodejsApi'
    | 'PHPApi'
    | 'PixelImage'
    | 'PythonApi'
    | 'ReactNativeApi'
    | 'RedirectSource'
    | 'RubyApi'
    | 'SegmentWebPlugin'
    | 'TypeformWebhooks'
    | 'Vonage'
    | 'WebSource'
    | 'Webhook'
    | 'WhatConverts'
    | 'iOSNativeApi';

  botControlMode?: 'Allow' | 'Block' | 'Threshold' | null;

  botScoreThreshold?: number | null;

  excludeRequestContext?: boolean | null;

  /**
   * Optional RFC-3339 expiry instant for a RedirectSource. Send null to clear it.
   */
  expiresAt?: string | null;

  /**
   * Organization folder this source is filed in, or `null` when unassigned. Filter
   * the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * Whether this source exists in the currently published version. A source that is
   * not published will not accept events.
   */
  isPublished?: boolean | null;

  name?: string | null;

  probabilisticIdentity?: SourceRetrieveResponse.ProbabilisticIdentity | null;

  projectAPIKey?: string | null;

  redirectUrl?: string | null;

  /**
   * Derived, read-only credential state.
   */
  resolvedValues?: SourceRetrieveResponse.ResolvedValues | null;

  selectedAccountId?: string | null;

  /**
   * Type-specific source settings. settings.dataImport contains a draft file,
   * warehouse or HTTP import definition, with transformation, schedule and
   * credential references. Account publication activates imports.
   */
  settings?: { [key: string]: unknown } | null;

  /**
   * Limits which domains can send events to the CDP. When set, only requests from
   * these domains are accepted for this source. Separate from experiment settings
   * `whitelistDomains`, which limits which domains can load your experiments.
   */
  whitelistDomains?: Array<string> | null;

  whitelistIps?: Array<string> | null;
}

export namespace SourceRetrieveResponse {
  export interface ProbabilisticIdentity {
    enabled: boolean;

    matchWindowMinutes: number;

    maxMatchesPerIp: number;
  }

  /**
   * Derived, read-only credential state.
   */
  export interface ResolvedValues {
    /**
     * Keys of the secrets that hold a stored value. A nested source secret uses its
     * full path, such as `settings.clientSecret`. Secret values are masked in
     * responses. On PATCH, send the mask back unchanged to keep a secret, a new value
     * to replace it, or `null` to clear it.
     */
    configuredSecretKeys: Array<string>;

    /**
     * Last-four previews for configured secrets with at least 12 printable ASCII
     * characters. An encrypted secret saved before hints were recorded has none, nor
     * does a value with whitespace; use `configuredSecretKeys` for state.
     */
    secretHints: Array<ResolvedValues.SecretHint>;
  }

  export namespace ResolvedValues {
    export interface SecretHint {
      /**
       * The last four characters of the stored value, after a mask.
       */
      hint: string;

      /**
       * Secret key, as in `configuredSecretKeys`.
       */
      key: string;
    }
  }
}

export interface SourceUpdateResponse {
  id: string;

  /**
   * Organization id that owns this source.
   */
  accountId: string;

  createdAt: string;

  /**
   * Whether published short-link campaign tags are forwarded to missing destination
   * UTM keys. Existing sources default to false.
   */
  forwardUtmToDestination: boolean;

  status: 'Disabled' | 'Enabled';

  type:
    | 'AlchemerWebhook'
    | 'AndroidNativeApi'
    | 'Branch'
    | 'CSharpApi'
    | 'CalComWebhooks'
    | 'CalendlyWebhook'
    | 'CallRail'
    | 'CallTrackingMetrics'
    | 'DotNetApi'
    | 'FacebookLeadAds'
    | 'FlutterApi'
    | 'FormsortWebhooks'
    | 'Formstack'
    | 'GoLangApi'
    | 'HTTPApiSource'
    | 'Healthie'
    | 'Heyflow'
    | 'HubspotAppActions'
    | 'HubspotFormWebhook'
    | 'JotFormWebhooks'
    | 'KotlinApi'
    | 'Liine'
    | 'Moonfall'
    | 'NodejsApi'
    | 'PHPApi'
    | 'PixelImage'
    | 'PythonApi'
    | 'ReactNativeApi'
    | 'RedirectSource'
    | 'RubyApi'
    | 'SegmentWebPlugin'
    | 'TypeformWebhooks'
    | 'Vonage'
    | 'WebSource'
    | 'Webhook'
    | 'WhatConverts'
    | 'iOSNativeApi';

  botControlMode?: 'Allow' | 'Block' | 'Threshold' | null;

  botScoreThreshold?: number | null;

  excludeRequestContext?: boolean | null;

  /**
   * Optional RFC-3339 expiry instant for a RedirectSource. Send null to clear it.
   */
  expiresAt?: string | null;

  /**
   * Organization folder this source is filed in, or `null` when unassigned. Filter
   * the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * Whether this source exists in the currently published version. A source that is
   * not published will not accept events.
   */
  isPublished?: boolean | null;

  name?: string | null;

  probabilisticIdentity?: SourceUpdateResponse.ProbabilisticIdentity | null;

  projectAPIKey?: string | null;

  redirectUrl?: string | null;

  /**
   * Derived, read-only credential state.
   */
  resolvedValues?: SourceUpdateResponse.ResolvedValues | null;

  selectedAccountId?: string | null;

  /**
   * Type-specific source settings. settings.dataImport contains a draft file,
   * warehouse or HTTP import definition, with transformation, schedule and
   * credential references. Account publication activates imports.
   */
  settings?: { [key: string]: unknown } | null;

  /**
   * Limits which domains can send events to the CDP. When set, only requests from
   * these domains are accepted for this source. Separate from experiment settings
   * `whitelistDomains`, which limits which domains can load your experiments.
   */
  whitelistDomains?: Array<string> | null;

  whitelistIps?: Array<string> | null;
}

export namespace SourceUpdateResponse {
  export interface ProbabilisticIdentity {
    enabled: boolean;

    matchWindowMinutes: number;

    maxMatchesPerIp: number;
  }

  /**
   * Derived, read-only credential state.
   */
  export interface ResolvedValues {
    /**
     * Keys of the secrets that hold a stored value. A nested source secret uses its
     * full path, such as `settings.clientSecret`. Secret values are masked in
     * responses. On PATCH, send the mask back unchanged to keep a secret, a new value
     * to replace it, or `null` to clear it.
     */
    configuredSecretKeys: Array<string>;

    /**
     * Last-four previews for configured secrets with at least 12 printable ASCII
     * characters. An encrypted secret saved before hints were recorded has none, nor
     * does a value with whitespace; use `configuredSecretKeys` for state.
     */
    secretHints: Array<ResolvedValues.SecretHint>;
  }

  export namespace ResolvedValues {
    export interface SecretHint {
      /**
       * The last four characters of the stored value, after a mask.
       */
      hint: string;

      /**
       * Secret key, as in `configuredSecretKeys`.
       */
      key: string;
    }
  }
}

export interface SourceDeleteResponse {
  deleted: true;
}

/**
 * Token data for the source. The `sourceType` field discriminates between pixel
 * sources (web / PixelImage) which return an `installScript`, and webhook sources
 * which return an `ingestUrl` and `sampleCurl` instead. Pixel sources use
 * `installScript` / `testInstallScript` to add the tracking pixel to a website.
 * Webhook sources POST JSON to `ingestUrl` directly.
 */
export type SourceTokensResponse = SourceTokensResponse.UnionMember0 | SourceTokensResponse.UnionMember1;

export namespace SourceTokensResponse {
  export interface UnionMember0 {
    /**
     * Install token for the source.
     */
    token: string;

    /**
     * Custom domain the install scripts load from, or null when they load from the
     * Ours CDN.
     */
    customDomain: string | null;

    /**
     * Ready-to-paste install snippet for the production token, including linked
     * runtime tokens for supported modules.
     */
    installScript: string;

    /**
     * Discriminator: this is a pixel/web source.
     */
    sourceType: 'pixel';

    /**
     * Ready-to-paste install snippet for the test token, suitable for validation
     * before a live install.
     */
    testInstallScript: string;

    /**
     * Test-mode token derived from `token`.
     */
    testToken: string;
  }

  export interface UnionMember1 {
    /**
     * Ingest token embedded in the webhook URL path.
     */
    token: string;

    /**
     * Production ingest URL for the webhook source.
     */
    ingestUrl: string;

    /**
     * Example curl command showing how to POST a sample event to the ingest URL. Copy
     * and run to verify connectivity.
     */
    sampleCurl: string;

    /**
     * Discriminator: this is a webhook source.
     */
    sourceType: 'webhook';

    /**
     * Test-mode ingest URL.
     */
    testIngestUrl: string;

    /**
     * Test-mode ingest token derived from `token`.
     */
    testToken: string;
  }
}

export interface SourceListParams extends CursorParams {
  /**
   * Exclude redirects with a short-link design. Defaults to false.
   */
  excludeShortLinks?: boolean | 'true' | 'false';

  /**
   * Optional folder filter: a folder ID lists only the sources in that folder, and
   * `__unassigned` lists the sources in no folder. Empty values apply no filter.
   */
  folder?: '__unassigned' | '' | (string & {});

  /**
   * Case-insensitive substring filter on the source name.
   */
  nameContains?: string;

  /**
   * Optional case-insensitive text search matched against source name, type, ID,
   * allowed domains, connected account, and redirect host.
   */
  search?: string;

  /**
   * Filter by source status.
   */
  status?: 'Disabled' | 'Enabled';

  /**
   * Filter by source type.
   */
  type?:
    | 'AlchemerWebhook'
    | 'AndroidNativeApi'
    | 'Branch'
    | 'CSharpApi'
    | 'CalComWebhooks'
    | 'CalendlyWebhook'
    | 'CallRail'
    | 'CallTrackingMetrics'
    | 'DotNetApi'
    | 'FacebookLeadAds'
    | 'FlutterApi'
    | 'FormsortWebhooks'
    | 'Formstack'
    | 'GoLangApi'
    | 'HTTPApiSource'
    | 'Healthie'
    | 'Heyflow'
    | 'HubspotAppActions'
    | 'HubspotFormWebhook'
    | 'JotFormWebhooks'
    | 'KotlinApi'
    | 'Liine'
    | 'Moonfall'
    | 'NodejsApi'
    | 'PHPApi'
    | 'PixelImage'
    | 'PythonApi'
    | 'ReactNativeApi'
    | 'RedirectSource'
    | 'RubyApi'
    | 'SegmentWebPlugin'
    | 'TypeformWebhooks'
    | 'Vonage'
    | 'WebSource'
    | 'Webhook'
    | 'WhatConverts'
    | 'iOSNativeApi';
}

export interface SourceCreateParams {
  type:
    | 'AlchemerWebhook'
    | 'AndroidNativeApi'
    | 'Branch'
    | 'CSharpApi'
    | 'CalComWebhooks'
    | 'CalendlyWebhook'
    | 'CallRail'
    | 'CallTrackingMetrics'
    | 'DotNetApi'
    | 'FacebookLeadAds'
    | 'FlutterApi'
    | 'FormsortWebhooks'
    | 'Formstack'
    | 'GoLangApi'
    | 'HTTPApiSource'
    | 'Healthie'
    | 'Heyflow'
    | 'HubspotAppActions'
    | 'HubspotFormWebhook'
    | 'JotFormWebhooks'
    | 'KotlinApi'
    | 'Liine'
    | 'Moonfall'
    | 'NodejsApi'
    | 'PHPApi'
    | 'PixelImage'
    | 'PythonApi'
    | 'ReactNativeApi'
    | 'RedirectSource'
    | 'RubyApi'
    | 'SegmentWebPlugin'
    | 'TypeformWebhooks'
    | 'Vonage'
    | 'WebSource'
    | 'Webhook'
    | 'WhatConverts'
    | 'iOSNativeApi';

  name?: string | null;

  /**
   * Destination URL for a RedirectSource (short link). Ignored by other source
   * types. Must be a valid http(s) URL.
   */
  redirectUrl?: string | null;
}

export interface SourceUpdateParams {
  botControlMode?: 'Allow' | 'Block' | 'Threshold' | null;

  botScoreThreshold?: number | null;

  excludeRequestContext?: boolean | null;

  /**
   * Optional RFC-3339 expiry instant for a RedirectSource. Send null to clear it.
   */
  expiresAt?: string | null;

  name?: string | null;

  probabilisticIdentity?: SourceUpdateParams.ProbabilisticIdentity | null;

  projectAPIKey?: string | null;

  redirectUrl?: string | null;

  selectedAccountId?: string | null;

  /**
   * Type-specific source settings. Omitted keys remain unchanged; null clears all
   * settings. settings.dataImport configures an import on an HTTP API source; null
   * clears just that definition. Publish the source to activate import changes.
   */
  settings?: { [key: string]: unknown } | null;

  status?: 'Disabled' | 'Enabled' | null;

  whitelistDomains?: Array<string> | null;

  whitelistIps?: Array<string> | null;
}

export namespace SourceUpdateParams {
  export interface ProbabilisticIdentity {
    enabled: boolean;

    matchWindowMinutes?: number | null;

    maxMatchesPerIp?: number | null;
  }
}

export interface SourceTokensParams {
  /**
   * Custom domain a pixel source's install scripts load from. Omit it to use the
   * account's first ready custom domain, or the Ours CDN when none is ready. Send an
   * empty string to use the Ours CDN, or a ready domain from the custom domain setup
   * to use that one; any other domain is a 400. Webhook sources ignore it.
   */
  customDomain?: string;
}

export declare namespace Sources {
  export {
    type SourceListResponse as SourceListResponse,
    type SourceCreateResponse as SourceCreateResponse,
    type SourceRetrieveResponse as SourceRetrieveResponse,
    type SourceUpdateResponse as SourceUpdateResponse,
    type SourceDeleteResponse as SourceDeleteResponse,
    type SourceTokensResponse as SourceTokensResponse,
    type SourceListResponsesCursor as SourceListResponsesCursor,
    type SourceListParams as SourceListParams,
    type SourceCreateParams as SourceCreateParams,
    type SourceUpdateParams as SourceUpdateParams,
    type SourceTokensParams as SourceTokensParams,
  };
}
