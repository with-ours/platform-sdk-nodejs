// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class ShortLinks extends APIResource {
  /**
   * List links managed through Short Links for this account, newest first. Ordinary
   * Redirect Tracking sources and legacy links without a saved short-link design are
   * excluded. Supports cursor pagination and optional `status`, `nameContains`, and
   * `search` filters. Search matches names, destinations, and codes. Each entity
   * bundles the destination URL, immutable code, path format, and QR/campaign
   * design. Requires API-key scope or current OAuth user permission: source:list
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
   * and QR styling in a single call. The server atomically reserves an immutable
   * compact code; `shortUrl` resolves as `/r/{pixel}` without tracking query
   * parameters. All body fields are optional: send `{}` to create an unconfigured
   * link and fill it in later with PATCH. A newly created short link only resolves
   * at the edge once a version is published. Requires API-key scope or current OAuth
   * user permission: source:create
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
   * Fetch a single short link by id, including its destination, immutable code,
   * composed `shortUrl`, and QR/campaign design. Returns 404 when no short link
   * matches the id or it belongs to a different account. Requires API-key scope or
   * current OAuth user permission: source:view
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
   * fields are unchanged. Send explicit `null` to clear `redirectUrl`. The `utm` and
   * `qr` objects are replaced wholesale when sent. Returns the full short link
   * entity after the update. Requires API-key scope or current OAuth user
   * permission: source:update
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
   * Duplicate a short link with its campaign tags and QR styling. The copy starts
   * disabled with a new code. Requires permission to view the original and create a
   * source. Requires API-key scope or current OAuth user permission: source:create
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

  status: 'Disabled' | 'Enabled';

  /**
   * Optional RFC-3339 expiry instant. Expiry changes take effect after the source is
   * published.
   */
  expiresAt?: string | null;

  /**
   * Whether a user selected this code instead of using a generated code.
   */
  hasCustomShortLinkCode?: boolean | null;

  /**
   * Whether this short link exists in the currently published version. An
   * unpublished short link does not resolve at the edge.
   */
  isPublished?: boolean | null;

  name?: string | null;

  /**
   * The immutable short code embedded in the public URL (`/r/{pixel}` for new
   * links). Server-assigned.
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
   * QR styling + campaign tags. New links include an empty design; legacy redirects
   * may return null.
   */
  shortLinkDesign?: ShortLinkListResponse.ShortLinkDesign | null;

  /**
   * The public short-link URL that the QR encodes and callers share. New links use
   * `/r/{pixel}`; tracked event and campaign defaults are stored server-side. Also
   * resolves on branded custom domains configured for the account.
   */
  shortUrl?: string | null;
}

export namespace ShortLinkListResponse {
  /**
   * QR styling + campaign tags. New links include an empty design; legacy redirects
   * may return null.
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
       * Finder (corner) dot shape: `square` or `dot`.
       */
      cornerDotStyle?: string | null;

      /**
       * Finder (corner) square shape: `square`, `dot`, or `extra-rounded`.
       */
      cornerSquareStyle?: string | null;

      /**
       * Module shape: `square`, `rounded`, `dots`, `classy`, `classy-rounded`, or
       * `extra-rounded`.
       */
      dotStyle?: string | null;

      /**
       * Foreground (module) color.
       */
      fgColor?: string | null;

      /**
       * Download frame: `square`, `rounded`, or `circle`.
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
       * Logo size as a fraction of the QR (0–0.4).
       */
      logoSizeRatio?: number | null;

      /**
       * The selected preset theme id, for re-highlighting it in a UI.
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
       * The `utm_campaign` value appended to the tracked short-link URL.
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

  status: 'Disabled' | 'Enabled';

  /**
   * Optional RFC-3339 expiry instant. Expiry changes take effect after the source is
   * published.
   */
  expiresAt?: string | null;

  /**
   * Whether a user selected this code instead of using a generated code.
   */
  hasCustomShortLinkCode?: boolean | null;

  /**
   * Whether this short link exists in the currently published version. An
   * unpublished short link does not resolve at the edge.
   */
  isPublished?: boolean | null;

  name?: string | null;

  /**
   * The immutable short code embedded in the public URL (`/r/{pixel}` for new
   * links). Server-assigned.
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
   * QR styling + campaign tags. New links include an empty design; legacy redirects
   * may return null.
   */
  shortLinkDesign?: ShortLinkCreateResponse.ShortLinkDesign | null;

  /**
   * The public short-link URL that the QR encodes and callers share. New links use
   * `/r/{pixel}`; tracked event and campaign defaults are stored server-side. Also
   * resolves on branded custom domains configured for the account.
   */
  shortUrl?: string | null;
}

export namespace ShortLinkCreateResponse {
  /**
   * QR styling + campaign tags. New links include an empty design; legacy redirects
   * may return null.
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
       * Finder (corner) dot shape: `square` or `dot`.
       */
      cornerDotStyle?: string | null;

      /**
       * Finder (corner) square shape: `square`, `dot`, or `extra-rounded`.
       */
      cornerSquareStyle?: string | null;

      /**
       * Module shape: `square`, `rounded`, `dots`, `classy`, `classy-rounded`, or
       * `extra-rounded`.
       */
      dotStyle?: string | null;

      /**
       * Foreground (module) color.
       */
      fgColor?: string | null;

      /**
       * Download frame: `square`, `rounded`, or `circle`.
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
       * Logo size as a fraction of the QR (0–0.4).
       */
      logoSizeRatio?: number | null;

      /**
       * The selected preset theme id, for re-highlighting it in a UI.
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
       * The `utm_campaign` value appended to the tracked short-link URL.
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

  status: 'Disabled' | 'Enabled';

  /**
   * Optional RFC-3339 expiry instant. Expiry changes take effect after the source is
   * published.
   */
  expiresAt?: string | null;

  /**
   * Whether a user selected this code instead of using a generated code.
   */
  hasCustomShortLinkCode?: boolean | null;

  /**
   * Whether this short link exists in the currently published version. An
   * unpublished short link does not resolve at the edge.
   */
  isPublished?: boolean | null;

  name?: string | null;

  /**
   * The immutable short code embedded in the public URL (`/r/{pixel}` for new
   * links). Server-assigned.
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
   * QR styling + campaign tags. New links include an empty design; legacy redirects
   * may return null.
   */
  shortLinkDesign?: ShortLinkRetrieveResponse.ShortLinkDesign | null;

  /**
   * The public short-link URL that the QR encodes and callers share. New links use
   * `/r/{pixel}`; tracked event and campaign defaults are stored server-side. Also
   * resolves on branded custom domains configured for the account.
   */
  shortUrl?: string | null;
}

export namespace ShortLinkRetrieveResponse {
  /**
   * QR styling + campaign tags. New links include an empty design; legacy redirects
   * may return null.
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
       * Finder (corner) dot shape: `square` or `dot`.
       */
      cornerDotStyle?: string | null;

      /**
       * Finder (corner) square shape: `square`, `dot`, or `extra-rounded`.
       */
      cornerSquareStyle?: string | null;

      /**
       * Module shape: `square`, `rounded`, `dots`, `classy`, `classy-rounded`, or
       * `extra-rounded`.
       */
      dotStyle?: string | null;

      /**
       * Foreground (module) color.
       */
      fgColor?: string | null;

      /**
       * Download frame: `square`, `rounded`, or `circle`.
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
       * Logo size as a fraction of the QR (0–0.4).
       */
      logoSizeRatio?: number | null;

      /**
       * The selected preset theme id, for re-highlighting it in a UI.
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
       * The `utm_campaign` value appended to the tracked short-link URL.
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

  status: 'Disabled' | 'Enabled';

  /**
   * Optional RFC-3339 expiry instant. Expiry changes take effect after the source is
   * published.
   */
  expiresAt?: string | null;

  /**
   * Whether a user selected this code instead of using a generated code.
   */
  hasCustomShortLinkCode?: boolean | null;

  /**
   * Whether this short link exists in the currently published version. An
   * unpublished short link does not resolve at the edge.
   */
  isPublished?: boolean | null;

  name?: string | null;

  /**
   * The immutable short code embedded in the public URL (`/r/{pixel}` for new
   * links). Server-assigned.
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
   * QR styling + campaign tags. New links include an empty design; legacy redirects
   * may return null.
   */
  shortLinkDesign?: ShortLinkUpdateResponse.ShortLinkDesign | null;

  /**
   * The public short-link URL that the QR encodes and callers share. New links use
   * `/r/{pixel}`; tracked event and campaign defaults are stored server-side. Also
   * resolves on branded custom domains configured for the account.
   */
  shortUrl?: string | null;
}

export namespace ShortLinkUpdateResponse {
  /**
   * QR styling + campaign tags. New links include an empty design; legacy redirects
   * may return null.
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
       * Finder (corner) dot shape: `square` or `dot`.
       */
      cornerDotStyle?: string | null;

      /**
       * Finder (corner) square shape: `square`, `dot`, or `extra-rounded`.
       */
      cornerSquareStyle?: string | null;

      /**
       * Module shape: `square`, `rounded`, `dots`, `classy`, `classy-rounded`, or
       * `extra-rounded`.
       */
      dotStyle?: string | null;

      /**
       * Foreground (module) color.
       */
      fgColor?: string | null;

      /**
       * Download frame: `square`, `rounded`, or `circle`.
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
       * Logo size as a fraction of the QR (0–0.4).
       */
      logoSizeRatio?: number | null;

      /**
       * The selected preset theme id, for re-highlighting it in a UI.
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
       * The `utm_campaign` value appended to the tracked short-link URL.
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

  status: 'Disabled' | 'Enabled';

  /**
   * Optional RFC-3339 expiry instant. Expiry changes take effect after the source is
   * published.
   */
  expiresAt?: string | null;

  /**
   * Whether a user selected this code instead of using a generated code.
   */
  hasCustomShortLinkCode?: boolean | null;

  /**
   * Whether this short link exists in the currently published version. An
   * unpublished short link does not resolve at the edge.
   */
  isPublished?: boolean | null;

  name?: string | null;

  /**
   * The immutable short code embedded in the public URL (`/r/{pixel}` for new
   * links). Server-assigned.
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
   * QR styling + campaign tags. New links include an empty design; legacy redirects
   * may return null.
   */
  shortLinkDesign?: ShortLinkCloneResponse.ShortLinkDesign | null;

  /**
   * The public short-link URL that the QR encodes and callers share. New links use
   * `/r/{pixel}`; tracked event and campaign defaults are stored server-side. Also
   * resolves on branded custom domains configured for the account.
   */
  shortUrl?: string | null;
}

export namespace ShortLinkCloneResponse {
  /**
   * QR styling + campaign tags. New links include an empty design; legacy redirects
   * may return null.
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
       * Finder (corner) dot shape: `square` or `dot`.
       */
      cornerDotStyle?: string | null;

      /**
       * Finder (corner) square shape: `square`, `dot`, or `extra-rounded`.
       */
      cornerSquareStyle?: string | null;

      /**
       * Module shape: `square`, `rounded`, `dots`, `classy`, `classy-rounded`, or
       * `extra-rounded`.
       */
      dotStyle?: string | null;

      /**
       * Foreground (module) color.
       */
      fgColor?: string | null;

      /**
       * Download frame: `square`, `rounded`, or `circle`.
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
       * Logo size as a fraction of the QR (0–0.4).
       */
      logoSizeRatio?: number | null;

      /**
       * The selected preset theme id, for re-highlighting it in a UI.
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
       * The `utm_campaign` value appended to the tracked short-link URL.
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
   * Filter by short link status.
   */
  status?: 'Disabled' | 'Enabled';
}

export interface ShortLinkCreateParams {
  /**
   * Optional custom code in the shared public short-link namespace.
   */
  code?: string | null;

  /**
   * When enabled, add saved published design campaign tags to the destination after
   * publishing. Defaults to true when omitted; null is rejected.
   */
  forwardUtmToDestination?: boolean;

  /**
   * Human-readable name. Also sent as the tracked event name on every click/scan.
   */
  name?: string | null;

  /**
   * QR code visual styling.
   */
  qr?: ShortLinkCreateParams.Qr | null;

  /**
   * Destination URL the short link redirects to. Must be a valid URL.
   */
  redirectUrl?: string | null;

  /**
   * Campaign / UTM tags appended to the tracked short-link URL.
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
     * The selected preset theme id, for re-highlighting it in a UI.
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
   * Campaign / UTM tags appended to the tracked short-link URL.
   */
  export interface Utm {
    /**
     * The `utm_campaign` value appended to the tracked short-link URL.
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
  code?: string | null;

  /**
   * Optional RFC-3339 expiry instant. Send `null` to clear it.
   */
  expiresAt?: string | null;

  /**
   * When enabled, add saved published design campaign tags to the destination after
   * publishing. Omit to leave unchanged; null is rejected.
   */
  forwardUtmToDestination?: boolean;

  name?: string | null;

  qr?: ShortLinkUpdateParams.Qr | null;

  /**
   * Destination URL the short link redirects to. Must be a valid URL. Send `null` to
   * clear it.
   */
  redirectUrl?: string | null;

  /**
   * Whether the short link resolves at the edge. Send `Enabled` or `Disabled`;
   * `null` is rejected since storage cannot represent it.
   */
  status?: 'Disabled' | 'Enabled' | null;

  utm?: ShortLinkUpdateParams.Utm | null;
}

export namespace ShortLinkUpdateParams {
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
     * The selected preset theme id, for re-highlighting it in a UI.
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

  export interface Utm {
    /**
     * The `utm_campaign` value appended to the tracked short-link URL.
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

export interface ShortLinkResultsParams {
  /**
   * Inclusive lower bound of the report window, a UTC calendar day in `YYYY-MM-DD`.
   */
  from: string;

  /**
   * Inclusive upper bound of the report window, a UTC calendar day in `YYYY-MM-DD`.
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
    type ShortLinkCloneResponse as ShortLinkCloneResponse,
    type ShortLinkResultsResponse as ShortLinkResultsResponse,
    type ShortLinkListResponsesCursor as ShortLinkListResponsesCursor,
    type ShortLinkListParams as ShortLinkListParams,
    type ShortLinkCreateParams as ShortLinkCreateParams,
    type ShortLinkUpdateParams as ShortLinkUpdateParams,
    type ShortLinkResultsParams as ShortLinkResultsParams,
  };
}
