// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class ShortLinks extends APIResource {
  /**
   * List links managed through Short Links for this account, newest first unless
   * `sort` says otherwise. Ordinary Redirect Tracking sources and legacy links
   * without a saved short-link design are excluded. Supports cursor pagination and
   * optional `status`, `nameContains`, and `search` filters. Search matches names,
   * destinations, and codes. Each entity bundles the destination URL, code, path
   * format, and QR/campaign design. Requires API-key scope or current OAuth user
   * permission: source:list
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const shortLinkListResponse of client.shortLinks.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: ShortLinkListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ShortLinkListResponsesCursor, ShortLinkListResponse> {
    return this._client.getAPIList('/rest/v1/short-links', Cursor<ShortLinkListResponse>, {
      query,
      ...options,
    });
  }

  /**
   * Create a short link (QR code / redirect) with its destination, campaign tags,
   * and QR styling in a single call. Send `code` to choose the public code, or omit
   * it to get a generated one. All body fields are optional: send `{}` to create an
   * unconfigured link and fill it in later with PATCH. A new short link redirects
   * once it is published: send its id in `includeSources` to
   * `POST /rest/v1/versions`, which publishes only that link and leaves other drafts
   * alone. To create many links, use `POST /rest/v1/short-links/batch`. Requires
   * API-key scope or current OAuth user permission: source:create
   *
   * @example
   * ```ts
   * const shortLink = await client.shortLinks.create();
   * ```
   */
  create(
    body: ShortLinkCreateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ShortLinkCreateResponse> {
    return this._client.post('/rest/v1/short-links', { body, ...options });
  }

  /**
   * Fetch a single short link by id, including its destination, code, composed
   * `shortUrl`, and QR/campaign design. Returns 404 when no short link matches the
   * id or it belongs to a different account. Requires API-key scope or current OAuth
   * user permission: source:view
   *
   * @example
   * ```ts
   * const shortLink = await client.shortLinks.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<ShortLinkRetrieveResponse> {
    return this._client.get(path`/rest/v1/short-links/${id}`, options);
  }

  /**
   * Partially update a short link. Only the fields you send are changed; omitted
   * fields are unchanged. Send explicit `null` to clear `redirectUrl` or
   * `expiresAt`. The `utm` and `qr` objects are replaced wholesale when sent. `code`
   * can change only until the link is first published. Changes take effect after
   * publishing: send the link id in `includeSources` to `POST /rest/v1/versions`.
   * Returns the full short link entity after the update. Requires API-key scope or
   * current OAuth user permission: source:update
   *
   * @example
   * ```ts
   * const shortLink = await client.shortLinks.update('id');
   * ```
   */
  update(
    id: string,
    body: ShortLinkUpdateParams,
    options?: RequestOptions,
  ): APIPromise<ShortLinkUpdateResponse> {
    return this._client.patch(path`/rest/v1/short-links/${id}`, { body, ...options });
  }

  /**
   * Delete a short link and its QR/campaign design. After deletion the short URL
   * stops resolving on the next publish. Requires API-key scope or current OAuth
   * user permission: source:delete
   *
   * @example
   * ```ts
   * const shortLink = await client.shortLinks.delete('id');
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<ShortLinkDeleteResponse> {
    return this._client.delete(path`/rest/v1/short-links/${id}`, options);
  }

  /**
   * Create up to 200 short links in one call. Each link succeeds or fails on its
   * own, so a 200 response can include failures: check `failedCount`, then read
   * `error` on each result. A malformed link returns 400 and creates nothing. Give
   * each link its own `code` if you may retry: a link that already exists then fails
   * with `SHORT_LINK_CODE_TAKEN` instead of being created twice. New links redirect
   * once published: send the created ids in `includeSources` to
   * `POST /rest/v1/versions`, which publishes only those links and leaves other
   * drafts alone. Requires API-key scope or current OAuth user permission:
   * source:create
   *
   * @example
   * ```ts
   * const response = await client.shortLinks.batch({
   *   links: [{}],
   * });
   * ```
   */
  batch(body: ShortLinkBatchParams, options?: RequestOptions): APIPromise<ShortLinkBatchResponse> {
    return this._client.post('/rest/v1/short-links/batch', { body, ...options });
  }

  /**
   * Duplicate a short link with its campaign tags and QR styling. The copy starts
   * disabled with a new code. Requires permission to view the original and create a
   * source. Requires API-key scope or current OAuth user permission: source:create,
   * source:view
   *
   * @example
   * ```ts
   * const response = await client.shortLinks.clone('id');
   * ```
   */
  clone(id: string, options?: RequestOptions): APIPromise<ShortLinkCloneResponse> {
    return this._client.post(path`/rest/v1/short-links/${id}/clone`, options);
  }

  /**
   * Aggregate click analytics across every short link that shares a campaign tag
   * (`utm.campaign`), in the same shape as `GET /rest/v1/short-links/{id}/results`.
   * A campaign with no clicks in the window returns zeros. Requires the
   * `shortlink:reporting` scope. Requires API-key scope or current OAuth user
   * permission: shortlink:reporting
   *
   * @example
   * ```ts
   * const response = await client.shortLinks.campaignResults({
   *   campaign: 'spring_sale',
   *   from: '2026-06-01',
   *   to: '2026-06-30',
   * });
   * ```
   */
  campaignResults(
    query: ShortLinkCampaignResultsParams,
    options?: RequestOptions,
  ): APIPromise<ShortLinkCampaignResultsResponse> {
    return this._client.get('/rest/v1/short-links/campaign-results', { query, ...options });
  }

  /**
   * Aggregate click analytics for a short link over a date window: total and unique
   * clicks, a time series (daily or hourly), and breakdowns by country, city, and
   * device. QR scans are counted as clicks. Pass `from`/`to` as UTC calendar days
   * (`YYYY-MM-DD`); set `granularity=HOURLY` for hourly buckets and
   * `excludeBots=false` to include bot traffic. Requires the `shortlink:reporting`
   * scope, which is gated separately because analytics data is PHI-bearing. Requires
   * API-key scope or current OAuth user permission: shortlink:reporting
   *
   * @example
   * ```ts
   * const response = await client.shortLinks.results('id', {
   *   from: '2026-06-01',
   *   to: '2026-06-30',
   * });
   * ```
   */
  results(
    id: string,
    query: ShortLinkResultsParams,
    options?: RequestOptions,
  ): APIPromise<ShortLinkResultsResponse> {
    return this._client.get(path`/rest/v1/short-links/${id}/results`, { query, ...options });
  }
}

export type ShortLinkListResponsesCursor = Cursor<ShortLinkListResponse>;

export interface ShortLinkListResponse {
  id: string;

  /**
   * Organization id that owns this short link.
   */
  accountId: string;

  createdAt: string;

  /**
   * Whether saved published design campaign tags are added to the destination when
   * enabled. Existing destination UTMs stay unchanged. Defaults to true for new
   * short links and false for existing links without a stored setting.
   */
  forwardUtmToDestination: boolean;

  /**
   * Short link status. A disabled link does not redirect.
   */
  status: 'Disabled' | 'Enabled';

  /**
   * When the link stops redirecting, as an RFC 3339 timestamp. Changes take effect
   * after publishing.
   */
  expiresAt?: string | null;

  /**
   * Whether the code was chosen by a caller instead of generated.
   */
  hasCustomShortLinkCode?: boolean | null;

  /**
   * Whether this short link exists in the currently published version. An
   * unpublished short link does not redirect.
   */
  isPublished?: boolean | null;

  name?: string | null;

  /**
   * The short code in the public URL (`/r/{pixel}` for new links).
   */
  pixel?: string | null;

  /**
   * The destination URL this short link redirects to.
   */
  redirectUrl?: string | null;

  /**
   * The public code embedded in the short-link URL.
   */
  shortLinkCode?: string | null;

  /**
   * QR styling and campaign tags. New links include an empty design; legacy
   * redirects may return null.
   */
  shortLinkDesign?: ShortLinkListResponse.ShortLinkDesign | null;

  /**
   * The public short-link URL that the QR encodes and callers share. New links use
   * `/r/{pixel}`. Also resolves on branded custom domains configured for the
   * account.
   */
  shortUrl?: string | null;
}

export namespace ShortLinkListResponse {
  /**
   * QR styling and campaign tags. New links include an empty design; legacy
   * redirects may return null.
   */
  export interface ShortLinkDesign {
    qr?: ShortLinkDesign.Qr | null;

    utm?: ShortLinkDesign.Utm | null;
  }

  export namespace ShortLinkDesign {
    export interface Qr {
      /**
       * Background color.
       */
      bgColor?: string | null;

      /**
       * Finder (corner) dot shape.
       */
      cornerDotStyle?: string | null;

      /**
       * Finder (corner) square shape.
       */
      cornerSquareStyle?: string | null;

      /**
       * Module shape.
       */
      dotStyle?: string | null;

      /**
       * Foreground (module) color.
       */
      fgColor?: string | null;

      /**
       * Download frame.
       */
      frameShape?: string | null;

      /**
       * A two-stop gradient fill for the QR modules.
       */
      gradient?: Qr.Gradient | null;

      /**
       * Base64 data URL of a centered logo overlay.
       */
      logo?: string | null;

      /**
       * Logo size as a fraction of the QR (0 to 0.4).
       */
      logoSizeRatio?: number | null;

      /**
       * The selected preset theme id.
       */
      theme?: string | null;

      /**
       * When true, the background is exported transparent.
       */
      transparentBackground?: boolean | null;
    }

    export namespace Qr {
      /**
       * A two-stop gradient fill for the QR modules.
       */
      export interface Gradient {
        /**
         * Gradient end color.
         */
        endColor: string;

        /**
         * Gradient start color.
         */
        startColor: string;

        /**
         * Gradient type: `linear` or `radial`.
         */
        type: string;

        /**
         * Rotation in radians (linear gradients only).
         */
        rotation?: number | null;
      }
    }

    export interface Utm {
      /**
       * The `utm_campaign` value recorded for the link.
       */
      campaign?: string | null;

      /**
       * The `utm_content` value.
       */
      content?: string | null;

      /**
       * The `utm_medium` value.
       */
      medium?: string | null;

      /**
       * The `utm_source` value.
       */
      source?: string | null;

      /**
       * The `utm_term` value.
       */
      term?: string | null;
    }
  }
}

export interface ShortLinkCreateResponse {
  id: string;

  /**
   * Organization id that owns this short link.
   */
  accountId: string;

  createdAt: string;

  /**
   * Whether saved published design campaign tags are added to the destination when
   * enabled. Existing destination UTMs stay unchanged. Defaults to true for new
   * short links and false for existing links without a stored setting.
   */
  forwardUtmToDestination: boolean;

  /**
   * Short link status. A disabled link does not redirect.
   */
  status: 'Disabled' | 'Enabled';

  /**
   * When the link stops redirecting, as an RFC 3339 timestamp. Changes take effect
   * after publishing.
   */
  expiresAt?: string | null;

  /**
   * Whether the code was chosen by a caller instead of generated.
   */
  hasCustomShortLinkCode?: boolean | null;

  /**
   * Whether this short link exists in the currently published version. An
   * unpublished short link does not redirect.
   */
  isPublished?: boolean | null;

  name?: string | null;

  /**
   * The short code in the public URL (`/r/{pixel}` for new links).
   */
  pixel?: string | null;

  /**
   * The destination URL this short link redirects to.
   */
  redirectUrl?: string | null;

  /**
   * The public code embedded in the short-link URL.
   */
  shortLinkCode?: string | null;

  /**
   * QR styling and campaign tags. New links include an empty design; legacy
   * redirects may return null.
   */
  shortLinkDesign?: ShortLinkCreateResponse.ShortLinkDesign | null;

  /**
   * The public short-link URL that the QR encodes and callers share. New links use
   * `/r/{pixel}`. Also resolves on branded custom domains configured for the
   * account.
   */
  shortUrl?: string | null;
}

export namespace ShortLinkCreateResponse {
  /**
   * QR styling and campaign tags. New links include an empty design; legacy
   * redirects may return null.
   */
  export interface ShortLinkDesign {
    qr?: ShortLinkDesign.Qr | null;

    utm?: ShortLinkDesign.Utm | null;
  }

  export namespace ShortLinkDesign {
    export interface Qr {
      /**
       * Background color.
       */
      bgColor?: string | null;

      /**
       * Finder (corner) dot shape.
       */
      cornerDotStyle?: string | null;

      /**
       * Finder (corner) square shape.
       */
      cornerSquareStyle?: string | null;

      /**
       * Module shape.
       */
      dotStyle?: string | null;

      /**
       * Foreground (module) color.
       */
      fgColor?: string | null;

      /**
       * Download frame.
       */
      frameShape?: string | null;

      /**
       * A two-stop gradient fill for the QR modules.
       */
      gradient?: Qr.Gradient | null;

      /**
       * Base64 data URL of a centered logo overlay.
       */
      logo?: string | null;

      /**
       * Logo size as a fraction of the QR (0 to 0.4).
       */
      logoSizeRatio?: number | null;

      /**
       * The selected preset theme id.
       */
      theme?: string | null;

      /**
       * When true, the background is exported transparent.
       */
      transparentBackground?: boolean | null;
    }

    export namespace Qr {
      /**
       * A two-stop gradient fill for the QR modules.
       */
      export interface Gradient {
        /**
         * Gradient end color.
         */
        endColor: string;

        /**
         * Gradient start color.
         */
        startColor: string;

        /**
         * Gradient type: `linear` or `radial`.
         */
        type: string;

        /**
         * Rotation in radians (linear gradients only).
         */
        rotation?: number | null;
      }
    }

    export interface Utm {
      /**
       * The `utm_campaign` value recorded for the link.
       */
      campaign?: string | null;

      /**
       * The `utm_content` value.
       */
      content?: string | null;

      /**
       * The `utm_medium` value.
       */
      medium?: string | null;

      /**
       * The `utm_source` value.
       */
      source?: string | null;

      /**
       * The `utm_term` value.
       */
      term?: string | null;
    }
  }
}

export interface ShortLinkRetrieveResponse {
  id: string;

  /**
   * Organization id that owns this short link.
   */
  accountId: string;

  createdAt: string;

  /**
   * Whether saved published design campaign tags are added to the destination when
   * enabled. Existing destination UTMs stay unchanged. Defaults to true for new
   * short links and false for existing links without a stored setting.
   */
  forwardUtmToDestination: boolean;

  /**
   * Short link status. A disabled link does not redirect.
   */
  status: 'Disabled' | 'Enabled';

  /**
   * When the link stops redirecting, as an RFC 3339 timestamp. Changes take effect
   * after publishing.
   */
  expiresAt?: string | null;

  /**
   * Whether the code was chosen by a caller instead of generated.
   */
  hasCustomShortLinkCode?: boolean | null;

  /**
   * Whether this short link exists in the currently published version. An
   * unpublished short link does not redirect.
   */
  isPublished?: boolean | null;

  name?: string | null;

  /**
   * The short code in the public URL (`/r/{pixel}` for new links).
   */
  pixel?: string | null;

  /**
   * The destination URL this short link redirects to.
   */
  redirectUrl?: string | null;

  /**
   * The public code embedded in the short-link URL.
   */
  shortLinkCode?: string | null;

  /**
   * QR styling and campaign tags. New links include an empty design; legacy
   * redirects may return null.
   */
  shortLinkDesign?: ShortLinkRetrieveResponse.ShortLinkDesign | null;

  /**
   * The public short-link URL that the QR encodes and callers share. New links use
   * `/r/{pixel}`. Also resolves on branded custom domains configured for the
   * account.
   */
  shortUrl?: string | null;
}

export namespace ShortLinkRetrieveResponse {
  /**
   * QR styling and campaign tags. New links include an empty design; legacy
   * redirects may return null.
   */
  export interface ShortLinkDesign {
    qr?: ShortLinkDesign.Qr | null;

    utm?: ShortLinkDesign.Utm | null;
  }

  export namespace ShortLinkDesign {
    export interface Qr {
      /**
       * Background color.
       */
      bgColor?: string | null;

      /**
       * Finder (corner) dot shape.
       */
      cornerDotStyle?: string | null;

      /**
       * Finder (corner) square shape.
       */
      cornerSquareStyle?: string | null;

      /**
       * Module shape.
       */
      dotStyle?: string | null;

      /**
       * Foreground (module) color.
       */
      fgColor?: string | null;

      /**
       * Download frame.
       */
      frameShape?: string | null;

      /**
       * A two-stop gradient fill for the QR modules.
       */
      gradient?: Qr.Gradient | null;

      /**
       * Base64 data URL of a centered logo overlay.
       */
      logo?: string | null;

      /**
       * Logo size as a fraction of the QR (0 to 0.4).
       */
      logoSizeRatio?: number | null;

      /**
       * The selected preset theme id.
       */
      theme?: string | null;

      /**
       * When true, the background is exported transparent.
       */
      transparentBackground?: boolean | null;
    }

    export namespace Qr {
      /**
       * A two-stop gradient fill for the QR modules.
       */
      export interface Gradient {
        /**
         * Gradient end color.
         */
        endColor: string;

        /**
         * Gradient start color.
         */
        startColor: string;

        /**
         * Gradient type: `linear` or `radial`.
         */
        type: string;

        /**
         * Rotation in radians (linear gradients only).
         */
        rotation?: number | null;
      }
    }

    export interface Utm {
      /**
       * The `utm_campaign` value recorded for the link.
       */
      campaign?: string | null;

      /**
       * The `utm_content` value.
       */
      content?: string | null;

      /**
       * The `utm_medium` value.
       */
      medium?: string | null;

      /**
       * The `utm_source` value.
       */
      source?: string | null;

      /**
       * The `utm_term` value.
       */
      term?: string | null;
    }
  }
}

export interface ShortLinkUpdateResponse {
  id: string;

  /**
   * Organization id that owns this short link.
   */
  accountId: string;

  createdAt: string;

  /**
   * Whether saved published design campaign tags are added to the destination when
   * enabled. Existing destination UTMs stay unchanged. Defaults to true for new
   * short links and false for existing links without a stored setting.
   */
  forwardUtmToDestination: boolean;

  /**
   * Short link status. A disabled link does not redirect.
   */
  status: 'Disabled' | 'Enabled';

  /**
   * When the link stops redirecting, as an RFC 3339 timestamp. Changes take effect
   * after publishing.
   */
  expiresAt?: string | null;

  /**
   * Whether the code was chosen by a caller instead of generated.
   */
  hasCustomShortLinkCode?: boolean | null;

  /**
   * Whether this short link exists in the currently published version. An
   * unpublished short link does not redirect.
   */
  isPublished?: boolean | null;

  name?: string | null;

  /**
   * The short code in the public URL (`/r/{pixel}` for new links).
   */
  pixel?: string | null;

  /**
   * The destination URL this short link redirects to.
   */
  redirectUrl?: string | null;

  /**
   * The public code embedded in the short-link URL.
   */
  shortLinkCode?: string | null;

  /**
   * QR styling and campaign tags. New links include an empty design; legacy
   * redirects may return null.
   */
  shortLinkDesign?: ShortLinkUpdateResponse.ShortLinkDesign | null;

  /**
   * The public short-link URL that the QR encodes and callers share. New links use
   * `/r/{pixel}`. Also resolves on branded custom domains configured for the
   * account.
   */
  shortUrl?: string | null;
}

export namespace ShortLinkUpdateResponse {
  /**
   * QR styling and campaign tags. New links include an empty design; legacy
   * redirects may return null.
   */
  export interface ShortLinkDesign {
    qr?: ShortLinkDesign.Qr | null;

    utm?: ShortLinkDesign.Utm | null;
  }

  export namespace ShortLinkDesign {
    export interface Qr {
      /**
       * Background color.
       */
      bgColor?: string | null;

      /**
       * Finder (corner) dot shape.
       */
      cornerDotStyle?: string | null;

      /**
       * Finder (corner) square shape.
       */
      cornerSquareStyle?: string | null;

      /**
       * Module shape.
       */
      dotStyle?: string | null;

      /**
       * Foreground (module) color.
       */
      fgColor?: string | null;

      /**
       * Download frame.
       */
      frameShape?: string | null;

      /**
       * A two-stop gradient fill for the QR modules.
       */
      gradient?: Qr.Gradient | null;

      /**
       * Base64 data URL of a centered logo overlay.
       */
      logo?: string | null;

      /**
       * Logo size as a fraction of the QR (0 to 0.4).
       */
      logoSizeRatio?: number | null;

      /**
       * The selected preset theme id.
       */
      theme?: string | null;

      /**
       * When true, the background is exported transparent.
       */
      transparentBackground?: boolean | null;
    }

    export namespace Qr {
      /**
       * A two-stop gradient fill for the QR modules.
       */
      export interface Gradient {
        /**
         * Gradient end color.
         */
        endColor: string;

        /**
         * Gradient start color.
         */
        startColor: string;

        /**
         * Gradient type: `linear` or `radial`.
         */
        type: string;

        /**
         * Rotation in radians (linear gradients only).
         */
        rotation?: number | null;
      }
    }

    export interface Utm {
      /**
       * The `utm_campaign` value recorded for the link.
       */
      campaign?: string | null;

      /**
       * The `utm_content` value.
       */
      content?: string | null;

      /**
       * The `utm_medium` value.
       */
      medium?: string | null;

      /**
       * The `utm_source` value.
       */
      source?: string | null;

      /**
       * The `utm_term` value.
       */
      term?: string | null;
    }
  }
}

export interface ShortLinkDeleteResponse {
  deleted: true;
}

export interface ShortLinkBatchResponse {
  /**
   * How many links were created.
   */
  createdCount: number;

  /**
   * How many links were not created.
   */
  failedCount: number;

  /**
   * One result per submitted link, in the order sent.
   */
  results: Array<ShortLinkBatchResponse.Result>;
}

export namespace ShortLinkBatchResponse {
  export interface Result {
    /**
     * Why the link was not created, or null.
     */
    error: Result.Error | null;

    /**
     * Position of this link in the submitted `links`, from 0.
     */
    index: number;

    /**
     * The created link, or null when it was not created.
     */
    link: Result.Link | null;
  }

  export namespace Result {
    /**
     * Why the link was not created, or null.
     */
    export interface Error {
      /**
       * Stable reason such as `SHORT_LINK_CODE_TAKEN`, or null.
       */
      code: string | null;

      message: string;
    }

    /**
     * The created link, or null when it was not created.
     */
    export interface Link {
      id: string;

      name?: string | null;

      /**
       * The destination URL this short link redirects to.
       */
      redirectUrl?: string | null;

      /**
       * The public code embedded in the short-link URL.
       */
      shortLinkCode?: string | null;

      /**
       * The public short-link URL that the QR encodes and callers share. New links use
       * `/r/{pixel}`. Also resolves on branded custom domains configured for the
       * account.
       */
      shortUrl?: string | null;
    }
  }
}

export interface ShortLinkCloneResponse {
  id: string;

  /**
   * Organization id that owns this short link.
   */
  accountId: string;

  createdAt: string;

  /**
   * Whether saved published design campaign tags are added to the destination when
   * enabled. Existing destination UTMs stay unchanged. Defaults to true for new
   * short links and false for existing links without a stored setting.
   */
  forwardUtmToDestination: boolean;

  /**
   * Short link status. A disabled link does not redirect.
   */
  status: 'Disabled' | 'Enabled';

  /**
   * When the link stops redirecting, as an RFC 3339 timestamp. Changes take effect
   * after publishing.
   */
  expiresAt?: string | null;

  /**
   * Whether the code was chosen by a caller instead of generated.
   */
  hasCustomShortLinkCode?: boolean | null;

  /**
   * Whether this short link exists in the currently published version. An
   * unpublished short link does not redirect.
   */
  isPublished?: boolean | null;

  name?: string | null;

  /**
   * The short code in the public URL (`/r/{pixel}` for new links).
   */
  pixel?: string | null;

  /**
   * The destination URL this short link redirects to.
   */
  redirectUrl?: string | null;

  /**
   * The public code embedded in the short-link URL.
   */
  shortLinkCode?: string | null;

  /**
   * QR styling and campaign tags. New links include an empty design; legacy
   * redirects may return null.
   */
  shortLinkDesign?: ShortLinkCloneResponse.ShortLinkDesign | null;

  /**
   * The public short-link URL that the QR encodes and callers share. New links use
   * `/r/{pixel}`. Also resolves on branded custom domains configured for the
   * account.
   */
  shortUrl?: string | null;
}

export namespace ShortLinkCloneResponse {
  /**
   * QR styling and campaign tags. New links include an empty design; legacy
   * redirects may return null.
   */
  export interface ShortLinkDesign {
    qr?: ShortLinkDesign.Qr | null;

    utm?: ShortLinkDesign.Utm | null;
  }

  export namespace ShortLinkDesign {
    export interface Qr {
      /**
       * Background color.
       */
      bgColor?: string | null;

      /**
       * Finder (corner) dot shape.
       */
      cornerDotStyle?: string | null;

      /**
       * Finder (corner) square shape.
       */
      cornerSquareStyle?: string | null;

      /**
       * Module shape.
       */
      dotStyle?: string | null;

      /**
       * Foreground (module) color.
       */
      fgColor?: string | null;

      /**
       * Download frame.
       */
      frameShape?: string | null;

      /**
       * A two-stop gradient fill for the QR modules.
       */
      gradient?: Qr.Gradient | null;

      /**
       * Base64 data URL of a centered logo overlay.
       */
      logo?: string | null;

      /**
       * Logo size as a fraction of the QR (0 to 0.4).
       */
      logoSizeRatio?: number | null;

      /**
       * The selected preset theme id.
       */
      theme?: string | null;

      /**
       * When true, the background is exported transparent.
       */
      transparentBackground?: boolean | null;
    }

    export namespace Qr {
      /**
       * A two-stop gradient fill for the QR modules.
       */
      export interface Gradient {
        /**
         * Gradient end color.
         */
        endColor: string;

        /**
         * Gradient start color.
         */
        startColor: string;

        /**
         * Gradient type: `linear` or `radial`.
         */
        type: string;

        /**
         * Rotation in radians (linear gradients only).
         */
        rotation?: number | null;
      }
    }

    export interface Utm {
      /**
       * The `utm_campaign` value recorded for the link.
       */
      campaign?: string | null;

      /**
       * The `utm_content` value.
       */
      content?: string | null;

      /**
       * The `utm_medium` value.
       */
      medium?: string | null;

      /**
       * The `utm_source` value.
       */
      source?: string | null;

      /**
       * The `utm_term` value.
       */
      term?: string | null;
    }
  }
}

export interface ShortLinkCampaignResultsResponse {
  devices: Array<ShortLinkCampaignResultsResponse.Device>;

  geoByCity: Array<ShortLinkCampaignResultsResponse.GeoByCity>;

  geoByCountry: Array<ShortLinkCampaignResultsResponse.GeoByCountry>;

  timeSeries: Array<ShortLinkCampaignResultsResponse.TimeSeries>;

  totalClicks: number;

  uniqueClicks: number;
}

export namespace ShortLinkCampaignResultsResponse {
  export interface Device {
    clicks: number;

    name: string;

    uniqueClicks: number;
  }

  export interface GeoByCity {
    clicks: number;

    name: string;

    uniqueClicks: number;
  }

  export interface GeoByCountry {
    clicks: number;

    name: string;

    uniqueClicks: number;
  }

  export interface TimeSeries {
    clicks: number;

    period: string;

    uniqueClicks: number;
  }
}

export interface ShortLinkResultsResponse {
  devices: Array<ShortLinkResultsResponse.Device>;

  geoByCity: Array<ShortLinkResultsResponse.GeoByCity>;

  geoByCountry: Array<ShortLinkResultsResponse.GeoByCountry>;

  timeSeries: Array<ShortLinkResultsResponse.TimeSeries>;

  totalClicks: number;

  uniqueClicks: number;
}

export namespace ShortLinkResultsResponse {
  export interface Device {
    clicks: number;

    name: string;

    uniqueClicks: number;
  }

  export interface GeoByCity {
    clicks: number;

    name: string;

    uniqueClicks: number;
  }

  export interface GeoByCountry {
    clicks: number;

    name: string;

    uniqueClicks: number;
  }

  export interface TimeSeries {
    clicks: number;

    period: string;

    uniqueClicks: number;
  }
}

export interface ShortLinkListParams extends CursorParams {
  /**
   * Case-insensitive substring filter on the short link name.
   */
  nameContains?: string;

  /**
   * Case-insensitive search across name, destination URL, and public code. Use it to
   * find the link behind a code or URL.
   */
  search?: string;

  /**
   * Order of the whole list. Names ignore case and accents and read digits as
   * numbers. Omitted sorts newest first. Keep it the same while paging.
   */
  sort?: 'NAME_ASC' | 'NAME_DESC' | 'CREATED_ASC' | 'CREATED_DESC' | 'UPDATED_ASC' | 'UPDATED_DESC';

  /**
   * Filter by short link status.
   */
  status?: 'Disabled' | 'Enabled';
}

export interface ShortLinkCreateParams {
  /**
   * Custom code for the public URL: 3 to 50 lowercase letters, numbers, and single
   * hyphens. Codes are shared by every account, so one may already be taken. Omit to
   * get a generated code.
   */
  code?: string | null;

  /**
   * When enabled, add saved published design campaign tags to the destination after
   * publishing. Defaults to true when omitted; null is rejected.
   */
  forwardUtmToDestination?: boolean;

  /**
   * Human-readable name. Also sent as the tracked event name on every click or scan.
   */
  name?: string | null;

  /**
   * QR code visual styling.
   */
  qr?: ShortLinkCreateParams.Qr | null;

  /**
   * Destination URL the short link redirects to. Must be an http or https URL.
   */
  redirectUrl?: string | null;

  /**
   * Campaign (UTM) tags recorded when the link is opened.
   */
  utm?: ShortLinkCreateParams.Utm | null;
}

export namespace ShortLinkCreateParams {
  /**
   * QR code visual styling.
   */
  export interface Qr {
    /**
     * Background color.
     */
    bgColor?: string | null;

    /**
     * Finder (corner) dot shape.
     */
    cornerDotStyle?: 'square' | 'dot' | null;

    /**
     * Finder (corner) square shape.
     */
    cornerSquareStyle?: 'square' | 'dot' | 'extra-rounded' | null;

    /**
     * Module shape.
     */
    dotStyle?: 'square' | 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'extra-rounded' | null;

    /**
     * Foreground (module) color.
     */
    fgColor?: string | null;

    /**
     * Download frame.
     */
    frameShape?: 'square' | 'rounded' | 'circle' | null;

    /**
     * A two-stop gradient fill for the QR modules.
     */
    gradient?: Qr.Gradient | null;

    /**
     * Base64 data URL of a centered logo overlay.
     */
    logo?: string | null;

    /**
     * Logo size as a fraction of the QR.
     */
    logoSizeRatio?: number | null;

    /**
     * The selected preset theme id.
     */
    theme?: string | null;

    /**
     * When true, the background is exported transparent.
     */
    transparentBackground?: boolean | null;
  }

  export namespace Qr {
    /**
     * A two-stop gradient fill for the QR modules.
     */
    export interface Gradient {
      /**
       * Gradient end color.
       */
      endColor: string;

      /**
       * Gradient start color.
       */
      startColor: string;

      /**
       * Gradient type.
       */
      type: 'linear' | 'radial';

      /**
       * Rotation in radians (linear gradients only).
       */
      rotation?: number | null;
    }
  }

  /**
   * Campaign (UTM) tags recorded when the link is opened.
   */
  export interface Utm {
    /**
     * The `utm_campaign` value recorded for the link.
     */
    campaign?: string | null;

    /**
     * The `utm_content` value.
     */
    content?: string | null;

    /**
     * The `utm_medium` value.
     */
    medium?: string | null;

    /**
     * The `utm_source` value.
     */
    source?: string | null;

    /**
     * The `utm_term` value.
     */
    term?: string | null;
  }
}

export interface ShortLinkUpdateParams {
  /**
   * Replace the code of a link that has never been published. Once published,
   * changing it returns 409. Custom code for the public URL: 3 to 50 lowercase
   * letters, numbers, and single hyphens. Codes are shared by every account, so one
   * may already be taken. Omit to get a generated code.
   */
  code?: string | null;

  /**
   * When the link stops redirecting, as an RFC 3339 timestamp with an offset, for
   * example `2027-06-01T12:00:00Z`. Send `null` to clear it.
   */
  expiresAt?: string | null;

  /**
   * When enabled, add saved published design campaign tags to the destination after
   * publishing. Omit to leave unchanged; null is rejected.
   */
  forwardUtmToDestination?: boolean;

  /**
   * Updated human-readable name.
   */
  name?: string | null;

  /**
   * QR code visual styling. Replaced as a whole when sent; send `null` to clear.
   */
  qr?: ShortLinkUpdateParams.Qr | null;

  /**
   * Destination URL the short link redirects to. Must be an http or https URL. Send
   * `null` to clear it.
   */
  redirectUrl?: string | null;

  /**
   * Whether the short link redirects. Omit to leave it unchanged; `null` is
   * rejected.
   */
  status?: 'Disabled' | 'Enabled';

  /**
   * Campaign (UTM) tags. Replaced as a whole when sent; send `null` to clear.
   */
  utm?: ShortLinkUpdateParams.Utm | null;
}

export namespace ShortLinkUpdateParams {
  /**
   * QR code visual styling. Replaced as a whole when sent; send `null` to clear.
   */
  export interface Qr {
    /**
     * Background color.
     */
    bgColor?: string | null;

    /**
     * Finder (corner) dot shape.
     */
    cornerDotStyle?: 'square' | 'dot' | null;

    /**
     * Finder (corner) square shape.
     */
    cornerSquareStyle?: 'square' | 'dot' | 'extra-rounded' | null;

    /**
     * Module shape.
     */
    dotStyle?: 'square' | 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'extra-rounded' | null;

    /**
     * Foreground (module) color.
     */
    fgColor?: string | null;

    /**
     * Download frame.
     */
    frameShape?: 'square' | 'rounded' | 'circle' | null;

    /**
     * A two-stop gradient fill for the QR modules.
     */
    gradient?: Qr.Gradient | null;

    /**
     * Base64 data URL of a centered logo overlay.
     */
    logo?: string | null;

    /**
     * Logo size as a fraction of the QR.
     */
    logoSizeRatio?: number | null;

    /**
     * The selected preset theme id.
     */
    theme?: string | null;

    /**
     * When true, the background is exported transparent.
     */
    transparentBackground?: boolean | null;
  }

  export namespace Qr {
    /**
     * A two-stop gradient fill for the QR modules.
     */
    export interface Gradient {
      /**
       * Gradient end color.
       */
      endColor: string;

      /**
       * Gradient start color.
       */
      startColor: string;

      /**
       * Gradient type.
       */
      type: 'linear' | 'radial';

      /**
       * Rotation in radians (linear gradients only).
       */
      rotation?: number | null;
    }
  }

  /**
   * Campaign (UTM) tags. Replaced as a whole when sent; send `null` to clear.
   */
  export interface Utm {
    /**
     * The `utm_campaign` value recorded for the link.
     */
    campaign?: string | null;

    /**
     * The `utm_content` value.
     */
    content?: string | null;

    /**
     * The `utm_medium` value.
     */
    medium?: string | null;

    /**
     * The `utm_source` value.
     */
    source?: string | null;

    /**
     * The `utm_term` value.
     */
    term?: string | null;
  }
}

export interface ShortLinkBatchParams {
  /**
   * The links to create, 1 to 200. Each takes the same fields as a single create.
   */
  links: Array<ShortLinkBatchParams.Link>;
}

export namespace ShortLinkBatchParams {
  export interface Link {
    /**
     * Custom code for the public URL: 3 to 50 lowercase letters, numbers, and single
     * hyphens. Codes are shared by every account, so one may already be taken. Omit to
     * get a generated code.
     */
    code?: string | null;

    /**
     * When enabled, add saved published design campaign tags to the destination after
     * publishing. Defaults to true when omitted; null is rejected.
     */
    forwardUtmToDestination?: boolean;

    /**
     * Human-readable name. Also sent as the tracked event name on every click or scan.
     */
    name?: string | null;

    /**
     * QR code visual styling.
     */
    qr?: Link.Qr | null;

    /**
     * Destination URL the short link redirects to. Must be an http or https URL.
     */
    redirectUrl?: string | null;

    /**
     * Campaign (UTM) tags recorded when the link is opened.
     */
    utm?: Link.Utm | null;
  }

  export namespace Link {
    /**
     * QR code visual styling.
     */
    export interface Qr {
      /**
       * Background color.
       */
      bgColor?: string | null;

      /**
       * Finder (corner) dot shape.
       */
      cornerDotStyle?: 'square' | 'dot' | null;

      /**
       * Finder (corner) square shape.
       */
      cornerSquareStyle?: 'square' | 'dot' | 'extra-rounded' | null;

      /**
       * Module shape.
       */
      dotStyle?: 'square' | 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'extra-rounded' | null;

      /**
       * Foreground (module) color.
       */
      fgColor?: string | null;

      /**
       * Download frame.
       */
      frameShape?: 'square' | 'rounded' | 'circle' | null;

      /**
       * A two-stop gradient fill for the QR modules.
       */
      gradient?: Qr.Gradient | null;

      /**
       * Base64 data URL of a centered logo overlay.
       */
      logo?: string | null;

      /**
       * Logo size as a fraction of the QR.
       */
      logoSizeRatio?: number | null;

      /**
       * The selected preset theme id.
       */
      theme?: string | null;

      /**
       * When true, the background is exported transparent.
       */
      transparentBackground?: boolean | null;
    }

    export namespace Qr {
      /**
       * A two-stop gradient fill for the QR modules.
       */
      export interface Gradient {
        /**
         * Gradient end color.
         */
        endColor: string;

        /**
         * Gradient start color.
         */
        startColor: string;

        /**
         * Gradient type.
         */
        type: 'linear' | 'radial';

        /**
         * Rotation in radians (linear gradients only).
         */
        rotation?: number | null;
      }
    }

    /**
     * Campaign (UTM) tags recorded when the link is opened.
     */
    export interface Utm {
      /**
       * The `utm_campaign` value recorded for the link.
       */
      campaign?: string | null;

      /**
       * The `utm_content` value.
       */
      content?: string | null;

      /**
       * The `utm_medium` value.
       */
      medium?: string | null;

      /**
       * The `utm_source` value.
       */
      source?: string | null;

      /**
       * The `utm_term` value.
       */
      term?: string | null;
    }
  }
}

export interface ShortLinkCampaignResultsParams {
  /**
   * The campaign tag (`utm.campaign`) the links share. Matches the whole value and
   * is case-sensitive.
   */
  campaign: string;

  /**
   * First day of the report, a UTC calendar day in `YYYY-MM-DD`.
   */
  from: string;

  /**
   * Last day of the report, a UTC calendar day in `YYYY-MM-DD`. The window can span
   * up to 92 days, or 31 with hourly buckets.
   */
  to: string;

  /**
   * Exclude bot traffic from the counts. Defaults to `true`.
   */
  excludeBots?: boolean;

  /**
   * Time-series bucket size. Defaults to `DAILY`.
   */
  granularity?: 'DAILY' | 'HOURLY';
}

export interface ShortLinkResultsParams {
  /**
   * First day of the report, a UTC calendar day in `YYYY-MM-DD`.
   */
  from: string;

  /**
   * Last day of the report, a UTC calendar day in `YYYY-MM-DD`. The window can span
   * up to 92 days, or 31 with hourly buckets.
   */
  to: string;

  /**
   * Exclude bot traffic from the counts. Defaults to `true`.
   */
  excludeBots?: boolean;

  /**
   * Time-series bucket size. Defaults to `DAILY`.
   */
  granularity?: 'DAILY' | 'HOURLY';
}

export declare namespace ShortLinks {
  export {
    type ShortLinkListResponse as ShortLinkListResponse,
    type ShortLinkCreateResponse as ShortLinkCreateResponse,
    type ShortLinkRetrieveResponse as ShortLinkRetrieveResponse,
    type ShortLinkUpdateResponse as ShortLinkUpdateResponse,
    type ShortLinkDeleteResponse as ShortLinkDeleteResponse,
    type ShortLinkBatchResponse as ShortLinkBatchResponse,
    type ShortLinkCloneResponse as ShortLinkCloneResponse,
    type ShortLinkCampaignResultsResponse as ShortLinkCampaignResultsResponse,
    type ShortLinkResultsResponse as ShortLinkResultsResponse,
    type ShortLinkListResponsesCursor as ShortLinkListResponsesCursor,
    type ShortLinkListParams as ShortLinkListParams,
    type ShortLinkCreateParams as ShortLinkCreateParams,
    type ShortLinkUpdateParams as ShortLinkUpdateParams,
    type ShortLinkBatchParams as ShortLinkBatchParams,
    type ShortLinkCampaignResultsParams as ShortLinkCampaignResultsParams,
    type ShortLinkResultsParams as ShortLinkResultsParams,
  };
}
