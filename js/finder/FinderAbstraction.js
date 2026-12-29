/**
 * @typedef {Object} StatusAction
 * @property {'accepted'|'denied'|'pending'} status
 * @property {string} text Action label, e.g. "Chi tiết".
 */

/**
 * Metadata for a file or directory. Optional fields depend on the backend.
 * @typedef {Object} FileStat
 * @property {string} [id] Backend identifier.
 * @property {string} name File or directory name.
 * @property {string} [displayName] Name displayed in Finder.
 * @property {string} path Path in the backend filesystem.
 * @property {string} [parentId] Identifier of the parent directory.
 * @property {number} [size] Size in bytes.
 * @property {string} [mimeType] MIME type.
 * @property {string} [extension] File extension.
 * @property {boolean} isDirectory Whether the entry is a directory.
 * @property {boolean} [isSymbolicLink] Whether the entry is a symbolic link.
 * @property {Date|number} [createdDate] Creation date or timestamp.
 * @property {Date|number} [createdTime] Creation time as a Unix timestamp in seconds.
 * @property {number} [mtime] Last modification time as a Unix timestamp in seconds.
 * @property {Date|number} [modifiedDate] Last modification date or timestamp.
 * @property {Date|number} [accessedDate] Last access date or timestamp.
 * @property {Date|number} [statusChangedDate] Date or timestamp of the last metadata change.
 * @property {string} [ownerId] Owner identifier.
 * @property {string} [groupId] Group identifier.
 * @property {string} [displayManagingUnit] Display name of the unit responsible for managing the file or directory.
 * @property {Object} [permissions] Backend-specific permission metadata.
 * @property {boolean} [readable] Whether the entry can be read.
 * @property {boolean} [writable] Whether the entry can be written.
 * @property {boolean} [canAddFile] Whether a file can be created directly in this directory.
 * @property {boolean} [executable] Whether the entry can be executed.
 * @property {string} [version] Version label.
 * @property {string} [versionId] Backend version identifier.
 * @property {string} [etag] Entity tag.
 * @property {string} [checksum] Checksum value.
 * @property {string} [checksumAlgorithm] Algorithm used to compute the checksum.
 * @property {string} [storageClass] Backend storage class.
 * @property {string} [url] URL used to access the entry.
 * @property {boolean} [isVirtual] Whether the entry is virtual.
 * @property {Date|number} [effectiveDate] Date or timestamp when the document becomes valid.
 * @property {Date|number} [expirationDate] Date or timestamp when document validity ends.
 * @property {string} [createdBy] Identifier of the user who created the entry.
 * @property {string} [modifiedBy] Identifier of the user who last modified the entry.
 * @property {string} [description] Entry description.
 * @property {Array<*>} [tags] Tags associated with the entry.
 * @property {string} [status] Backend or document status.
 * @property {string} [displayStatus] Status text displayed in Finder.
 * @property {string} [displayConfirmation] Confirmation text displayed in Finder.
 * @property {StatusAction} [displayApproval] Approval status and action displayed in Finder.
 */

/**
 * Translation keys in MLData and suggested value types for stat() fields.
 * Size is measured in bytes; date fields represent dates or timestamps.
 * statusChangedDate is a metadata change time, not a creation time.
 * createdBy/modifiedBy identify users; permissions is backend-specific metadata.
 * effectiveDate/expirationDate describe document validity, not storage deletion.
 * An ETag is not necessarily a checksum.
 * Backends may replace this dictionary to customize or extend the definitions.
 * For status_action fields, command names the Finder command invoked with the clicked file element.
 * @type {Object<string, {label: string, type: string, unit?: string, command?: string, viewable?: boolean, fallbackField?: string}>}
 */
export var StatFieldDefinitions = {
    id: { label: 'txt_id', type: 'string' },
    name: { label: 'txt_name', type: 'string', internal: true },
    displayName: { label: 'txt_display_name', type: 'string', fallbackField: 'name', viewable: true },
    path: { label: 'txt_path', type: 'string' },
    parentId: { label: 'txt_parent_id', type: 'string' },
    size: { label: 'txt_size', type: 'number', unit: 'bytes', viewable: true },
    mimeType: { label: 'txt_mime_type', type: 'string' },
    extension: { label: 'txt_extension', type: 'string' },
    isDirectory: { label: 'txt_is_directory', type: 'boolean', internal: true },
    isSymbolicLink: { label: 'txt_is_symbolic_link', type: 'boolean' },
    createdDate: { label: 'txt_created_date', type: 'date' },
    createdTime: { label: 'txt_created_time', type: 'date_time', viewable: true },
    mtime: { label: 'txt_mtime', type: 'date_time', viewable: true },
    modifiedDate: { label: 'txt_modified_date', type: 'date' },
    accessedDate: { label: 'txt_accessed_date', type: 'date' },
    statusChangedDate: { label: 'txt_status_changed_date', type: 'date' },
    ownerId: { label: 'txt_owner_id', type: 'string' },
    groupId: { label: 'txt_group_id', type: 'string' },
    displayManagingUnit: { label: 'txt_managing_unit', type: 'string', viewable: true },
    permissions: { label: 'txt_permissions', type: 'object' },
    readable: { label: 'txt_readable', type: 'boolean' },
    writable: { label: 'txt_writable', type: 'boolean' },
    executable: { label: 'txt_executable', type: 'boolean' },
    displayVersion: { label: 'txt_version', type: 'string', viewable: true },
    version: { label: 'txt_version', type: 'string' },
    versionId: { label: 'txt_version_id', type: 'string' },
    etag: { label: 'txt_etag', type: 'string' },
    checksum: { label: 'txt_checksum', type: 'string' },
    checksumAlgorithm: { label: 'txt_checksum_algorithm', type: 'string' },
    storageClass: { label: 'txt_storage_class', type: 'string' },
    url: { label: 'txt_url', type: 'string', internal: true },
    isVirtual: { label: 'txt_is_virtual', type: 'boolean' },
    effectiveDate: { label: 'txt_effective_date', type: 'date' },
    expirationDate: { label: 'txt_expiration_date', type: 'date' },
    createdBy: { label: 'txt_created_by', type: 'string' },
    modifiedBy: { label: 'txt_modified_by', type: 'string' },
    description: { label: 'txt_description', type: 'string' },
    tags: { label: 'txt_tags', type: 'array' },
    displayStatus: { label: 'txt_status', type: 'string', viewable: true },
    displayConfirmation: { label: 'txt_confirmation', type: 'string', viewable: true },
    displayApproval: { label: 'txt_approval', type: 'status_action', command: 'viewApproval', viewable: true },
    status: { label: 'txt_status', type: 'string' }
};

export var SupportedStatFields = [
    'id',
    'name',
    'displayName',
    'path',
    'parentId',
    'parentId',
    'size',
    'mimeType',
    'extension',
    'isDirectory',
    'isSymbolicLink',
    'mtime',
    'createdDate',
    'createdTime',
    'modifiedDate',
    'accessedDate',
    'statusChangedDate',
    'ownerId',
    'groupId',
    'displayManagingUnit',
    'permissions',
    'readable',
    'writable',
    'canAddFile',
    'executable',
    'version',
    'versionId',
    'etag',
    'checksum',
    'checksumAlgorithm',
    'storageClass',
    'url',
    'isVirtual',
    'effectiveDate',
    'expirationDate',
    'createdBy',
    'modifiedBy',
    'description',
    'tags',
    'displayStatus',
    'displayConfirmation',
    'displayApproval',
    'status'
];


/***
 *
 * @constructor
 */
export function FinderFileSystem() {

}

/**
 * Reference declaration of stat fields, including optional document metadata.
 * Backends should override this array with only the fields they actually support.
 * Replace the array rather than mutating this shared prototype value.
 * This declaration does not populate or validate stat() results.
 * @type {string[]}
 */
FinderFileSystem.prototype.supportedStatFields = SupportedStatFields.slice();


FinderFileSystem.prototype.readDir = function (path) {

};


FinderFileSystem.prototype.unlink = function (path) {
};

FinderFileSystem.prototype.stat = function (path) {

};

FinderFileSystem.prototype.exits = function (path) {
    return this.stat(path).then(stat => !!stat, () => false);
};


FinderFileSystem.prototype.rmdir = function (path) {

};

FinderFileSystem.prototype.mkdir = function (path) {

};


FinderFileSystem.prototype.writeFile = function (file, data) {

};

FinderFileSystem.prototype.copy = function () {

};


FinderFileSystem.prototype.rename = function (path, name) {

};

FinderFileSystem.prototype.move = function (oldPath, newPath) {

};

FinderFileSystem.prototype.clearCache = function () {

};
