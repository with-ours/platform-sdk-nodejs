// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Destinations extends APIResource {
  /**
   * List all destinations. Requires API-key scope or current OAuth user permission:
   * destination:list
   */
  list(
    query: DestinationListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<DestinationListResponsesCursor, DestinationListResponse> {
    return this._client.getAPIList('/rest/v1/destinations', Cursor<DestinationListResponse>, {
      query,
      ...options,
    });
  }

  /**
   * Create a new destination. Requires API-key scope or current OAuth user
   * permission: destination:create
   */
  create(body: DestinationCreateParams, options?: RequestOptions): APIPromise<DestinationCreateResponse> {
    return this._client.post('/rest/v1/destinations', { body, ...options });
  }

  /**
   * Find a single destination by ID. Requires API-key scope or current OAuth user
   * permission: destination:find
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<DestinationRetrieveResponse> {
    return this._client.get(path`/rest/v1/destinations/${id}`, options);
  }

  /**
   * Partially update a destination. Only the fields you send are changed; omitted
   * fields are unchanged. The `settings` object is patch-only: omitted keys keep
   * their current value, and send `null` to clear a specific setting. Requires
   * API-key scope or current OAuth user permission: destination:update
   */
  update(
    id: string,
    body: DestinationUpdateParams,
    options?: RequestOptions,
  ): APIPromise<DestinationUpdateResponse> {
    return this._client.patch(path`/rest/v1/destinations/${id}`, { body, ...options });
  }

  /**
   * Delete a destination. Requires API-key scope or current OAuth user permission:
   * destination:delete
   */
  delete(id: string, options?: RequestOptions): APIPromise<DestinationDeleteResponse> {
    return this._client.delete(path`/rest/v1/destinations/${id}`, options);
  }

  /**
   * Clone a destination, optionally into another type. Same-type clones copy
   * mappings, allowed events, and settings by default. Cross-type clones copy
   * allowed events and supported renames, create the target default mapping, and
   * omit source mappings, settings, and credentials. The clone starts Disabled and
   * needs type-specific setup. Requires permission to find the source, create a
   * destination, and create or update allowed events. Requires API-key scope or
   * current OAuth user permission: destination:create, destination:find,
   * allowedEvent:create, allowedEvent:update
   */
  clone(
    id: string,
    body: DestinationCloneParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DestinationCloneResponse> {
    return this._client.post(path`/rest/v1/destinations/${id}/clone`, { body, ...options });
  }

  /**
   * Lists every destination type the platform supports, with its human-readable
   * label, capability flags (oauth, listsAccounts, supportsRenamedEvents), and the
   * settings descriptor used to configure a destination of that type.
   * Account-agnostic — the response is the same for every API key. Filter
   * client-side to find a specific type (e.g. `Klaviyo`, `Facebook`). Requires
   * API-key scope or current OAuth user permission: destination:list
   */
  types(options?: RequestOptions): APIPromise<DestinationTypesResponse> {
    return this._client.get('/rest/v1/destinations/types', options);
  }

  /**
   * Snapshot of dispatch health for this destination over the trailing 24 hours:
   * counts of succeeded, failed, and intentionally stopped/blocked dispatches, plus
   * a derived `status`. Requires API-key scope or current OAuth user permission:
   * destination:find
   */
  health(id: string, options?: RequestOptions): APIPromise<DestinationHealthResponse> {
    return this._client.get(path`/rest/v1/destinations/${id}/health`, options);
  }
}

export type DestinationListResponsesCursor = Cursor<DestinationListResponse>;

export interface DestinationListResponse {
  id: string;

  createdAt: string;

  status: 'Disabled' | 'Enabled';

  /**
   * Destination type. Read responses may include warehouse, cloud-storage, and
   * audience-sync types that are not creatable through POST /rest/v1/destinations.
   */
  type:
    | 'AWSEventBridge'
    | 'AWSKinesis'
    | 'AWSLambda'
    | 'AWSS3'
    | 'AWSSNS'
    | 'ActiveCampaignApi'
    | 'AdRollCAPI'
    | 'Admitad'
    | 'AdobeAnalytics'
    | 'Affiliatly'
    | 'AmazonDSP'
    | 'Amplitude'
    | 'AppLovin'
    | 'ArtsAI'
    | 'Attentive'
    | 'Audiohook'
    | 'AzureBlob'
    | 'BasisPostback'
    | 'BeeswaxPostback'
    | 'BingAds'
    | 'BingAdsWeb'
    | 'BingRest'
    | 'Braze'
    | 'BrazeAudience'
    | 'ConvertABTestingEvent'
    | 'Customerio'
    | 'DatabricksWarehouse'
    | 'DomoWarehouse'
    | 'Everflow'
    | 'Facebook'
    | 'FacebookAudience'
    | 'FloodlightSGTM'
    | 'FullContact'
    | 'Fullstory'
    | 'G4Analytics'
    | 'GA4MeasurementProtocol'
    | 'GA4ServerProxy'
    | 'Google'
    | 'GoogleAds360'
    | 'GoogleAdsServerContainer'
    | 'GoogleAudience'
    | 'GoogleBigQuery'
    | 'GoogleBigQueryWarehouse'
    | 'GoogleDataManagerEventIngest'
    | 'GooglePubSub'
    | 'GoogleStorage'
    | 'GravityCAPI'
    | 'GrowthChannel'
    | 'HTTPCustomRequest'
    | 'HTTPDestination'
    | 'Hubspot'
    | 'IHeartMediaMagellan'
    | 'Impact'
    | 'Iterable'
    | 'Katalys'
    | 'Klaviyo'
    | 'LeadSquared'
    | 'LinkedInAdsCAPI'
    | 'LiveIntent'
    | 'LiveRampWarehouse'
    | 'MNTN'
    | 'MNTNAudience'
    | 'Mailchimp'
    | 'MailchimpAudience'
    | 'MicrosoftAdsAudience'
    | 'MicrosoftCAPI'
    | 'Mixpanel'
    | 'NextdoorAds'
    | 'OpenAIAds'
    | 'OursSyntheticData'
    | 'Outbrain'
    | 'Partnerize'
    | 'Pinterest'
    | 'Plausible'
    | 'Podscribe'
    | 'PostHog'
    | 'QuantcastCAPI'
    | 'QuoraAds'
    | 'Reddit'
    | 'RedditCapiV3'
    | 'Renshu'
    | 'Rokt'
    | 'RokuCAPI'
    | 'SnapchatAdsCapi'
    | 'Spotify'
    | 'StackAdaptAPI'
    | 'Taboola'
    | 'Tatari'
    | 'TatariCAPI'
    | 'TheTradeDesk'
    | 'TikTok'
    | 'Trybe'
    | 'UniversalAds'
    | 'VWO'
    | 'Viant'
    | 'ViantCAPI'
    | 'Vibe'
    | 'VibeAudience'
    | 'Woopra'
    | 'Workflow'
    | 'XAds'
    | 'XAdsV2'
    | 'YelpCAPI'
    | 'Zendesk'
    | 'ZohoCRM'
    | 'ZoomInfo';

  /**
   * Organization folder this destination is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  hashingSalt?: string | null;

  limitedToSourceIds?: Array<string> | null;

  name?: string | null;

  /**
   * Derived, read-only credential state.
   */
  resolvedValues?: DestinationListResponse.ResolvedValues | null;

  settings?: {
    [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
  } | null;

  updatedAt?: string | null;
}

export namespace DestinationListResponse {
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

export interface DestinationCreateResponse {
  id: string;

  createdAt: string;

  status: 'Disabled' | 'Enabled';

  /**
   * Destination type. Read responses may include warehouse, cloud-storage, and
   * audience-sync types that are not creatable through POST /rest/v1/destinations.
   */
  type:
    | 'AWSEventBridge'
    | 'AWSKinesis'
    | 'AWSLambda'
    | 'AWSS3'
    | 'AWSSNS'
    | 'ActiveCampaignApi'
    | 'AdRollCAPI'
    | 'Admitad'
    | 'AdobeAnalytics'
    | 'Affiliatly'
    | 'AmazonDSP'
    | 'Amplitude'
    | 'AppLovin'
    | 'ArtsAI'
    | 'Attentive'
    | 'Audiohook'
    | 'AzureBlob'
    | 'BasisPostback'
    | 'BeeswaxPostback'
    | 'BingAds'
    | 'BingAdsWeb'
    | 'BingRest'
    | 'Braze'
    | 'BrazeAudience'
    | 'ConvertABTestingEvent'
    | 'Customerio'
    | 'DatabricksWarehouse'
    | 'DomoWarehouse'
    | 'Everflow'
    | 'Facebook'
    | 'FacebookAudience'
    | 'FloodlightSGTM'
    | 'FullContact'
    | 'Fullstory'
    | 'G4Analytics'
    | 'GA4MeasurementProtocol'
    | 'GA4ServerProxy'
    | 'Google'
    | 'GoogleAds360'
    | 'GoogleAdsServerContainer'
    | 'GoogleAudience'
    | 'GoogleBigQuery'
    | 'GoogleBigQueryWarehouse'
    | 'GoogleDataManagerEventIngest'
    | 'GooglePubSub'
    | 'GoogleStorage'
    | 'GravityCAPI'
    | 'GrowthChannel'
    | 'HTTPCustomRequest'
    | 'HTTPDestination'
    | 'Hubspot'
    | 'IHeartMediaMagellan'
    | 'Impact'
    | 'Iterable'
    | 'Katalys'
    | 'Klaviyo'
    | 'LeadSquared'
    | 'LinkedInAdsCAPI'
    | 'LiveIntent'
    | 'LiveRampWarehouse'
    | 'MNTN'
    | 'MNTNAudience'
    | 'Mailchimp'
    | 'MailchimpAudience'
    | 'MicrosoftAdsAudience'
    | 'MicrosoftCAPI'
    | 'Mixpanel'
    | 'NextdoorAds'
    | 'OpenAIAds'
    | 'OursSyntheticData'
    | 'Outbrain'
    | 'Partnerize'
    | 'Pinterest'
    | 'Plausible'
    | 'Podscribe'
    | 'PostHog'
    | 'QuantcastCAPI'
    | 'QuoraAds'
    | 'Reddit'
    | 'RedditCapiV3'
    | 'Renshu'
    | 'Rokt'
    | 'RokuCAPI'
    | 'SnapchatAdsCapi'
    | 'Spotify'
    | 'StackAdaptAPI'
    | 'Taboola'
    | 'Tatari'
    | 'TatariCAPI'
    | 'TheTradeDesk'
    | 'TikTok'
    | 'Trybe'
    | 'UniversalAds'
    | 'VWO'
    | 'Viant'
    | 'ViantCAPI'
    | 'Vibe'
    | 'VibeAudience'
    | 'Woopra'
    | 'Workflow'
    | 'XAds'
    | 'XAdsV2'
    | 'YelpCAPI'
    | 'Zendesk'
    | 'ZohoCRM'
    | 'ZoomInfo';

  /**
   * Organization folder this destination is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  hashingSalt?: string | null;

  limitedToSourceIds?: Array<string> | null;

  name?: string | null;

  /**
   * Derived, read-only credential state.
   */
  resolvedValues?: DestinationCreateResponse.ResolvedValues | null;

  settings?: {
    [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
  } | null;

  updatedAt?: string | null;
}

export namespace DestinationCreateResponse {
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

export interface DestinationRetrieveResponse {
  id: string;

  createdAt: string;

  status: 'Disabled' | 'Enabled';

  /**
   * Destination type. Read responses may include warehouse, cloud-storage, and
   * audience-sync types that are not creatable through POST /rest/v1/destinations.
   */
  type:
    | 'AWSEventBridge'
    | 'AWSKinesis'
    | 'AWSLambda'
    | 'AWSS3'
    | 'AWSSNS'
    | 'ActiveCampaignApi'
    | 'AdRollCAPI'
    | 'Admitad'
    | 'AdobeAnalytics'
    | 'Affiliatly'
    | 'AmazonDSP'
    | 'Amplitude'
    | 'AppLovin'
    | 'ArtsAI'
    | 'Attentive'
    | 'Audiohook'
    | 'AzureBlob'
    | 'BasisPostback'
    | 'BeeswaxPostback'
    | 'BingAds'
    | 'BingAdsWeb'
    | 'BingRest'
    | 'Braze'
    | 'BrazeAudience'
    | 'ConvertABTestingEvent'
    | 'Customerio'
    | 'DatabricksWarehouse'
    | 'DomoWarehouse'
    | 'Everflow'
    | 'Facebook'
    | 'FacebookAudience'
    | 'FloodlightSGTM'
    | 'FullContact'
    | 'Fullstory'
    | 'G4Analytics'
    | 'GA4MeasurementProtocol'
    | 'GA4ServerProxy'
    | 'Google'
    | 'GoogleAds360'
    | 'GoogleAdsServerContainer'
    | 'GoogleAudience'
    | 'GoogleBigQuery'
    | 'GoogleBigQueryWarehouse'
    | 'GoogleDataManagerEventIngest'
    | 'GooglePubSub'
    | 'GoogleStorage'
    | 'GravityCAPI'
    | 'GrowthChannel'
    | 'HTTPCustomRequest'
    | 'HTTPDestination'
    | 'Hubspot'
    | 'IHeartMediaMagellan'
    | 'Impact'
    | 'Iterable'
    | 'Katalys'
    | 'Klaviyo'
    | 'LeadSquared'
    | 'LinkedInAdsCAPI'
    | 'LiveIntent'
    | 'LiveRampWarehouse'
    | 'MNTN'
    | 'MNTNAudience'
    | 'Mailchimp'
    | 'MailchimpAudience'
    | 'MicrosoftAdsAudience'
    | 'MicrosoftCAPI'
    | 'Mixpanel'
    | 'NextdoorAds'
    | 'OpenAIAds'
    | 'OursSyntheticData'
    | 'Outbrain'
    | 'Partnerize'
    | 'Pinterest'
    | 'Plausible'
    | 'Podscribe'
    | 'PostHog'
    | 'QuantcastCAPI'
    | 'QuoraAds'
    | 'Reddit'
    | 'RedditCapiV3'
    | 'Renshu'
    | 'Rokt'
    | 'RokuCAPI'
    | 'SnapchatAdsCapi'
    | 'Spotify'
    | 'StackAdaptAPI'
    | 'Taboola'
    | 'Tatari'
    | 'TatariCAPI'
    | 'TheTradeDesk'
    | 'TikTok'
    | 'Trybe'
    | 'UniversalAds'
    | 'VWO'
    | 'Viant'
    | 'ViantCAPI'
    | 'Vibe'
    | 'VibeAudience'
    | 'Woopra'
    | 'Workflow'
    | 'XAds'
    | 'XAdsV2'
    | 'YelpCAPI'
    | 'Zendesk'
    | 'ZohoCRM'
    | 'ZoomInfo';

  /**
   * Organization folder this destination is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  hashingSalt?: string | null;

  limitedToSourceIds?: Array<string> | null;

  name?: string | null;

  /**
   * Derived, read-only credential state.
   */
  resolvedValues?: DestinationRetrieveResponse.ResolvedValues | null;

  settings?: {
    [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
  } | null;

  updatedAt?: string | null;
}

export namespace DestinationRetrieveResponse {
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

export interface DestinationUpdateResponse {
  id: string;

  createdAt: string;

  status: 'Disabled' | 'Enabled';

  /**
   * Destination type. Read responses may include warehouse, cloud-storage, and
   * audience-sync types that are not creatable through POST /rest/v1/destinations.
   */
  type:
    | 'AWSEventBridge'
    | 'AWSKinesis'
    | 'AWSLambda'
    | 'AWSS3'
    | 'AWSSNS'
    | 'ActiveCampaignApi'
    | 'AdRollCAPI'
    | 'Admitad'
    | 'AdobeAnalytics'
    | 'Affiliatly'
    | 'AmazonDSP'
    | 'Amplitude'
    | 'AppLovin'
    | 'ArtsAI'
    | 'Attentive'
    | 'Audiohook'
    | 'AzureBlob'
    | 'BasisPostback'
    | 'BeeswaxPostback'
    | 'BingAds'
    | 'BingAdsWeb'
    | 'BingRest'
    | 'Braze'
    | 'BrazeAudience'
    | 'ConvertABTestingEvent'
    | 'Customerio'
    | 'DatabricksWarehouse'
    | 'DomoWarehouse'
    | 'Everflow'
    | 'Facebook'
    | 'FacebookAudience'
    | 'FloodlightSGTM'
    | 'FullContact'
    | 'Fullstory'
    | 'G4Analytics'
    | 'GA4MeasurementProtocol'
    | 'GA4ServerProxy'
    | 'Google'
    | 'GoogleAds360'
    | 'GoogleAdsServerContainer'
    | 'GoogleAudience'
    | 'GoogleBigQuery'
    | 'GoogleBigQueryWarehouse'
    | 'GoogleDataManagerEventIngest'
    | 'GooglePubSub'
    | 'GoogleStorage'
    | 'GravityCAPI'
    | 'GrowthChannel'
    | 'HTTPCustomRequest'
    | 'HTTPDestination'
    | 'Hubspot'
    | 'IHeartMediaMagellan'
    | 'Impact'
    | 'Iterable'
    | 'Katalys'
    | 'Klaviyo'
    | 'LeadSquared'
    | 'LinkedInAdsCAPI'
    | 'LiveIntent'
    | 'LiveRampWarehouse'
    | 'MNTN'
    | 'MNTNAudience'
    | 'Mailchimp'
    | 'MailchimpAudience'
    | 'MicrosoftAdsAudience'
    | 'MicrosoftCAPI'
    | 'Mixpanel'
    | 'NextdoorAds'
    | 'OpenAIAds'
    | 'OursSyntheticData'
    | 'Outbrain'
    | 'Partnerize'
    | 'Pinterest'
    | 'Plausible'
    | 'Podscribe'
    | 'PostHog'
    | 'QuantcastCAPI'
    | 'QuoraAds'
    | 'Reddit'
    | 'RedditCapiV3'
    | 'Renshu'
    | 'Rokt'
    | 'RokuCAPI'
    | 'SnapchatAdsCapi'
    | 'Spotify'
    | 'StackAdaptAPI'
    | 'Taboola'
    | 'Tatari'
    | 'TatariCAPI'
    | 'TheTradeDesk'
    | 'TikTok'
    | 'Trybe'
    | 'UniversalAds'
    | 'VWO'
    | 'Viant'
    | 'ViantCAPI'
    | 'Vibe'
    | 'VibeAudience'
    | 'Woopra'
    | 'Workflow'
    | 'XAds'
    | 'XAdsV2'
    | 'YelpCAPI'
    | 'Zendesk'
    | 'ZohoCRM'
    | 'ZoomInfo';

  /**
   * Organization folder this destination is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  hashingSalt?: string | null;

  limitedToSourceIds?: Array<string> | null;

  name?: string | null;

  /**
   * Derived, read-only credential state.
   */
  resolvedValues?: DestinationUpdateResponse.ResolvedValues | null;

  settings?: {
    [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
  } | null;

  updatedAt?: string | null;
}

export namespace DestinationUpdateResponse {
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

export type DestinationDeleteResponse = boolean;

export interface DestinationCloneResponse {
  id: string;

  createdAt: string;

  status: 'Disabled' | 'Enabled';

  /**
   * Destination type. Read responses may include warehouse, cloud-storage, and
   * audience-sync types that are not creatable through POST /rest/v1/destinations.
   */
  type:
    | 'AWSEventBridge'
    | 'AWSKinesis'
    | 'AWSLambda'
    | 'AWSS3'
    | 'AWSSNS'
    | 'ActiveCampaignApi'
    | 'AdRollCAPI'
    | 'Admitad'
    | 'AdobeAnalytics'
    | 'Affiliatly'
    | 'AmazonDSP'
    | 'Amplitude'
    | 'AppLovin'
    | 'ArtsAI'
    | 'Attentive'
    | 'Audiohook'
    | 'AzureBlob'
    | 'BasisPostback'
    | 'BeeswaxPostback'
    | 'BingAds'
    | 'BingAdsWeb'
    | 'BingRest'
    | 'Braze'
    | 'BrazeAudience'
    | 'ConvertABTestingEvent'
    | 'Customerio'
    | 'DatabricksWarehouse'
    | 'DomoWarehouse'
    | 'Everflow'
    | 'Facebook'
    | 'FacebookAudience'
    | 'FloodlightSGTM'
    | 'FullContact'
    | 'Fullstory'
    | 'G4Analytics'
    | 'GA4MeasurementProtocol'
    | 'GA4ServerProxy'
    | 'Google'
    | 'GoogleAds360'
    | 'GoogleAdsServerContainer'
    | 'GoogleAudience'
    | 'GoogleBigQuery'
    | 'GoogleBigQueryWarehouse'
    | 'GoogleDataManagerEventIngest'
    | 'GooglePubSub'
    | 'GoogleStorage'
    | 'GravityCAPI'
    | 'GrowthChannel'
    | 'HTTPCustomRequest'
    | 'HTTPDestination'
    | 'Hubspot'
    | 'IHeartMediaMagellan'
    | 'Impact'
    | 'Iterable'
    | 'Katalys'
    | 'Klaviyo'
    | 'LeadSquared'
    | 'LinkedInAdsCAPI'
    | 'LiveIntent'
    | 'LiveRampWarehouse'
    | 'MNTN'
    | 'MNTNAudience'
    | 'Mailchimp'
    | 'MailchimpAudience'
    | 'MicrosoftAdsAudience'
    | 'MicrosoftCAPI'
    | 'Mixpanel'
    | 'NextdoorAds'
    | 'OpenAIAds'
    | 'OursSyntheticData'
    | 'Outbrain'
    | 'Partnerize'
    | 'Pinterest'
    | 'Plausible'
    | 'Podscribe'
    | 'PostHog'
    | 'QuantcastCAPI'
    | 'QuoraAds'
    | 'Reddit'
    | 'RedditCapiV3'
    | 'Renshu'
    | 'Rokt'
    | 'RokuCAPI'
    | 'SnapchatAdsCapi'
    | 'Spotify'
    | 'StackAdaptAPI'
    | 'Taboola'
    | 'Tatari'
    | 'TatariCAPI'
    | 'TheTradeDesk'
    | 'TikTok'
    | 'Trybe'
    | 'UniversalAds'
    | 'VWO'
    | 'Viant'
    | 'ViantCAPI'
    | 'Vibe'
    | 'VibeAudience'
    | 'Woopra'
    | 'Workflow'
    | 'XAds'
    | 'XAdsV2'
    | 'YelpCAPI'
    | 'Zendesk'
    | 'ZohoCRM'
    | 'ZoomInfo';

  /**
   * Organization folder this destination is filed in, or `null` when unassigned.
   * Filter the list by it with `folder`.
   */
  folderId?: string | null;

  hashingSalt?: string | null;

  limitedToSourceIds?: Array<string> | null;

  name?: string | null;

  /**
   * Derived, read-only credential state.
   */
  resolvedValues?: DestinationCloneResponse.ResolvedValues | null;

  settings?: {
    [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
  } | null;

  updatedAt?: string | null;
}

export namespace DestinationCloneResponse {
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

export interface DestinationTypesResponse {
  entities: Array<DestinationTypesResponse.Entity>;
}

export namespace DestinationTypesResponse {
  export interface Entity {
    id:
      | 'Audiohook'
      | 'BasisPostback'
      | 'Outbrain'
      | 'OursSyntheticData'
      | 'FullContact'
      | 'ZoomInfo'
      | 'TheTradeDesk'
      | 'Braze'
      | 'LiveIntent'
      | 'ConvertABTestingEvent'
      | 'Customerio'
      | 'BingAds'
      | 'BingRest'
      | 'BingAdsWeb'
      | 'MicrosoftCAPI'
      | 'HTTPDestination'
      | 'Woopra'
      | 'HTTPCustomRequest'
      | 'Google'
      | 'GoogleAdsServerContainer'
      | 'G4Analytics'
      | 'GA4ServerProxy'
      | 'GA4MeasurementProtocol'
      | 'GoogleAds360'
      | 'Facebook'
      | 'Mixpanel'
      | 'Amplitude'
      | 'TikTok'
      | 'Reddit'
      | 'RedditCapiV3'
      | 'Podscribe'
      | 'Pinterest'
      | 'Mailchimp'
      | 'AWSKinesis'
      | 'AWSEventBridge'
      | 'AWSLambda'
      | 'AWSSNS'
      | 'GooglePubSub'
      | 'LinkedInAdsCAPI'
      | 'ActiveCampaignApi'
      | 'StackAdaptAPI'
      | 'Hubspot'
      | 'Klaviyo'
      | 'XAds'
      | 'XAdsV2'
      | 'QuoraAds'
      | 'SnapchatAdsCapi'
      | 'Partnerize'
      | 'NextdoorAds'
      | 'Tatari'
      | 'TatariCAPI'
      | 'Viant'
      | 'ViantCAPI'
      | 'Impact'
      | 'Spotify'
      | 'Taboola'
      | 'AmazonDSP'
      | 'AppLovin'
      | 'IHeartMediaMagellan'
      | 'Vibe'
      | 'GoogleDataManagerEventIngest'
      | 'Zendesk'
      | 'Iterable'
      | 'ArtsAI'
      | 'QuantcastCAPI'
      | 'FloodlightSGTM'
      | 'VWO'
      | 'Attentive'
      | 'Admitad'
      | 'Plausible'
      | 'PostHog'
      | 'RokuCAPI'
      | 'Everflow'
      | 'BeeswaxPostback'
      | 'AdobeAnalytics'
      | 'UniversalAds'
      | 'OpenAIAds'
      | 'YelpCAPI'
      | 'AdRollCAPI'
      | 'MNTN'
      | 'ZohoCRM'
      | 'Rokt'
      | 'Fullstory'
      | 'GravityCAPI'
      | 'LeadSquared'
      | 'Trybe'
      | 'Affiliatly'
      | 'Katalys'
      | 'GrowthChannel'
      | 'Renshu';

    capabilities: Entity.Capabilities;

    label: string;

    settings: Array<
      | Entity.UnionMember0
      | Entity.UnionMember1
      | Entity.UnionMember2
      | Entity.UnionMember3
      | Entity.UnionMember4
    >;

    status: 'deprecated' | 'ga';
  }

  export namespace Entity {
    export interface Capabilities {
      listsAccounts: boolean;

      oauth: boolean;

      supportsRenamedEvents: boolean;
    }

    export interface UnionMember0 {
      key: string;

      /**
       * Informational display message only. Do not send this key in POST or PATCH
       * settings.
       */
      label: string;

      type: 'Alert';
    }

    export interface UnionMember1 {
      key: string;

      label: string;

      options: Array<UnionMember1.Option>;

      type: 'Select';

      defaultValue?: string | null;

      required?: boolean | null;

      sublabel?: string | null;
    }

    export namespace UnionMember1 {
      export interface Option {
        label: string;

        value: string;
      }
    }

    export interface UnionMember2 {
      key: string;

      label: string;

      type: 'Switch';

      defaultValue?: boolean | null;

      required?: boolean | null;

      sublabel?: string | null;
    }

    export interface UnionMember3 {
      key: string;

      label: string;

      type: 'GenericOauth';

      sublabel?: string | null;
    }

    export interface UnionMember4 {
      key: string;

      label: string;

      placeholder: string;

      type: 'Text' | 'Secret';

      required?: boolean | null;

      sublabel?: string | null;
    }
  }
}

export interface DestinationHealthResponse {
  failureCount: number;

  /**
   * Dispatches blocked by an account-wide dispatch rule (not a failure).
   */
  globalStopCount: number;

  /**
   * HEALTHY (>=95% of decisive dispatches succeeded), DEGRADED (50-95%), UNHEALTHY
   * (<50%), or NO_DATA (no succeeded/failed dispatches in the window).
   */
  status: 'DEGRADED' | 'HEALTHY' | 'NO_DATA' | 'UNHEALTHY';

  /**
   * Dispatches intentionally stopped before send (not a failure).
   */
  stoppedCount: number;

  successCount: number;

  /**
   * All dispatch attempts in the window, including stopped/blocked ones.
   */
  totalDispatches: number;

  /**
   * End of the snapshot window (ISO 8601).
   */
  windowEnd: string;

  /**
   * Start of the snapshot window (ISO 8601).
   */
  windowStart: string;

  /**
   * ISO 8601 timestamp of the most recent successful dispatch to this destination
   * within the health window. Null when none succeeded in the window.
   */
  lastDispatchedAt?: string | null;

  /**
   * successCount / (successCount + failureCount). Null when there were no
   * succeeded/failed dispatches in the window.
   */
  successRate?: number | null;
}

export interface DestinationListParams extends CursorParams {
  /**
   * Optional folder filter: a folder ID lists only the destinations in that folder,
   * and `__unassigned` lists the destinations in no folder. Empty values apply no
   * filter.
   */
  folder?: '__unassigned' | '' | (string & {});

  /**
   * Optional case-insensitive text search matched against destination name, type,
   * ID, and non-secret identifiers such as a pixel ID.
   */
  search?: string;

  /**
   * Filter destinations by status.
   */
  status?: 'Disabled' | 'Enabled';

  /**
   * Filter destinations by destination type.
   */
  type?:
    | 'AWSEventBridge'
    | 'AWSKinesis'
    | 'AWSLambda'
    | 'AWSS3'
    | 'AWSSNS'
    | 'ActiveCampaignApi'
    | 'AdRollCAPI'
    | 'Admitad'
    | 'AdobeAnalytics'
    | 'Affiliatly'
    | 'AmazonDSP'
    | 'Amplitude'
    | 'AppLovin'
    | 'ArtsAI'
    | 'Attentive'
    | 'Audiohook'
    | 'AzureBlob'
    | 'BasisPostback'
    | 'BeeswaxPostback'
    | 'BingAds'
    | 'BingAdsWeb'
    | 'BingRest'
    | 'Braze'
    | 'BrazeAudience'
    | 'ConvertABTestingEvent'
    | 'Customerio'
    | 'DatabricksWarehouse'
    | 'DomoWarehouse'
    | 'Everflow'
    | 'Facebook'
    | 'FacebookAudience'
    | 'FloodlightSGTM'
    | 'FullContact'
    | 'Fullstory'
    | 'G4Analytics'
    | 'GA4MeasurementProtocol'
    | 'GA4ServerProxy'
    | 'Google'
    | 'GoogleAds360'
    | 'GoogleAdsServerContainer'
    | 'GoogleAudience'
    | 'GoogleBigQuery'
    | 'GoogleBigQueryWarehouse'
    | 'GoogleDataManagerEventIngest'
    | 'GooglePubSub'
    | 'GoogleStorage'
    | 'GravityCAPI'
    | 'GrowthChannel'
    | 'HTTPCustomRequest'
    | 'HTTPDestination'
    | 'Hubspot'
    | 'IHeartMediaMagellan'
    | 'Impact'
    | 'Iterable'
    | 'Katalys'
    | 'Klaviyo'
    | 'LeadSquared'
    | 'LinkedInAdsCAPI'
    | 'LiveIntent'
    | 'LiveRampWarehouse'
    | 'MNTN'
    | 'MNTNAudience'
    | 'Mailchimp'
    | 'MailchimpAudience'
    | 'MicrosoftAdsAudience'
    | 'MicrosoftCAPI'
    | 'Mixpanel'
    | 'NextdoorAds'
    | 'OpenAIAds'
    | 'OursSyntheticData'
    | 'Outbrain'
    | 'Partnerize'
    | 'Pinterest'
    | 'Plausible'
    | 'Podscribe'
    | 'PostHog'
    | 'QuantcastCAPI'
    | 'QuoraAds'
    | 'Reddit'
    | 'RedditCapiV3'
    | 'Renshu'
    | 'Rokt'
    | 'RokuCAPI'
    | 'SnapchatAdsCapi'
    | 'Spotify'
    | 'StackAdaptAPI'
    | 'Taboola'
    | 'Tatari'
    | 'TatariCAPI'
    | 'TheTradeDesk'
    | 'TikTok'
    | 'Trybe'
    | 'UniversalAds'
    | 'VWO'
    | 'Viant'
    | 'ViantCAPI'
    | 'Vibe'
    | 'VibeAudience'
    | 'Woopra'
    | 'Workflow'
    | 'XAds'
    | 'XAdsV2'
    | 'YelpCAPI'
    | 'Zendesk'
    | 'ZohoCRM'
    | 'ZoomInfo';
}

export interface DestinationCreateParams {
  /**
   * Event-dispatch destination type to create. Discover valid types and their
   * settings via GET /rest/v1/destinations/types. Warehouse, cloud-storage, and
   * audience-sync destination types may appear on read responses but are not
   * creatable through POST. Audience destinations receive audience membership from
   * Audience Builder on a daily schedule and are configured in the dashboard.
   */
  type:
    | 'Audiohook'
    | 'BasisPostback'
    | 'Outbrain'
    | 'OursSyntheticData'
    | 'FullContact'
    | 'ZoomInfo'
    | 'TheTradeDesk'
    | 'Braze'
    | 'LiveIntent'
    | 'ConvertABTestingEvent'
    | 'Customerio'
    | 'BingAds'
    | 'BingRest'
    | 'BingAdsWeb'
    | 'MicrosoftCAPI'
    | 'HTTPDestination'
    | 'Woopra'
    | 'HTTPCustomRequest'
    | 'Google'
    | 'GoogleAdsServerContainer'
    | 'G4Analytics'
    | 'GA4ServerProxy'
    | 'GA4MeasurementProtocol'
    | 'GoogleAds360'
    | 'Facebook'
    | 'Mixpanel'
    | 'Amplitude'
    | 'TikTok'
    | 'Reddit'
    | 'RedditCapiV3'
    | 'Podscribe'
    | 'Pinterest'
    | 'Mailchimp'
    | 'AWSKinesis'
    | 'AWSEventBridge'
    | 'AWSLambda'
    | 'AWSSNS'
    | 'GooglePubSub'
    | 'LinkedInAdsCAPI'
    | 'ActiveCampaignApi'
    | 'StackAdaptAPI'
    | 'Hubspot'
    | 'Klaviyo'
    | 'XAds'
    | 'XAdsV2'
    | 'QuoraAds'
    | 'SnapchatAdsCapi'
    | 'Partnerize'
    | 'NextdoorAds'
    | 'Tatari'
    | 'TatariCAPI'
    | 'Viant'
    | 'ViantCAPI'
    | 'Impact'
    | 'Spotify'
    | 'Taboola'
    | 'AmazonDSP'
    | 'AppLovin'
    | 'IHeartMediaMagellan'
    | 'Vibe'
    | 'GoogleDataManagerEventIngest'
    | 'Zendesk'
    | 'Iterable'
    | 'ArtsAI'
    | 'QuantcastCAPI'
    | 'FloodlightSGTM'
    | 'VWO'
    | 'Attentive'
    | 'Admitad'
    | 'Plausible'
    | 'PostHog'
    | 'RokuCAPI'
    | 'Everflow'
    | 'BeeswaxPostback'
    | 'AdobeAnalytics'
    | 'UniversalAds'
    | 'OpenAIAds'
    | 'YelpCAPI'
    | 'AdRollCAPI'
    | 'MNTN'
    | 'ZohoCRM'
    | 'Rokt'
    | 'Fullstory'
    | 'GravityCAPI'
    | 'LeadSquared'
    | 'Trybe'
    | 'Affiliatly'
    | 'Katalys'
    | 'GrowthChannel'
    | 'Renshu';

  /**
   * Restrict dispatch to these source IDs. Omit on create or send `null` to accept
   * every source. Unknown or other-account source IDs are dropped and duplicates are
   * removed. An empty list, including one left after filtering, receives events from
   * no source.
   */
  limitedToSourceIds?: Array<string> | null;

  /**
   * Human-readable label shown in dashboards. Defaults to the type name when
   * omitted.
   */
  name?: string | null;

  /**
   * Per-type configuration keys and values. Call GET /rest/v1/destinations/types to
   * discover valid keys. On PATCH, omitted keys are preserved and `null` clears a
   * specific setting.
   */
  settings?: { [key: string]: string | null | number | boolean } | null;

  /**
   * Initial status. Omit or send `null` for `Disabled`; send `Enabled` to create
   * active.
   */
  status?: 'Enabled' | 'Disabled' | null;
}

export interface DestinationUpdateParams {
  /**
   * Optional salt used when hashing PII fields before dispatch.
   */
  hashingSalt?: string | null;

  /**
   * Restrict dispatch to these source IDs. Omit on create or send `null` to accept
   * every source. Unknown or other-account source IDs are dropped and duplicates are
   * removed. An empty list, including one left after filtering, receives events from
   * no source.
   */
  limitedToSourceIds?: Array<string> | null;

  /**
   * Updated human-readable label.
   */
  name?: string | null;

  /**
   * Per-type configuration keys and values. Call GET /rest/v1/destinations/types to
   * discover valid keys. On PATCH, omitted keys are preserved and `null` clears a
   * specific setting.
   */
  settings?: { [key: string]: string | null | number | boolean } | null;

  /**
   * Set `Enabled` to resume dispatch or `Disabled` to pause. Omit or send `null` to
   * keep the current status.
   */
  status?: 'Enabled' | 'Disabled' | null;
}

export interface DestinationCloneParams {
  /**
   * Type for the cloned destination. Omit to keep the source type. Call GET
   * /rest/v1/destinations/types to discover supported types. Cross-type clones
   * require organization access and a type that supports event dispatch.
   */
  destinationType?:
    | 'Audiohook'
    | 'BasisPostback'
    | 'Outbrain'
    | 'OursSyntheticData'
    | 'FullContact'
    | 'ZoomInfo'
    | 'TheTradeDesk'
    | 'Braze'
    | 'LiveIntent'
    | 'ConvertABTestingEvent'
    | 'Customerio'
    | 'BingAds'
    | 'BingRest'
    | 'BingAdsWeb'
    | 'MicrosoftCAPI'
    | 'HTTPDestination'
    | 'Woopra'
    | 'HTTPCustomRequest'
    | 'Google'
    | 'GoogleAdsServerContainer'
    | 'G4Analytics'
    | 'GA4ServerProxy'
    | 'GA4MeasurementProtocol'
    | 'GoogleAds360'
    | 'Facebook'
    | 'Mixpanel'
    | 'Amplitude'
    | 'TikTok'
    | 'Reddit'
    | 'RedditCapiV3'
    | 'Podscribe'
    | 'Pinterest'
    | 'Mailchimp'
    | 'AWSKinesis'
    | 'AWSEventBridge'
    | 'AWSLambda'
    | 'AWSSNS'
    | 'GooglePubSub'
    | 'LinkedInAdsCAPI'
    | 'ActiveCampaignApi'
    | 'StackAdaptAPI'
    | 'Hubspot'
    | 'Klaviyo'
    | 'XAds'
    | 'XAdsV2'
    | 'QuoraAds'
    | 'SnapchatAdsCapi'
    | 'Partnerize'
    | 'NextdoorAds'
    | 'Tatari'
    | 'TatariCAPI'
    | 'Viant'
    | 'ViantCAPI'
    | 'Impact'
    | 'Spotify'
    | 'Taboola'
    | 'AmazonDSP'
    | 'AppLovin'
    | 'IHeartMediaMagellan'
    | 'Vibe'
    | 'GoogleDataManagerEventIngest'
    | 'Zendesk'
    | 'Iterable'
    | 'ArtsAI'
    | 'QuantcastCAPI'
    | 'FloodlightSGTM'
    | 'VWO'
    | 'Attentive'
    | 'Admitad'
    | 'Plausible'
    | 'PostHog'
    | 'RokuCAPI'
    | 'Everflow'
    | 'BeeswaxPostback'
    | 'AdobeAnalytics'
    | 'UniversalAds'
    | 'OpenAIAds'
    | 'YelpCAPI'
    | 'AdRollCAPI'
    | 'MNTN'
    | 'ZohoCRM'
    | 'Rokt'
    | 'Fullstory'
    | 'GravityCAPI'
    | 'LeadSquared'
    | 'Trybe'
    | 'Affiliatly'
    | 'Katalys'
    | 'GrowthChannel'
    | 'Renshu';

  /**
   * Copy allowed event associations. Defaults to true. Cross-type clones always copy
   * allowed events and supported event renames, regardless of this value.
   */
  includeAllowedEvents?: boolean;

  /**
   * Copy the source mappings. Defaults to true for same-type clones. Cross-type
   * clones create the target default mapping and copy supported event renames only,
   * regardless of this value.
   */
  includeMappings?: boolean;

  /**
   * Copy source settings. Defaults to true for same-type clones. Cross-type clones
   * never copy settings or credentials, regardless of this value.
   */
  includeSettings?: boolean;
}

export declare namespace Destinations {
  export {
    type DestinationListResponse as DestinationListResponse,
    type DestinationCreateResponse as DestinationCreateResponse,
    type DestinationRetrieveResponse as DestinationRetrieveResponse,
    type DestinationUpdateResponse as DestinationUpdateResponse,
    type DestinationDeleteResponse as DestinationDeleteResponse,
    type DestinationCloneResponse as DestinationCloneResponse,
    type DestinationTypesResponse as DestinationTypesResponse,
    type DestinationHealthResponse as DestinationHealthResponse,
    type DestinationListResponsesCursor as DestinationListResponsesCursor,
    type DestinationListParams as DestinationListParams,
    type DestinationCreateParams as DestinationCreateParams,
    type DestinationUpdateParams as DestinationUpdateParams,
    type DestinationCloneParams as DestinationCloneParams,
  };
}
