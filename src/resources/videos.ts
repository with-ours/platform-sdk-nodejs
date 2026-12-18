// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Videos extends APIResource {
  /**
   * List videos for the account, newest first. Supports cursor pagination and an
   * optional case-insensitive title filter. Requires API-key scope or current OAuth
   * user permission: media:list
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const videoListResponse of client.videos.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: VideoListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<VideoListResponsesCursor, VideoListResponse> {
    return this._client.getAPIList('/rest/v1/videos', Cursor<VideoListResponse>, { query, ...options });
  }

  /**
   * Create a video record and return a temporary upload target for the original MP4
   * or WebM file. PUT the file to the returned URL with the exact `Content-Type`
   * header in `upload.contentType`, then poll the video to observe processing
   * progress. Requires API-key scope or current OAuth user permission: media:create
   *
   * @example
   * ```ts
   * const video = await client.videos.create({
   *   mimeType: 'MP4',
   * });
   * ```
   */
  create(body: VideoCreateParams, options?: RequestOptions): APIPromise<VideoCreateResponse> {
    return this._client.post('/rest/v1/videos', { body, ...options });
  }

  /**
   * Fetch a video and its current playback asset availability. The processed video,
   * poster, and transcript are prepared asynchronously after upload. Requires
   * API-key scope or current OAuth user permission: media:find
   *
   * @example
   * ```ts
   * const video = await client.videos.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<VideoRetrieveResponse> {
    return this._client.get(path`/rest/v1/videos/${id}`, options);
  }

  /**
   * Partially update video metadata. Only fields included in the body change; send
   * `null` to clear a nullable field. Requires API-key scope or current OAuth user
   * permission: media:update
   *
   * @example
   * ```ts
   * const video = await client.videos.update('id');
   * ```
   */
  update(id: string, body: VideoUpdateParams, options?: RequestOptions): APIPromise<VideoUpdateResponse> {
    return this._client.patch(path`/rest/v1/videos/${id}`, { body, ...options });
  }

  /**
   * Delete a video and its related assets. Requires API-key scope or current OAuth
   * user permission: media:delete
   *
   * @example
   * ```ts
   * const video = await client.videos.delete('id');
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<VideoDeleteResponse> {
    return this._client.delete(path`/rest/v1/videos/${id}`, options);
  }

  /**
   * Return a temporary upload target for replacing this video’s original MP4 or WebM
   * source. PUT the file to the returned URL with the exact `Content-Type` header in
   * `contentType`, then poll the video to observe processing progress. Requires
   * API-key scope or current OAuth user permission: media:update
   *
   * @example
   * ```ts
   * const response = await client.videos.upload('id', {
   *   mimeType: 'MP4',
   * });
   * ```
   */
  upload(id: string, body: VideoUploadParams, options?: RequestOptions): APIPromise<VideoUploadResponse> {
    return this._client.post(path`/rest/v1/videos/${id}/upload`, { body, ...options });
  }

  /**
   * Read the current WebVTT transcript. Transcript text is available wherever the
   * video is embedded, so do not include PHI or other confidential information.
   * Requires API-key scope or current OAuth user permission: media:find
   *
   * @example
   * ```ts
   * const response = await client.videos.transcript('id');
   * ```
   */
  transcript(
    id: string,
    query: VideoTranscriptParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<VideoTranscriptResponse> {
    return this._client.get(path`/rest/v1/videos/${id}/transcript`, { query, ...options });
  }

  /**
   * Replace the transcript with VTT or SRT text. SRT is normalized to WebVTT.
   * Transcript text is available wherever the video is embedded, so do not include
   * PHI or other confidential information. Requires API-key scope or current OAuth
   * user permission: media:update
   *
   * @example
   * ```ts
   * const response = await client.videos.updateTranscript(
   *   'id',
   *   { content: 'x', format: 'SRT' },
   * );
   * ```
   */
  updateTranscript(
    id: string,
    body: VideoUpdateTranscriptParams,
    options?: RequestOptions,
  ): APIPromise<VideoUpdateTranscriptResponse> {
    return this._client.put(path`/rest/v1/videos/${id}/transcript`, { body, ...options });
  }

  /**
   * Queue a target-language caption translation. Specify replace to explicitly
   * overwrite a track. Requires API-key scope or current OAuth user permission:
   * media:update
   *
   * @example
   * ```ts
   * const response =
   *   await client.videos.requestCaptionTranslation('id', {
   *     languageCode: 'af',
   *   });
   * ```
   */
  requestCaptionTranslation(
    id: string,
    body: VideoRequestCaptionTranslationParams,
    options?: RequestOptions,
  ): APIPromise<VideoRequestCaptionTranslationResponse> {
    return this._client.post(path`/rest/v1/videos/${id}/translate`, { body, ...options });
  }

  /**
   * Cancel a queued or in-progress language translation without modifying other
   * tracks. Requires API-key scope or current OAuth user permission: media:update
   *
   * @example
   * ```ts
   * const response =
   *   await client.videos.cancelCaptionTranslation('id', {
   *     languageCode: 'af',
   *   });
   * ```
   */
  cancelCaptionTranslation(
    id: string,
    body: VideoCancelCaptionTranslationParams,
    options?: RequestOptions,
  ): APIPromise<VideoCancelCaptionTranslationResponse> {
    return this._client.post(path`/rest/v1/videos/${id}/cancel-translation`, { body, ...options });
  }

  /**
   * Return per-video starts, unique viewers, completion rate, and average watch time
   * for a date window. Optionally filter to one video with `videoId`; omit it to
   * include all account videos. This derived report uses `limit` and `offset`
   * pagination; `total` is the number of rows returned through the current offset,
   * not a total match count. Requires API-key scope or current OAuth user
   * permission: report:video-analytics
   *
   * @example
   * ```ts
   * const response = await client.videos.analytics({
   *   from: '7321-69-10',
   *   to: '7321-69-10',
   * });
   * ```
   */
  analytics(query: VideoAnalyticsParams, options?: RequestOptions): APIPromise<VideoAnalyticsResponse> {
    return this._client.get('/rest/v1/videos/analytics', { query, ...options });
  }

  /**
   * Return daily or hourly starts, unique viewers, completions, and completion rate
   * for one video. Daily windows support up to 90 days; hourly windows support up to
   * 14 days. Requires API-key scope or current OAuth user permission:
   * report:video-analytics
   *
   * @example
   * ```ts
   * const response = await client.videos.analyticsTimeseries(
   *   'id',
   *   { from: '7321-69-10', to: '7321-69-10' },
   * );
   * ```
   */
  analyticsTimeseries(
    id: string,
    query: VideoAnalyticsTimeseriesParams,
    options?: RequestOptions,
  ): APIPromise<VideoAnalyticsTimeseriesResponse> {
    return this._client.get(path`/rest/v1/videos/${id}/analytics`, { query, ...options });
  }
}

export type VideoListResponsesCursor = Cursor<VideoListResponse>;

export interface VideoListResponse {
  id: string;

  accountId: string;

  captionTracks: Array<VideoListResponse.CaptionTrack>;

  createdAt: string;

  type: 'Video';

  captionsUpdatedAt?: string | null;

  captionsUpdatedByName?: string | null;

  description?: string | null;

  duration?: number | null;

  /**
   * Organization folder this video is filed in, or `null` when unassigned.
   */
  folderId?: string | null;

  hasVideoUpload?: boolean | null;

  height?: number | null;

  name?: string | null;

  sourceLanguageCode?: string | null;

  updatedAt?: string | null;

  width?: number | null;
}

export namespace VideoListResponse {
  export interface CaptionTrack {
    isMachineTranslated: boolean;

    label: string;

    languageCode: string;

    origin: string;

    status: string;

    url: string;

    humanEditedAt?: string | null;
  }
}

export interface VideoCreateResponse {
  id: string;

  accountId: string;

  captionTracks: Array<VideoCreateResponse.CaptionTrack>;

  createdAt: string;

  type: 'Video';

  upload: VideoCreateResponse.Upload;

  captionsUpdatedAt?: string | null;

  captionsUpdatedByName?: string | null;

  description?: string | null;

  duration?: number | null;

  /**
   * Organization folder this video is filed in, or `null` when unassigned.
   */
  folderId?: string | null;

  hasVideoUpload?: boolean | null;

  height?: number | null;

  name?: string | null;

  sourceLanguageCode?: string | null;

  updatedAt?: string | null;

  width?: number | null;
}

export namespace VideoCreateResponse {
  export interface CaptionTrack {
    isMachineTranslated: boolean;

    label: string;

    languageCode: string;

    origin: string;

    status: string;

    url: string;

    humanEditedAt?: string | null;
  }

  export interface Upload {
    /**
     * Required Content-Type header for the signed PUT.
     */
    contentType: 'video/mp4' | 'video/webm';

    mimeType: 'MP4' | 'WEBM';

    url: string;
  }
}

export interface VideoRetrieveResponse {
  id: string;

  accountId: string;

  captionTracks: Array<VideoRetrieveResponse.CaptionTrack>;

  createdAt: string;

  type: 'Video';

  captionsUpdatedAt?: string | null;

  captionsUpdatedByName?: string | null;

  description?: string | null;

  duration?: number | null;

  /**
   * Organization folder this video is filed in, or `null` when unassigned.
   */
  folderId?: string | null;

  hasVideoUpload?: boolean | null;

  height?: number | null;

  name?: string | null;

  resolvedValues?: unknown | null;

  sourceLanguageCode?: string | null;

  updatedAt?: string | null;

  width?: number | null;
}

export namespace VideoRetrieveResponse {
  export interface CaptionTrack {
    isMachineTranslated: boolean;

    label: string;

    languageCode: string;

    origin: string;

    status: string;

    url: string;

    humanEditedAt?: string | null;
  }
}

export interface VideoUpdateResponse {
  id: string;

  accountId: string;

  captionTracks: Array<VideoUpdateResponse.CaptionTrack>;

  createdAt: string;

  type: 'Video';

  captionsUpdatedAt?: string | null;

  captionsUpdatedByName?: string | null;

  description?: string | null;

  duration?: number | null;

  /**
   * Organization folder this video is filed in, or `null` when unassigned.
   */
  folderId?: string | null;

  hasVideoUpload?: boolean | null;

  height?: number | null;

  name?: string | null;

  sourceLanguageCode?: string | null;

  updatedAt?: string | null;

  width?: number | null;
}

export namespace VideoUpdateResponse {
  export interface CaptionTrack {
    isMachineTranslated: boolean;

    label: string;

    languageCode: string;

    origin: string;

    status: string;

    url: string;

    humanEditedAt?: string | null;
  }
}

export interface VideoDeleteResponse {
  id: string;

  deleted: true;
}

export interface VideoUploadResponse {
  /**
   * Required Content-Type header for the signed PUT.
   */
  contentType: 'video/mp4' | 'video/webm';

  mimeType: 'MP4' | 'WEBM';

  url: string;
}

export interface VideoTranscriptResponse {
  content?: string | null;
}

export interface VideoUpdateTranscriptResponse {
  id: string;

  accountId: string;

  captionTracks: Array<VideoUpdateTranscriptResponse.CaptionTrack>;

  createdAt: string;

  type: 'Video';

  captionsUpdatedAt?: string | null;

  captionsUpdatedByName?: string | null;

  description?: string | null;

  duration?: number | null;

  /**
   * Organization folder this video is filed in, or `null` when unassigned.
   */
  folderId?: string | null;

  hasVideoUpload?: boolean | null;

  height?: number | null;

  name?: string | null;

  sourceLanguageCode?: string | null;

  updatedAt?: string | null;

  width?: number | null;
}

export namespace VideoUpdateTranscriptResponse {
  export interface CaptionTrack {
    isMachineTranslated: boolean;

    label: string;

    languageCode: string;

    origin: string;

    status: string;

    url: string;

    humanEditedAt?: string | null;
  }
}

export interface VideoRequestCaptionTranslationResponse {
  id: string;

  accountId: string;

  captionTracks: Array<VideoRequestCaptionTranslationResponse.CaptionTrack>;

  createdAt: string;

  type: 'Video';

  captionsUpdatedAt?: string | null;

  captionsUpdatedByName?: string | null;

  description?: string | null;

  duration?: number | null;

  /**
   * Organization folder this video is filed in, or `null` when unassigned.
   */
  folderId?: string | null;

  hasVideoUpload?: boolean | null;

  height?: number | null;

  name?: string | null;

  sourceLanguageCode?: string | null;

  updatedAt?: string | null;

  width?: number | null;
}

export namespace VideoRequestCaptionTranslationResponse {
  export interface CaptionTrack {
    isMachineTranslated: boolean;

    label: string;

    languageCode: string;

    origin: string;

    status: string;

    url: string;

    humanEditedAt?: string | null;
  }
}

export interface VideoCancelCaptionTranslationResponse {
  id: string;

  accountId: string;

  captionTracks: Array<VideoCancelCaptionTranslationResponse.CaptionTrack>;

  createdAt: string;

  type: 'Video';

  captionsUpdatedAt?: string | null;

  captionsUpdatedByName?: string | null;

  description?: string | null;

  duration?: number | null;

  /**
   * Organization folder this video is filed in, or `null` when unassigned.
   */
  folderId?: string | null;

  hasVideoUpload?: boolean | null;

  height?: number | null;

  name?: string | null;

  sourceLanguageCode?: string | null;

  updatedAt?: string | null;

  width?: number | null;
}

export namespace VideoCancelCaptionTranslationResponse {
  export interface CaptionTrack {
    isMachineTranslated: boolean;

    label: string;

    languageCode: string;

    origin: string;

    status: string;

    url: string;

    humanEditedAt?: string | null;
  }
}

export interface VideoAnalyticsResponse {
  hasMore: boolean;

  items: Array<VideoAnalyticsResponse.Item>;

  total: number;
}

export namespace VideoAnalyticsResponse {
  export interface Item {
    avgVideoDurationSeconds: number;

    avgWatchTimeSeconds: number;

    completionRate: number;

    uniqueViewers: number;

    videoStarts: number;

    videoTitle: string;

    videoId?: string | null;

    videoUrl?: string | null;
  }
}

export interface VideoAnalyticsTimeseriesResponse {
  items: Array<VideoAnalyticsTimeseriesResponse.Item>;
}

export namespace VideoAnalyticsTimeseriesResponse {
  export interface Item {
    completionRate: number;

    completions: number;

    dateTime: string;

    uniqueViewers: number;

    videoStarts: number;
  }
}

export interface VideoListParams extends CursorParams {
  /**
   * Case-insensitive substring match on the video title.
   */
  nameContains?: string;
}

export interface VideoCreateParams {
  /**
   * Format of the original video upload: `MP4` or `WEBM`.
   */
  mimeType: 'MP4' | 'WEBM';

  description?: string | null;

  /**
   * Video title. Defaults to `New Video` when omitted.
   */
  name?: string | null;

  sourceLanguageCode?: string | null;
}

export interface VideoUpdateParams {
  description?: string | null;

  duration?: number | null;

  hasVideoUpload?: boolean | null;

  height?: number | null;

  name?: string | null;

  width?: number | null;
}

export interface VideoUploadParams {
  /**
   * Format of the replacement original video: `MP4` or `WEBM`.
   */
  mimeType: 'MP4' | 'WEBM';

  sourceLanguageCode?: string;
}

export interface VideoTranscriptParams {
  languageCode?: string;
}

export interface VideoUpdateTranscriptParams {
  /**
   * Transcript text, limited to 1 MB.
   */
  content: string;

  /**
   * Transcript source format. SRT content is normalized to WebVTT before it is
   * saved.
   */
  format: 'SRT' | 'VTT';

  /**
   * Caption track language to replace. Omit or send `null` to replace the source
   * transcript in the video's source language (`en` when none is set); another
   * language edits that translated track.
   */
  languageCode?:
    | 'af'
    | 'sq'
    | 'am'
    | 'ar'
    | 'hy'
    | 'az'
    | 'bn'
    | 'bs'
    | 'bg'
    | 'ca'
    | 'zh'
    | 'zh-TW'
    | 'hr'
    | 'cs'
    | 'da'
    | 'fa-AF'
    | 'nl'
    | 'en'
    | 'et'
    | 'fa'
    | 'tl'
    | 'fi'
    | 'fr'
    | 'fr-CA'
    | 'ka'
    | 'de'
    | 'el'
    | 'gu'
    | 'ht'
    | 'ha'
    | 'he'
    | 'hi'
    | 'hu'
    | 'is'
    | 'id'
    | 'ga'
    | 'it'
    | 'ja'
    | 'kn'
    | 'kk'
    | 'ko'
    | 'lv'
    | 'lt'
    | 'mk'
    | 'ms'
    | 'ml'
    | 'mt'
    | 'mr'
    | 'mn'
    | 'no'
    | 'ps'
    | 'pl'
    | 'pt'
    | 'pt-PT'
    | 'pa'
    | 'ro'
    | 'ru'
    | 'sr'
    | 'si'
    | 'sk'
    | 'sl'
    | 'so'
    | 'es'
    | 'es-MX'
    | 'sw'
    | 'sv'
    | 'ta'
    | 'te'
    | 'th'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'uz'
    | 'vi'
    | 'cy'
    | null;
}

export interface VideoRequestCaptionTranslationParams {
  /**
   * Target language for the machine-translated caption track. Must differ from the
   * video's source language.
   */
  languageCode:
    | 'af'
    | 'sq'
    | 'am'
    | 'ar'
    | 'hy'
    | 'az'
    | 'bn'
    | 'bs'
    | 'bg'
    | 'ca'
    | 'zh'
    | 'zh-TW'
    | 'hr'
    | 'cs'
    | 'da'
    | 'fa-AF'
    | 'nl'
    | 'en'
    | 'et'
    | 'fa'
    | 'tl'
    | 'fi'
    | 'fr'
    | 'fr-CA'
    | 'ka'
    | 'de'
    | 'el'
    | 'gu'
    | 'ht'
    | 'ha'
    | 'he'
    | 'hi'
    | 'hu'
    | 'is'
    | 'id'
    | 'ga'
    | 'it'
    | 'ja'
    | 'kn'
    | 'kk'
    | 'ko'
    | 'lv'
    | 'lt'
    | 'mk'
    | 'ms'
    | 'ml'
    | 'mt'
    | 'mr'
    | 'mn'
    | 'no'
    | 'ps'
    | 'pl'
    | 'pt'
    | 'pt-PT'
    | 'pa'
    | 'ro'
    | 'ru'
    | 'sr'
    | 'si'
    | 'sk'
    | 'sl'
    | 'so'
    | 'es'
    | 'es-MX'
    | 'sw'
    | 'sv'
    | 'ta'
    | 'te'
    | 'th'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'uz'
    | 'vi'
    | 'cy';

  replace?: boolean | null;
}

export interface VideoCancelCaptionTranslationParams {
  /**
   * Target language whose queued or in-progress caption translation to cancel.
   */
  languageCode:
    | 'af'
    | 'sq'
    | 'am'
    | 'ar'
    | 'hy'
    | 'az'
    | 'bn'
    | 'bs'
    | 'bg'
    | 'ca'
    | 'zh'
    | 'zh-TW'
    | 'hr'
    | 'cs'
    | 'da'
    | 'fa-AF'
    | 'nl'
    | 'en'
    | 'et'
    | 'fa'
    | 'tl'
    | 'fi'
    | 'fr'
    | 'fr-CA'
    | 'ka'
    | 'de'
    | 'el'
    | 'gu'
    | 'ht'
    | 'ha'
    | 'he'
    | 'hi'
    | 'hu'
    | 'is'
    | 'id'
    | 'ga'
    | 'it'
    | 'ja'
    | 'kn'
    | 'kk'
    | 'ko'
    | 'lv'
    | 'lt'
    | 'mk'
    | 'ms'
    | 'ml'
    | 'mt'
    | 'mr'
    | 'mn'
    | 'no'
    | 'ps'
    | 'pl'
    | 'pt'
    | 'pt-PT'
    | 'pa'
    | 'ro'
    | 'ru'
    | 'sr'
    | 'si'
    | 'sk'
    | 'sl'
    | 'so'
    | 'es'
    | 'es-MX'
    | 'sw'
    | 'sv'
    | 'ta'
    | 'te'
    | 'th'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'uz'
    | 'vi'
    | 'cy';
}

export interface VideoAnalyticsParams {
  /**
   * Inclusive UTC start day in `YYYY-MM-DD` format.
   */
  from: string;

  /**
   * Inclusive UTC end day in `YYYY-MM-DD` format.
   */
  to: string;

  /**
   * Maximum number of video rows to return. Defaults to 50.
   */
  limit?: number;

  /**
   * Zero-based row offset. This report is an intentional offset-pagination
   * exception.
   */
  offset?: number | null;

  /**
   * Filter analytics to one video by its ID. Omit to include all account videos.
   */
  videoId?: string;
}

export interface VideoAnalyticsTimeseriesParams {
  /**
   * Inclusive UTC start day in `YYYY-MM-DD` format.
   */
  from: string;

  /**
   * Inclusive UTC end day in `YYYY-MM-DD` format.
   */
  to: string;

  /**
   * Bucket size. Defaults to `DAILY`; `HOURLY` supports windows of up to 14 days.
   */
  granularity?: 'DAILY' | 'HOURLY';
}

export declare namespace Videos {
  export {
    type VideoListResponse as VideoListResponse,
    type VideoCreateResponse as VideoCreateResponse,
    type VideoRetrieveResponse as VideoRetrieveResponse,
    type VideoUpdateResponse as VideoUpdateResponse,
    type VideoDeleteResponse as VideoDeleteResponse,
    type VideoUploadResponse as VideoUploadResponse,
    type VideoTranscriptResponse as VideoTranscriptResponse,
    type VideoUpdateTranscriptResponse as VideoUpdateTranscriptResponse,
    type VideoRequestCaptionTranslationResponse as VideoRequestCaptionTranslationResponse,
    type VideoCancelCaptionTranslationResponse as VideoCancelCaptionTranslationResponse,
    type VideoAnalyticsResponse as VideoAnalyticsResponse,
    type VideoAnalyticsTimeseriesResponse as VideoAnalyticsTimeseriesResponse,
    type VideoListResponsesCursor as VideoListResponsesCursor,
    type VideoListParams as VideoListParams,
    type VideoCreateParams as VideoCreateParams,
    type VideoUpdateParams as VideoUpdateParams,
    type VideoUploadParams as VideoUploadParams,
    type VideoTranscriptParams as VideoTranscriptParams,
    type VideoUpdateTranscriptParams as VideoUpdateTranscriptParams,
    type VideoRequestCaptionTranslationParams as VideoRequestCaptionTranslationParams,
    type VideoCancelCaptionTranslationParams as VideoCancelCaptionTranslationParams,
    type VideoAnalyticsParams as VideoAnalyticsParams,
    type VideoAnalyticsTimeseriesParams as VideoAnalyticsTimeseriesParams,
  };
}
