// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class ReportBranding extends APIResource {
  /**
   * Get the organization report branding: the logo shown on Dashboards,
   * presentations, and PDF reports, and the brand color printed on PDF reports.
   * Returns logo null when no logo is set and brandColor null when PDFs use the
   * default navy. Pass includeDataUrl=false to omit the image data and read only its
   * format, dimensions, size, and update time. Change the color with PATCH
   * /rest/v1/report-branding/colors. Requires API-key scope or current OAuth user
   * permission: web-analytics:view or organization:manage-report-branding
   */
  retrieve(
    query: ReportBrandingRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ReportBrandingRetrieveResponse> {
    return this._client.get('/rest/v1/report-branding/logo', { query, ...options });
  }

  /**
   * Replace the organization logo used on Dashboards, presentations, and PDF
   * reports. Send contentType and base64 data for a PNG, JPEG, or WebP image of at
   * most 524288 bytes and 4096 pixels in each dimension. The bytes must match
   * contentType; SVG is not accepted, so rasterize vector logos first. The brand
   * color is unchanged. Requires API-key scope or current OAuth user permission:
   * organization:manage-report-branding
   */
  replace(
    body: ReportBrandingReplaceParams,
    options?: RequestOptions,
  ): APIPromise<ReportBrandingReplaceResponse> {
    return this._client.put('/rest/v1/report-branding/logo', { body, ...options });
  }

  /**
   * Remove the organization logo from Dashboards, presentations, and PDF reports.
   * Succeeds when no logo is set. The brand color is kept; clear it with PATCH
   * /rest/v1/report-branding/colors and brandColor null. Requires API-key scope or
   * current OAuth user permission: organization:manage-report-branding
   */
  delete(options?: RequestOptions): APIPromise<ReportBrandingDeleteResponse> {
    return this._client.delete('/rest/v1/report-branding/logo', options);
  }

  /**
   * Set the brand color printed on PDF reports for the header rule, table headers,
   * summary band, and (when dark enough for text) headings. Send brandColor as
   * #RRGGBB in either case (it is stored and returned lowercase), or null to return
   * to the Ours Privacy default navy; the logo is unchanged. New PDFs use the color
   * right away. Read it back with GET /rest/v1/report-branding/logo. Requires
   * API-key scope or current OAuth user permission:
   * organization:manage-report-branding
   */
  update(
    body: ReportBrandingUpdateParams,
    options?: RequestOptions,
  ): APIPromise<ReportBrandingUpdateResponse> {
    return this._client.patch('/rest/v1/report-branding/colors', { body, ...options });
  }
}

export interface ReportBrandingRetrieveResponse {
  /**
   * Brand color as lowercase #rrggbb, printed on PDF reports for the header rule,
   * table headers, summary band, and (when dark enough for text) headings, or null
   * when PDFs use the Ours Privacy default navy. Independent of the logo: removing
   * the logo keeps it.
   */
  brandColor: string | null;

  /**
   * Organization logo shown on Dashboards, presentations, and PDF reports, or null
   * when none is set.
   */
  logo: ReportBrandingRetrieveResponse.Logo | null;
}

export namespace ReportBrandingRetrieveResponse {
  /**
   * Organization logo shown on Dashboards, presentations, and PDF reports, or null
   * when none is set.
   */
  export interface Logo {
    /**
     * Decoded image size in bytes.
     */
    byteSize: number;

    contentType: 'image/png' | 'image/jpeg' | 'image/webp';

    /**
     * Image height in pixels.
     */
    height: number;

    updatedAt: string;

    updatedByUserId: string;

    /**
     * Image width in pixels.
     */
    width: number;

    /**
     * data: URL containing the base64 image. Returned by GET unless includeDataUrl is
     * false; omitted from write responses.
     */
    dataUrl?: string;
  }
}

export interface ReportBrandingReplaceResponse {
  /**
   * Brand color as lowercase #rrggbb, printed on PDF reports for the header rule,
   * table headers, summary band, and (when dark enough for text) headings, or null
   * when PDFs use the Ours Privacy default navy. Independent of the logo: removing
   * the logo keeps it.
   */
  brandColor: string | null;

  /**
   * Organization logo shown on Dashboards, presentations, and PDF reports, or null
   * when none is set.
   */
  logo: ReportBrandingReplaceResponse.Logo | null;
}

export namespace ReportBrandingReplaceResponse {
  /**
   * Organization logo shown on Dashboards, presentations, and PDF reports, or null
   * when none is set.
   */
  export interface Logo {
    /**
     * Decoded image size in bytes.
     */
    byteSize: number;

    contentType: 'image/png' | 'image/jpeg' | 'image/webp';

    /**
     * Image height in pixels.
     */
    height: number;

    updatedAt: string;

    updatedByUserId: string;

    /**
     * Image width in pixels.
     */
    width: number;

    /**
     * data: URL containing the base64 image. Returned by GET unless includeDataUrl is
     * false; omitted from write responses.
     */
    dataUrl?: string;
  }
}

export interface ReportBrandingDeleteResponse {
  /**
   * Brand color as lowercase #rrggbb, printed on PDF reports for the header rule,
   * table headers, summary band, and (when dark enough for text) headings, or null
   * when PDFs use the Ours Privacy default navy. Independent of the logo: removing
   * the logo keeps it.
   */
  brandColor: string | null;

  /**
   * Organization logo shown on Dashboards, presentations, and PDF reports, or null
   * when none is set.
   */
  logo: ReportBrandingDeleteResponse.Logo | null;
}

export namespace ReportBrandingDeleteResponse {
  /**
   * Organization logo shown on Dashboards, presentations, and PDF reports, or null
   * when none is set.
   */
  export interface Logo {
    /**
     * Decoded image size in bytes.
     */
    byteSize: number;

    contentType: 'image/png' | 'image/jpeg' | 'image/webp';

    /**
     * Image height in pixels.
     */
    height: number;

    updatedAt: string;

    updatedByUserId: string;

    /**
     * Image width in pixels.
     */
    width: number;

    /**
     * data: URL containing the base64 image. Returned by GET unless includeDataUrl is
     * false; omitted from write responses.
     */
    dataUrl?: string;
  }
}

export interface ReportBrandingUpdateResponse {
  /**
   * Brand color as lowercase #rrggbb, printed on PDF reports for the header rule,
   * table headers, summary band, and (when dark enough for text) headings, or null
   * when PDFs use the Ours Privacy default navy. Independent of the logo: removing
   * the logo keeps it.
   */
  brandColor: string | null;

  /**
   * Organization logo shown on Dashboards, presentations, and PDF reports, or null
   * when none is set.
   */
  logo: ReportBrandingUpdateResponse.Logo | null;
}

export namespace ReportBrandingUpdateResponse {
  /**
   * Organization logo shown on Dashboards, presentations, and PDF reports, or null
   * when none is set.
   */
  export interface Logo {
    /**
     * Decoded image size in bytes.
     */
    byteSize: number;

    contentType: 'image/png' | 'image/jpeg' | 'image/webp';

    /**
     * Image height in pixels.
     */
    height: number;

    updatedAt: string;

    updatedByUserId: string;

    /**
     * Image width in pixels.
     */
    width: number;

    /**
     * data: URL containing the base64 image. Returned by GET unless includeDataUrl is
     * false; omitted from write responses.
     */
    dataUrl?: string;
  }
}

export interface ReportBrandingRetrieveParams {
  /**
   * Whether to return the image as logo.dataUrl. Defaults to true; pass false to
   * read only the logo metadata.
   */
  includeDataUrl?: boolean;
}

export interface ReportBrandingReplaceParams {
  /**
   * Image format: image/png, image/jpeg, or image/webp. SVG is not accepted;
   * rasterize vector logos first. Must match the uploaded bytes.
   */
  contentType: 'image/png' | 'image/jpeg' | 'image/webp';

  /**
   * Standard base64 image bytes without a data: prefix. At most 524288 decoded bytes
   * and 4096 pixels in each dimension.
   */
  data: string;
}

export interface ReportBrandingUpdateParams {
  /**
   * Brand color as #RRGGBB in either case; it is stored and returned lowercase.
   * Needs at least 3:1 contrast against white so it stays readable on the page;
   * lighter colors are rejected. Send null to return to the Ours Privacy default
   * navy; omit it to leave the color unchanged.
   */
  brandColor?: string | null;
}

export declare namespace ReportBranding {
  export {
    type ReportBrandingRetrieveResponse as ReportBrandingRetrieveResponse,
    type ReportBrandingReplaceResponse as ReportBrandingReplaceResponse,
    type ReportBrandingDeleteResponse as ReportBrandingDeleteResponse,
    type ReportBrandingUpdateResponse as ReportBrandingUpdateResponse,
    type ReportBrandingRetrieveParams as ReportBrandingRetrieveParams,
    type ReportBrandingReplaceParams as ReportBrandingReplaceParams,
    type ReportBrandingUpdateParams as ReportBrandingUpdateParams,
  };
}
