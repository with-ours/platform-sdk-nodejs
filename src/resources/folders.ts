// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Folders extends APIResource {
  /**
   * List the organization folders that group sources, destinations, experiments,
   * feature flags, dashboards, locations, and videos, in name order. `itemCount`
   * counts every kind of item unless you send `entityKind`. Folders only organize;
   * they never change how an item runs. Folders inside a tag manager are separate:
   * see `GET /rest/v1/tag-manager-folders`. Requires API-key scope or current OAuth
   * user permission: folder:list
   */
  list(
    query: FolderListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<FolderListResponsesCursor, FolderListResponse> {
    return this._client.getAPIList('/rest/v1/folders', Cursor<FolderListResponse>, { query, ...options });
  }

  /**
   * Create an empty folder for the whole organization, then file items in it with
   * `POST /rest/v1/folders/move`. Names are unique ignoring case, so a repeated
   * request returns 409 instead of a second folder. Requires API-key scope or
   * current OAuth user permission: folder:create
   */
  create(body: FolderCreateParams, options?: RequestOptions): APIPromise<FolderCreateResponse> {
    return this._client.post('/rest/v1/folders', { body, ...options });
  }

  /**
   * Retrieve one folder. `itemCount` is null here; read it from
   * `GET /rest/v1/folders`. Missing IDs and IDs this credential cannot access return
   * the same 404. Requires API-key scope or current OAuth user permission:
   * folder:find
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<FolderRetrieveResponse> {
    return this._client.get(path`/rest/v1/folders/${id}`, options);
  }

  /**
   * Rename a folder, or change its color or description. Only the fields you send
   * change; items stay in the folder. Requires API-key scope or current OAuth user
   * permission: folder:update
   */
  update(id: string, body: FolderUpdateParams, options?: RequestOptions): APIPromise<FolderUpdateResponse> {
    return this._client.patch(path`/rest/v1/folders/${id}`, { body, ...options });
  }

  /**
   * Delete a folder for everyone in the organization. Its items are kept and become
   * unfiled. This cannot be undone. Requires API-key scope or current OAuth user
   * permission: folder:delete
   */
  delete(id: string, options?: RequestOptions): APIPromise<FolderDeleteResponse> {
    return this._client.delete(path`/rest/v1/folders/${id}`, options);
  }

  /**
   * Move up to 100 items of one kind into a folder, or send `folderId: null` to take
   * them out. An item is in one folder at a time, so this replaces its current one.
   * The change is immediate and needs no publish. The credential also needs the
   * scope that edits the items, for example `source:update` for sources or
   * `web-analytics:write` for dashboards. If any item or the folder is missing or
   * not editable by this credential, the call returns 404 and moves nothing.
   * Repeating the same call is safe. Requires API-key scope or current OAuth user
   * permission: folder:update
   */
  move(body: FolderMoveParams, options?: RequestOptions): APIPromise<FolderMoveResponse> {
    return this._client.post('/rest/v1/folders/move', { body, ...options });
  }
}

export type FolderListResponsesCursor = Cursor<FolderListResponse>;

export interface FolderListResponse {
  id: string;

  accountId: string;

  name: string;

  /**
   * Badge color, or null.
   */
  color?:
    | 'slate'
    | 'blue'
    | 'indigo'
    | 'violet'
    | 'pink'
    | 'red'
    | 'orange'
    | 'amber'
    | 'emerald'
    | 'teal'
    | 'cyan'
    | null;

  createdAt?: string | null;

  description?: string | null;

  /**
   * Items filed in the folder. Counted on the folder list only; null elsewhere.
   */
  itemCount?: number | null;

  updatedAt?: string | null;
}

export interface FolderCreateResponse {
  id: string;

  accountId: string;

  name: string;

  /**
   * Badge color, or null.
   */
  color?:
    | 'slate'
    | 'blue'
    | 'indigo'
    | 'violet'
    | 'pink'
    | 'red'
    | 'orange'
    | 'amber'
    | 'emerald'
    | 'teal'
    | 'cyan'
    | null;

  createdAt?: string | null;

  description?: string | null;

  /**
   * Items filed in the folder. Counted on the folder list only; null elsewhere.
   */
  itemCount?: number | null;

  updatedAt?: string | null;
}

export interface FolderRetrieveResponse {
  id: string;

  accountId: string;

  name: string;

  /**
   * Badge color, or null.
   */
  color?:
    | 'slate'
    | 'blue'
    | 'indigo'
    | 'violet'
    | 'pink'
    | 'red'
    | 'orange'
    | 'amber'
    | 'emerald'
    | 'teal'
    | 'cyan'
    | null;

  createdAt?: string | null;

  description?: string | null;

  /**
   * Items filed in the folder. Counted on the folder list only; null elsewhere.
   */
  itemCount?: number | null;

  updatedAt?: string | null;
}

export interface FolderUpdateResponse {
  id: string;

  accountId: string;

  name: string;

  /**
   * Badge color, or null.
   */
  color?:
    | 'slate'
    | 'blue'
    | 'indigo'
    | 'violet'
    | 'pink'
    | 'red'
    | 'orange'
    | 'amber'
    | 'emerald'
    | 'teal'
    | 'cyan'
    | null;

  createdAt?: string | null;

  description?: string | null;

  /**
   * Items filed in the folder. Counted on the folder list only; null elsewhere.
   */
  itemCount?: number | null;

  updatedAt?: string | null;
}

export interface FolderDeleteResponse {
  id: string;

  deleted: boolean;
}

export interface FolderMoveResponse {
  /**
   * Items now in the folder, or now unfiled when folderId is null.
   */
  assignedCount: number;

  assignments: Array<FolderMoveResponse.Assignment>;

  entityKind: 'source' | 'destination' | 'experiment' | 'featureFlag' | 'dashboard' | 'map' | 'media';

  folderId?: string | null;
}

export namespace FolderMoveResponse {
  export interface Assignment {
    entityId: string;

    folderId?: string | null;
  }
}

export interface FolderListParams extends CursorParams {
  /**
   * Count only items of this kind in itemCount, and list folders that hold some
   * first. Every folder is still returned.
   */
  entityKind?: 'source' | 'destination' | 'experiment' | 'featureFlag' | 'dashboard' | 'map' | 'media';

  /**
   * Case-insensitive substring match on the folder name.
   */
  search?: string;
}

export interface FolderCreateParams {
  /**
   * Folder name. Case-insensitively unique within the organization.
   */
  name: string;

  /**
   * Optional folder badge color.
   */
  color?:
    | 'slate'
    | 'blue'
    | 'indigo'
    | 'violet'
    | 'pink'
    | 'red'
    | 'orange'
    | 'amber'
    | 'emerald'
    | 'teal'
    | 'cyan'
    | null;

  /**
   * Optional short description for the folder.
   */
  description?: string | null;
}

export interface FolderUpdateParams {
  /**
   * Updated folder badge color, or null to clear.
   */
  color?:
    | 'slate'
    | 'blue'
    | 'indigo'
    | 'violet'
    | 'pink'
    | 'red'
    | 'orange'
    | 'amber'
    | 'emerald'
    | 'teal'
    | 'cyan'
    | null;

  /**
   * Updated folder description, or null to clear.
   */
  description?: string | null;

  /**
   * Updated folder name. Case-insensitively unique within the organization.
   */
  name?: string;
}

export interface FolderMoveParams {
  /**
   * IDs of the items to move, 1 to 100.
   */
  entityIds: Array<string>;

  /**
   * What the items are. One call moves one kind. Use `map` for locations and `media`
   * for videos.
   */
  entityKind: 'source' | 'destination' | 'experiment' | 'featureFlag' | 'dashboard' | 'map' | 'media';

  /**
   * Folder to move the items into, or null to take them out of their folder.
   */
  folderId: string | null;
}

export declare namespace Folders {
  export {
    type FolderListResponse as FolderListResponse,
    type FolderCreateResponse as FolderCreateResponse,
    type FolderRetrieveResponse as FolderRetrieveResponse,
    type FolderUpdateResponse as FolderUpdateResponse,
    type FolderDeleteResponse as FolderDeleteResponse,
    type FolderMoveResponse as FolderMoveResponse,
    type FolderListResponsesCursor as FolderListResponsesCursor,
    type FolderListParams as FolderListParams,
    type FolderCreateParams as FolderCreateParams,
    type FolderUpdateParams as FolderUpdateParams,
    type FolderMoveParams as FolderMoveParams,
  };
}
