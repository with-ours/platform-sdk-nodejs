// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class VisitorProfiles extends APIResource {
  /**
   * Read one visitor's current profile by visitor ID: identify traits (email, name,
   * phone, address, company), custom visitor properties, the latest consent state,
   * and first and last activity. Visitors that share an external ID are merged into
   * one profile; `members` lists the merged visitor IDs, most recently seen first,
   * and each trait takes the value from the most recently seen visitor that has one.
   * To start from an email, name, or external ID, find the visitor ID with
   * `GET /rest/v1/query-visitors/profile-search`. A visitor ID this account has
   * never seen returns 404. Requires permission to view visitor data. Requires
   * API-key scope or current OAuth user permission: report:view-visitor
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<VisitorProfileRetrieveResponse> {
    return this._client.get(path`/rest/v1/visitor-profiles/${id}`, options);
  }
}

export interface VisitorProfileRetrieveResponse {
  /**
   * Most recent consent state recorded for the visitor.
   */
  consent: {
    [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
  } | null;

  /**
   * Custom visitor properties sent with identify or user properties.
   */
  customProperties: {
    [key: string]: string | null | number | boolean | Array<unknown> | { [key: string]: unknown };
  } | null;

  /**
   * External ID shared by the merged visitors, or null when none was identified.
   */
  externalId: string | null;

  /**
   * Earliest activity across the merged visitors.
   */
  firstSeenAt: string | null;

  /**
   * Most recent activity across the merged visitors.
   */
  lastSeenAt: string | null;

  /**
   * Visitor IDs merged into the profile, most recently seen first.
   */
  members: Array<VisitorProfileRetrieveResponse.Member>;

  /**
   * True when more visitors share the external ID than the profile merges (20).
   */
  membersTruncated: boolean;

  /**
   * Identify traits on the merged profile; each takes the value from the most
   * recently seen visitor that has one.
   */
  traits: VisitorProfileRetrieveResponse.Traits;

  /**
   * Number of visitor IDs merged into the profile.
   */
  visitorCount: number;

  /**
   * The visitor ID that was requested.
   */
  visitorId: string;
}

export namespace VisitorProfileRetrieveResponse {
  export interface Member {
    /**
     * First activity recorded for this visitor ID.
     */
    firstSeenAt: string | null;

    /**
     * Most recent activity recorded for this visitor ID.
     */
    lastSeenAt: string | null;

    /**
     * A visitor ID merged into this profile.
     */
    visitorId: string;
  }

  /**
   * Identify traits on the merged profile; each takes the value from the most
   * recently seen visitor that has one.
   */
  export interface Traits {
    /**
     * Current city.
     */
    city: string | null;

    /**
     * Current company name.
     */
    companyName: string | null;

    /**
     * Current country.
     */
    country: string | null;

    /**
     * Current date of birth, as sent.
     */
    dateOfBirth: string | null;

    /**
     * Current email.
     */
    email: string | null;

    /**
     * Current first name.
     */
    firstName: string | null;

    /**
     * Current gender.
     */
    gender: string | null;

    /**
     * Current job title.
     */
    jobTitle: string | null;

    /**
     * Current last name.
     */
    lastName: string | null;

    /**
     * Current phone number.
     */
    phoneNumber: string | null;

    /**
     * Current state or region.
     */
    state: string | null;

    /**
     * Current postal code.
     */
    zip: string | null;
  }
}

export declare namespace VisitorProfiles {
  export { type VisitorProfileRetrieveResponse as VisitorProfileRetrieveResponse };
}
