// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Locations extends APIResource {
  /**
   * List every location for this account. Not paginated — each account has a small
   * map-count limit (single digits in practice) so the response always fits in a
   * single page. Requires API-key scope or current OAuth user permission: maps:list
   */
  list(
    query: LocationListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<LocationListResponse> {
    return this._client.get('/rest/v1/locations', { query, ...options });
  }

  /**
   * Create a new location (map embed). All address fields are optional and can be
   * filled in later via PATCH. Returns the slim entity with the server-assigned `id`
   * so callers can immediately request `GET /rest/v1/locations/{id}/embed-code`.
   * Requires API-key scope or current OAuth user permission: maps:create
   */
  create(body: LocationCreateParams, options?: RequestOptions): APIPromise<LocationCreateResponse> {
    return this._client.post('/rest/v1/locations', { body, ...options });
  }

  /**
   * Retrieve a location and its address and map configuration by id. Requires
   * API-key scope or current OAuth user permission: maps:find
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<LocationRetrieveResponse> {
    return this._client.get(path`/rest/v1/locations/${id}`, options);
  }

  /**
   * Partially update a location. Only the fields you send are changed.
   * `additionalAddresses` is replaced wholesale when sent — partial item updates are
   * not merged. The map's computed center is recalculated from the latest
   * coordinates unless you send `center` explicitly. Requires API-key scope or
   * current OAuth user permission: maps:update
   */
  update(
    id: string,
    body: LocationUpdateParams,
    options?: RequestOptions,
  ): APIPromise<LocationUpdateResponse> {
    return this._client.patch(path`/rest/v1/locations/${id}`, { body, ...options });
  }

  /**
   * Generate the paste-ready HTML embed snippet for a location. The response is a
   * single self-contained HTML string (a `<style>` block + `<div>` wrapping an
   * `<iframe>` pointed at the Ours Privacy maps CDN, plus an optional JSON-LD
   * `<script>`). Customize the render with the optional query params (`color`,
   * `theme`, `colorScheme`, `mapStyle`, `includeAddressBox`, `zoom`,
   * `includeControls`, `includeSEOSchema`); all have sane defaults. Requires API-key
   * scope or current OAuth user permission: maps:find
   */
  embedCode(
    id: string,
    query: LocationEmbedCodeParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<LocationEmbedCodeResponse> {
    return this._client.get(path`/rest/v1/locations/${id}/embed-code`, { query, ...options });
  }
}

export interface LocationListResponse {
  /**
   * Locations visible to this account.
   */
  entities: Array<LocationListResponse.Entity>;
}

export namespace LocationListResponse {
  export interface Entity {
    /**
     * Unique id of the location.
     */
    id: string;

    /**
     * Account that owns the location.
     */
    accountId: string;

    additionalAddresses?: Array<Entity.AdditionalAddress> | null;

    /**
     * Center point used to display the map.
     */
    center?: Entity.Center | null;

    /**
     * City.
     */
    city?: string | null;

    /**
     * Country.
     */
    country?: string | null;

    /**
     * When the location was created.
     */
    createdAt?: string | null;

    /**
     * Custom domain used by the map embed.
     */
    customDomain?: string | null;

    /**
     * Organization folder this location is filed in, or `null` when unassigned. Filter
     * the list by it with `folder`.
     */
    folderId?: string | null;

    /**
     * Latitude coordinate.
     */
    latitude?: number | null;

    /**
     * First address line.
     */
    line1?: string | null;

    /**
     * Second address line.
     */
    line2?: string | null;

    /**
     * Longitude coordinate.
     */
    longitude?: number | null;

    /**
     * Name of the map.
     */
    mapName?: string | null;

    /**
     * Name of the location.
     */
    name?: string | null;

    /**
     * Phone number for the location.
     */
    phoneNumber?: string | null;

    /**
     * State or region.
     */
    state?: string | null;

    /**
     * When the location was last updated.
     */
    updatedAt?: string | null;

    /**
     * Link text for the website URL.
     */
    websiteLinkText?: string | null;

    /**
     * Website URL for the location.
     */
    websiteUrl?: string | null;

    /**
     * Postal code.
     */
    zip?: string | null;
  }

  export namespace Entity {
    export interface AdditionalAddress {
      /**
       * City.
       */
      city?: string | null;

      /**
       * Country.
       */
      country?: string | null;

      /**
       * Latitude coordinate.
       */
      latitude?: number | null;

      /**
       * First address line.
       */
      line1?: string | null;

      /**
       * Second address line.
       */
      line2?: string | null;

      /**
       * Longitude coordinate.
       */
      longitude?: number | null;

      /**
       * Name of this address.
       */
      name?: string | null;

      /**
       * Phone number for this address.
       */
      phoneNumber?: string | null;

      /**
       * State or region.
       */
      state?: string | null;

      /**
       * Link text for the website URL.
       */
      websiteLinkText?: string | null;

      /**
       * Website URL for this address.
       */
      websiteUrl?: string | null;

      /**
       * Postal code.
       */
      zip?: string | null;
    }

    /**
     * Center point used to display the map.
     */
    export interface Center {
      /**
       * Latitude coordinate.
       */
      latitude: number;

      /**
       * Longitude coordinate.
       */
      longitude: number;
    }
  }
}

export interface LocationCreateResponse {
  /**
   * Unique id of the location.
   */
  id: string;

  /**
   * Account that owns the location.
   */
  accountId: string;

  additionalAddresses?: Array<LocationCreateResponse.AdditionalAddress> | null;

  /**
   * Center point used to display the map.
   */
  center?: LocationCreateResponse.Center | null;

  /**
   * City.
   */
  city?: string | null;

  /**
   * Country.
   */
  country?: string | null;

  /**
   * When the location was created.
   */
  createdAt?: string | null;

  /**
   * Custom domain used by the map embed.
   */
  customDomain?: string | null;

  /**
   * Organization folder this location is filed in, or `null` when unassigned. Filter
   * the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * Latitude coordinate.
   */
  latitude?: number | null;

  /**
   * First address line.
   */
  line1?: string | null;

  /**
   * Second address line.
   */
  line2?: string | null;

  /**
   * Longitude coordinate.
   */
  longitude?: number | null;

  /**
   * Name of the map.
   */
  mapName?: string | null;

  /**
   * Name of the location.
   */
  name?: string | null;

  /**
   * Phone number for the location.
   */
  phoneNumber?: string | null;

  /**
   * State or region.
   */
  state?: string | null;

  /**
   * When the location was last updated.
   */
  updatedAt?: string | null;

  /**
   * Link text for the website URL.
   */
  websiteLinkText?: string | null;

  /**
   * Website URL for the location.
   */
  websiteUrl?: string | null;

  /**
   * Postal code.
   */
  zip?: string | null;
}

export namespace LocationCreateResponse {
  export interface AdditionalAddress {
    /**
     * City.
     */
    city?: string | null;

    /**
     * Country.
     */
    country?: string | null;

    /**
     * Latitude coordinate.
     */
    latitude?: number | null;

    /**
     * First address line.
     */
    line1?: string | null;

    /**
     * Second address line.
     */
    line2?: string | null;

    /**
     * Longitude coordinate.
     */
    longitude?: number | null;

    /**
     * Name of this address.
     */
    name?: string | null;

    /**
     * Phone number for this address.
     */
    phoneNumber?: string | null;

    /**
     * State or region.
     */
    state?: string | null;

    /**
     * Link text for the website URL.
     */
    websiteLinkText?: string | null;

    /**
     * Website URL for this address.
     */
    websiteUrl?: string | null;

    /**
     * Postal code.
     */
    zip?: string | null;
  }

  /**
   * Center point used to display the map.
   */
  export interface Center {
    /**
     * Latitude coordinate.
     */
    latitude: number;

    /**
     * Longitude coordinate.
     */
    longitude: number;
  }
}

export interface LocationRetrieveResponse {
  /**
   * Unique id of the location.
   */
  id: string;

  /**
   * Account that owns the location.
   */
  accountId: string;

  additionalAddresses?: Array<LocationRetrieveResponse.AdditionalAddress> | null;

  /**
   * Center point used to display the map.
   */
  center?: LocationRetrieveResponse.Center | null;

  /**
   * City.
   */
  city?: string | null;

  /**
   * Country.
   */
  country?: string | null;

  /**
   * When the location was created.
   */
  createdAt?: string | null;

  /**
   * Custom domain used by the map embed.
   */
  customDomain?: string | null;

  /**
   * Organization folder this location is filed in, or `null` when unassigned. Filter
   * the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * Latitude coordinate.
   */
  latitude?: number | null;

  /**
   * First address line.
   */
  line1?: string | null;

  /**
   * Second address line.
   */
  line2?: string | null;

  /**
   * Longitude coordinate.
   */
  longitude?: number | null;

  /**
   * Name of the map.
   */
  mapName?: string | null;

  /**
   * Name of the location.
   */
  name?: string | null;

  /**
   * Phone number for the location.
   */
  phoneNumber?: string | null;

  /**
   * State or region.
   */
  state?: string | null;

  /**
   * When the location was last updated.
   */
  updatedAt?: string | null;

  /**
   * Link text for the website URL.
   */
  websiteLinkText?: string | null;

  /**
   * Website URL for the location.
   */
  websiteUrl?: string | null;

  /**
   * Postal code.
   */
  zip?: string | null;
}

export namespace LocationRetrieveResponse {
  export interface AdditionalAddress {
    /**
     * City.
     */
    city?: string | null;

    /**
     * Country.
     */
    country?: string | null;

    /**
     * Latitude coordinate.
     */
    latitude?: number | null;

    /**
     * First address line.
     */
    line1?: string | null;

    /**
     * Second address line.
     */
    line2?: string | null;

    /**
     * Longitude coordinate.
     */
    longitude?: number | null;

    /**
     * Name of this address.
     */
    name?: string | null;

    /**
     * Phone number for this address.
     */
    phoneNumber?: string | null;

    /**
     * State or region.
     */
    state?: string | null;

    /**
     * Link text for the website URL.
     */
    websiteLinkText?: string | null;

    /**
     * Website URL for this address.
     */
    websiteUrl?: string | null;

    /**
     * Postal code.
     */
    zip?: string | null;
  }

  /**
   * Center point used to display the map.
   */
  export interface Center {
    /**
     * Latitude coordinate.
     */
    latitude: number;

    /**
     * Longitude coordinate.
     */
    longitude: number;
  }
}

export interface LocationUpdateResponse {
  /**
   * Unique id of the location.
   */
  id: string;

  /**
   * Account that owns the location.
   */
  accountId: string;

  additionalAddresses?: Array<LocationUpdateResponse.AdditionalAddress> | null;

  /**
   * Center point used to display the map.
   */
  center?: LocationUpdateResponse.Center | null;

  /**
   * City.
   */
  city?: string | null;

  /**
   * Country.
   */
  country?: string | null;

  /**
   * When the location was created.
   */
  createdAt?: string | null;

  /**
   * Custom domain used by the map embed.
   */
  customDomain?: string | null;

  /**
   * Organization folder this location is filed in, or `null` when unassigned. Filter
   * the list by it with `folder`.
   */
  folderId?: string | null;

  /**
   * Latitude coordinate.
   */
  latitude?: number | null;

  /**
   * First address line.
   */
  line1?: string | null;

  /**
   * Second address line.
   */
  line2?: string | null;

  /**
   * Longitude coordinate.
   */
  longitude?: number | null;

  /**
   * Name of the map.
   */
  mapName?: string | null;

  /**
   * Name of the location.
   */
  name?: string | null;

  /**
   * Phone number for the location.
   */
  phoneNumber?: string | null;

  /**
   * State or region.
   */
  state?: string | null;

  /**
   * When the location was last updated.
   */
  updatedAt?: string | null;

  /**
   * Link text for the website URL.
   */
  websiteLinkText?: string | null;

  /**
   * Website URL for the location.
   */
  websiteUrl?: string | null;

  /**
   * Postal code.
   */
  zip?: string | null;
}

export namespace LocationUpdateResponse {
  export interface AdditionalAddress {
    /**
     * City.
     */
    city?: string | null;

    /**
     * Country.
     */
    country?: string | null;

    /**
     * Latitude coordinate.
     */
    latitude?: number | null;

    /**
     * First address line.
     */
    line1?: string | null;

    /**
     * Second address line.
     */
    line2?: string | null;

    /**
     * Longitude coordinate.
     */
    longitude?: number | null;

    /**
     * Name of this address.
     */
    name?: string | null;

    /**
     * Phone number for this address.
     */
    phoneNumber?: string | null;

    /**
     * State or region.
     */
    state?: string | null;

    /**
     * Link text for the website URL.
     */
    websiteLinkText?: string | null;

    /**
     * Website URL for this address.
     */
    websiteUrl?: string | null;

    /**
     * Postal code.
     */
    zip?: string | null;
  }

  /**
   * Center point used to display the map.
   */
  export interface Center {
    /**
     * Latitude coordinate.
     */
    latitude: number;

    /**
     * Longitude coordinate.
     */
    longitude: number;
  }
}

export interface LocationEmbedCodeResponse {
  /**
   * Paste-ready HTML snippet containing the map iframe and optional JSON-LD.
   */
  embedCode: string;
}

export interface LocationListParams {
  /**
   * Optional folder filter: a folder ID lists only the locations in that folder, and
   * `__unassigned` lists the locations in no folder. Empty values apply no filter.
   */
  folder?: '__unassigned' | '' | (string & {});
}

export interface LocationCreateParams {
  /**
   * Additional map locations.
   */
  additionalAddresses?: Array<LocationCreateParams.AdditionalAddress> | null;

  /**
   * Center point used to display the map.
   */
  center?: LocationCreateParams.Center | null;

  /**
   * City.
   */
  city?: string | null;

  /**
   * Country.
   */
  country?: string | null;

  /**
   * Custom domain used by the map embed.
   */
  customDomain?: string | null;

  /**
   * Latitude coordinate.
   */
  latitude?: number | null;

  /**
   * First address line.
   */
  line1?: string | null;

  /**
   * Second address line.
   */
  line2?: string | null;

  /**
   * Longitude coordinate.
   */
  longitude?: number | null;

  /**
   * Name of the map.
   */
  mapName?: string | null;

  /**
   * Name of the location.
   */
  name?: string | null;

  /**
   * Phone number for the location.
   */
  phoneNumber?: string | null;

  /**
   * State or region.
   */
  state?: string | null;

  /**
   * Link text for the website URL.
   */
  websiteLinkText?: string | null;

  /**
   * Website URL for the location.
   */
  websiteUrl?: string | null;

  /**
   * Postal code.
   */
  zip?: string | null;
}

export namespace LocationCreateParams {
  export interface AdditionalAddress {
    /**
     * Latitude coordinate.
     */
    latitude: number;

    /**
     * Longitude coordinate.
     */
    longitude: number;

    /**
     * City.
     */
    city?: string | null;

    /**
     * Country.
     */
    country?: string | null;

    /**
     * First address line.
     */
    line1?: string | null;

    /**
     * Second address line.
     */
    line2?: string | null;

    /**
     * Name of this address.
     */
    name?: string | null;

    /**
     * Phone number for this address.
     */
    phoneNumber?: string | null;

    /**
     * State or region.
     */
    state?: string | null;

    /**
     * Link text for the website URL.
     */
    websiteLinkText?: string | null;

    /**
     * Website URL for this address.
     */
    websiteUrl?: string | null;

    /**
     * Postal code.
     */
    zip?: string | null;
  }

  /**
   * Center point used to display the map.
   */
  export interface Center {
    /**
     * Latitude coordinate.
     */
    latitude: number;

    /**
     * Longitude coordinate.
     */
    longitude: number;
  }
}

export interface LocationUpdateParams {
  /**
   * Additional map locations.
   */
  additionalAddresses?: Array<LocationUpdateParams.AdditionalAddress> | null;

  /**
   * Center point used to display the map.
   */
  center?: LocationUpdateParams.Center | null;

  /**
   * City.
   */
  city?: string | null;

  /**
   * Country.
   */
  country?: string | null;

  /**
   * Custom domain used by the map embed.
   */
  customDomain?: string | null;

  /**
   * Latitude coordinate.
   */
  latitude?: number | null;

  /**
   * First address line.
   */
  line1?: string | null;

  /**
   * Second address line.
   */
  line2?: string | null;

  /**
   * Longitude coordinate.
   */
  longitude?: number | null;

  /**
   * Name of the map.
   */
  mapName?: string | null;

  /**
   * Name of the location.
   */
  name?: string | null;

  /**
   * Phone number for the location.
   */
  phoneNumber?: string | null;

  /**
   * State or region.
   */
  state?: string | null;

  /**
   * Link text for the website URL.
   */
  websiteLinkText?: string | null;

  /**
   * Website URL for the location.
   */
  websiteUrl?: string | null;

  /**
   * Postal code.
   */
  zip?: string | null;
}

export namespace LocationUpdateParams {
  export interface AdditionalAddress {
    /**
     * Latitude coordinate.
     */
    latitude: number;

    /**
     * Longitude coordinate.
     */
    longitude: number;

    /**
     * City.
     */
    city?: string | null;

    /**
     * Country.
     */
    country?: string | null;

    /**
     * First address line.
     */
    line1?: string | null;

    /**
     * Second address line.
     */
    line2?: string | null;

    /**
     * Name of this address.
     */
    name?: string | null;

    /**
     * Phone number for this address.
     */
    phoneNumber?: string | null;

    /**
     * State or region.
     */
    state?: string | null;

    /**
     * Link text for the website URL.
     */
    websiteLinkText?: string | null;

    /**
     * Website URL for this address.
     */
    websiteUrl?: string | null;

    /**
     * Postal code.
     */
    zip?: string | null;
  }

  /**
   * Center point used to display the map.
   */
  export interface Center {
    /**
     * Latitude coordinate.
     */
    latitude: number;

    /**
     * Longitude coordinate.
     */
    longitude: number;
  }
}

export interface LocationEmbedCodeParams {
  /**
   * Brand color used in the embedded map UI. Any CSS color string.
   */
  color?: string;

  /**
   * Light or dark color scheme.
   */
  colorScheme?: 'light' | 'dark';

  /**
   * Render the address sidebar overlay next to the map. Send false to hide it.
   */
  includeAddressBox?: boolean;

  /**
   * Whether map controls appear; accessible enables keyboard navigation.
   */
  includeControls?: 'yes' | 'no' | 'accessible';

  /**
   * Emit a schema.org Place JSON-LD block alongside the iframe.
   */
  includeSEOSchema?: boolean;

  /**
   * Base map style.
   */
  mapStyle?: 'Standard' | 'Monochrome';

  /**
   * Visual theme variant.
   */
  theme?: 'default' | 'modern';

  /**
   * Initial map zoom level from 1 to 20.
   */
  zoom?: number;
}

export declare namespace Locations {
  export {
    type LocationListResponse as LocationListResponse,
    type LocationCreateResponse as LocationCreateResponse,
    type LocationRetrieveResponse as LocationRetrieveResponse,
    type LocationUpdateResponse as LocationUpdateResponse,
    type LocationEmbedCodeResponse as LocationEmbedCodeResponse,
    type LocationListParams as LocationListParams,
    type LocationCreateParams as LocationCreateParams,
    type LocationUpdateParams as LocationUpdateParams,
    type LocationEmbedCodeParams as LocationEmbedCodeParams,
  };
}
