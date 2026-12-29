import '../../css/finder.css';
import ACore, { _, $ } from "../../ACore";
import { quickAssign } from "absol/src/HTML5/OOP";
import { fileInfoOf, fileSize2Text } from "../utils";
import ExtIcons from "../../assets/exticons/catalog.json";
import MessageInput from "../messageinput/MessageInput";
import { formatDateTime, implicitDate } from "absol/src/Time/datetime";
import TextMeasure from "../TextMeasure";
import { StatFieldDefinitions } from "./FinderAbstraction";
import CheckboxInput from "../CheckBoxInput";
import IconButton from "../IconButton";
import LangSys from "absol/src/HTML5/LanguageSystem";

var thumbnailCache = {};

var dbSync;
var getDb = () => {
    dbSync = dbSync || new Promise((resolve) => {
        var request = window.indexedDB.open('FileThumbnailDB', 1);
        request.onupgradeneeded = (event) => {
            var db = event.target.result
            db.createObjectStore("files", {});
        };
        request.onsuccess = (event) => {
            var db = event.target.result;
            var request1;
            if (localStorage.getItem('FileThumbnail_clear_cache') === '1') {
                localStorage.removeItem('FileThumbnail_clear_cache');
                request1 = db.transaction('files', 'readwrite').objectStore('files').clear();
                request1.onsuccess = () => {
                    resolve(db);
                }
                request1.onerror = () => {
                    resolve(null);
                }
            }
            else
                resolve(db);
        }
        request.onerror = () => {
            resolve(null);
        }
    });
    return dbSync;
}

var dbGetItem = (key) => {
    return getDb().then(db => {
        if (!db) return null;
        var request = db.transaction('files').objectStore('files').get(key);
        return new Promise(resolve => {
            request.onsuccess = (event) => {
                var data = event.target.result;
                resolve(data);
            };
            request.onerror = () => {
                resolve(null);
            }
        })
    });
};

var dbSetItem = (key, value) => {
    return getDb().then(db => {
        if (!db) return null;
        var objectStore = db.transaction('files', 'readwrite').objectStore('files');
        var request = objectStore.put(value, key);
        return new Promise(resolve => {
            request.onsuccess = (event) => {
                var data = event.target.result;
                resolve(data);
            };
            request.onerror = () => {
                resolve(null);
            }
        });
    });
};

document.addEventListener('keydown', (event) => {
    if (event.ctrlKey && event.key === 'F5') {
        localStorage.setItem('FileThumbnail_clear_cache', '1');
    }
});


var url2small = url => {
    return new Promise(resolve => {
        var image = new Image();
        image.crossOrigin = 'anonymous';
        image.src = url;
        image.onload = function () {
            var now = new Date();

            if (image.naturalWidth <= 200 && image.naturalHeight < 200) {
                resolve(url);
                return;
            }
            var scale = Math.min(200 / image.naturalWidth, 200 / image.naturalHeight);
            var width = Math.round(image.naturalWidth * scale);
            var height = Math.round(image.naturalHeight * scale);
            var canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            var ctx = canvas.getContext('2d');
            for (var i = 0; i < 20; ++i)
                for (var j = 0; j < 20; ++j) {
                    ctx.fillStyle = (i ^ j) & 1 ? '#BBBBBB' : '#FFFFFF';
                    ctx.fillRect(i * 10, j * 10, 10, 10);
                }
            ctx.drawImage(image, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', 0.5));
        };
    });
};


var getThumbnailUrl = url => {
    if (!thumbnailCache[url]) {
        thumbnailCache[url] = dbGetItem(url).then(result => {
            if (!result) {
                result = url2small(url).then(canvasResult => {
                    if (canvasResult) dbSetItem(url, canvasResult);
                    return canvasResult;
                });
            }
            return result;
        });
    }
    return thumbnailCache[url];
};

/**
 * @extends {AElement}
 * @constructor
 */
function FileThumbnail() {
    this._value = null;
    this._valueInfo = {};
    this.$fileName = $('.as-file-thumbnail-file-name', this);
    this.$bg = $('.as-file-thumbnail-background', this);
    this.$externalFields = [];
    this.$quickMenu = $('.as-file-thumbnail-quick-menu', this)
        .on('select', event => {
            var menuEvent = quickAssign({}, event);
            menuEvent.type = 'quickmenuselect';
            menuEvent.target = this;
            this.emit('quickmenuselect', menuEvent);
        });
    this.$checkbox = $('checkboxinput', this)
        .on('change', (event) => {
            this.classList.toggle('as-checked', !!this.$checkbox.checked);
            this.emit('checkedchange', {type: 'checkedchange', target: this, originalEvent: event.originalEvent|| event});
        });
    /***
     * @type {FileStat}
     * @name stat
     * @memberOf FileThumbnail#
     */

    /***
     * @type {string}
     * @name fileName
     * @memberOf FileThumbnail#
     */
    /***
     * @type {string|null}
     * @name fileType
     * @memberOf FileThumbnail#
     */
    /***
     * @type {string|null}
     * @name thumbnail
     * @memberOf FileThumbnail#
     */
    /***
     * @type {boolean}
     * @name isDirectory
     * @memberOf FileThumbnail#
     */
    /***
     * @type {boolean}
     * @name showQuickMenu
     * @memberOf FileThumbnail#
     */
    /***
     * @type {Array|function(): Array}
     * @name quickMenuItems
     * @memberOf FileThumbnail#
     */
    /***
     * @type {string[]}
     * @name externalFields
     * @memberOf FileThumbnail#
     */
}


FileThumbnail.tag = 'FileThumbnail'.toLowerCase();


FileThumbnail.render = function () {
    return _({
        extendEvent: ['checkedchange', 'fieldaction', 'quickmenuselect'],
        class: 'as-file-thumbnail',
        attr: { 'data-display-mode': 'list_item' },
        child: [
            {
                tag: CheckboxInput,
                style: { size: 'regular' }
            },
            {
                class: 'as-file-thumbnail-background'
            },
            {
                class: 'as-file-thumbnail-file-name',
                child: []
            },
            {
                class: 'as-file-thumbnail-hover',
                child: 'span.mdi.mdi-check-bold'
            },
            {
                class: 'as-file-thumbnail-check',
                child: 'span.mdi.mdi-check-bold'
            },
            {
                tag: IconButton,
                class: ['as-file-thumbnail-quick-menu', 'as-finder-quick-menu-btn'],
                attr: { 'aria-label': LangSys.getText('txt_actions') },
                props: { icon: 'span.mdi.mdi-dots-vertical' },
                on: {
                    click: event => event.stopPropagation(),
                    dblclick: event => event.stopPropagation()
                }
            }
        ]
    });
};


FileThumbnail.prototype._updateFileName = function () {
    var fileName = this.fileName;
    if (!fileName) {
        return;
    }
    var parts;
    var matched;
    matched = fileName.match(/([^_+\-.]+)|([_+\-.]+)/g);
    parts = matched || [];
    if (parts.length > 2 && parts[parts.length - 2] === '.') {
        parts[parts.length - 2] += parts[parts.length - 1];
        parts.pop();
    }
    parts = parts.map(txt => {
        return _({ tag: 'span', child: { text: txt } });
    });
    this.$fileName.clearChild().addChild(parts);
};

FileThumbnail.prototype._updateThumbnail = function () {
    var previewUrl;
    var thumbnail = this.thumbnail;
    var fileType = this.isDirectory ? 'folder' : this.fileType;
    if (thumbnail) {
        if (typeof thumbnail === "string") {
            this._previewUrl = thumbnail;
            getThumbnailUrl(thumbnail).then(smallerUrl => {
                if (thumbnail !== this._previewUrl) return;
                this.$bg.addStyle('backgroundImage', 'url("' + smallerUrl + '")');
            })
        }
        else if (thumbnail instanceof Blob || thumbnail instanceof File) {
            thumbnail.url = thumbnail.url || URL.createObjectURL(thumbnail);
            this._previewUrl = thumbnail.url;
        }
    }
    if (ExtIcons.indexOf(fileType) >= 0) {
        previewUrl = MessageInput.iconAssetRoot + '/' + fileType + '.svg';
    }
    else {
        previewUrl = MessageInput.iconAssetRoot + '/' + 'blank' + '.svg';
    }

    if (previewUrl) {
        this.$bg.addStyle('backgroundImage', 'url("' + encodeURI(previewUrl) + '")');
    }
    else {
        this.$bg.removeStyle('backgroundImage');
    }
};

FileThumbnail.prototype.externalFieldHandlers = Object.create(null);

FileThumbnail.prototype.externalFieldHandlers.string = function (value, ctn) {
    if (value instanceof HTMLElement) {
        ctn.clearChild();
        ctn.addChild(value);
        return;
    }
    ctn.innerText = String(value);
};

FileThumbnail.prototype.externalFieldHandlers.date = function (value, ctn) {
    var date = implicitDate(value);
    ctn.innerText = date ? formatDateTime(date, 'dd/MM/yyyy') : '';
};

FileThumbnail.prototype.externalFieldHandlers.date_time = function (value, ctn) {
    var date = implicitDate(value);
    ctn.innerText = date ? formatDateTime(date, 'dd/MM/yyyy HH:mm') : '';
};

FileThumbnail.prototype.externalFieldHandlers.number = function (value, ctn, definition) {
    if (definition.unit === 'bytes') {
        ctn.innerText = this.isDirectory ? '' : fileSize2Text(value);
    }
    else {
        ctn.innerText = String(value);
    }
};

FileThumbnail.prototype.externalFieldHandlers.status_action = function (value, ctn, definition) {
    ctn.clearChild();
    if (typeof value !== 'object') {
        ctn.innerText = String(value);
        return;
    }

    var icon = value.status === 'accepted' ? '✓' : value.status === 'denied' ? '✗' : '…';
    ctn.addChild(_({
        tag: 'span',
        attr: { 'data-status': value.status, title: value.status, role: 'img', 'aria-label': value.status },
        child: { text: icon + ' ' }
    }));
    if (!value.text) return;
    if (!definition.command) {
        ctn.appendChild(document.createTextNode(value.text));
        return;
    }
    ctn.addChild(_({
        tag: 'button',
        class: 'as-file-thumbnail-action',
        attr: { type: 'button' },
        child: { text: value.text },
        on: {
            click: event => {
                event.stopPropagation();
                this.emit('fieldaction', { command: definition.command });
            },
            dblclick: event => event.stopPropagation()
        }
    }));
};

FileThumbnail.prototype._updateExternalFields = function () {
    var fields = this.externalFields;
    var ctn;
    while (this.$externalFields.length < fields.length) {
        ctn = _('.as-file-thumbnail-external-field');
        this.addChildBefore(ctn, this.$quickMenu);
        this.$externalFields.push(ctn);
    }
    while (this.$externalFields.length > fields.length) {
        this.$externalFields.pop().remove();
    }
    var stat = Object.assign({}, this.stat, this._valueInfo);
    for (var i = 0; i < fields.length; i++) {
        ctn = this.$externalFields[i];
        var field = fields[i];
        ctn.attr('data-field', field);
        var value = stat[field];
        if (value == null) {
            ctn.clearChild();
            continue;
        }
        var definition = StatFieldDefinitions[field];
        var handler = definition && this.externalFieldHandlers[definition.type];
        if (!handler) handler = this.externalFieldHandlers.string;
        handler.call(this, value, ctn, definition);
    }
};

FileThumbnail.prototype.getColumnWidths = function () {
    var texts = [this.$fileName.innerText];
    var extTexts = this.$externalFields.map(function (field) {
        return field.innerText;
    });
    texts = texts.concat(extTexts);
    var res = texts.map(txt => {
        return Math.ceil(TextMeasure.measureWidth(txt || '', TextMeasure.FONT_ROBOTO, 14));
    });

    res.unshift(20, 24);
    return res;
};

FileThumbnail.property = {};

FileThumbnail.property.displayMode = {
    set: function (value) {
        var prevValue = this.displayMode;
        if (['details', 'list_item', 'small_icon', 'medium_icon', 'large_icon', 'compact_details'].indexOf(value) < 0) {
            value = 'list_item';
        }
        if (prevValue !== value) {
            this.attr('data-display-mode', value);
        }
    },
    get: function () {
        return this.attr('data-display-mode') || 'list_item';
    }
};

FileThumbnail.property.value = {
    set: function (value) {
        value = value || null;
        this._value = value;
        this._valueInfo = fileInfoOf(value);
        this._updateFileName();
        this._updateThumbnail();
        this._updateExternalFields();
    },
    get: function () {
        return this._value;
    }
};


FileThumbnail.property.fileName = {
    set: function (value) {
        this._fileName = value;
        this._updateFileName();
    },
    get: function () {
        return this._fileName || (this._valueInfo && this._valueInfo.name) || null;
    }
};


FileThumbnail.property.fileType = {
    set: function (value) {
        this._fileType = value;
        this._updateThumbnail();
    },
    /***
     * @this FileThumbnail
     * @return {*}
     */
    get: function () {
        if (this.isDirectory) return null;
        return this._fileType || (this._valueInfo && this._valueInfo.type) || null;
    }
};

FileThumbnail.property.checked = {
    set: function (value) {
        if (value) {
            this.addClass('as-checked');
        }
        else {
            this.removeClass('as-checked');
        }
        this.$checkbox.checked = !!value;
    },
    get: function () {
        return this.hasClass('as-checked');
    }
};


FileThumbnail.property.thumbnail = {
    set: function (value) {
        this._thumbnail = value || null;
        this._updateThumbnail();
    },
    get: function () {
        return this._thumbnail;
    }
};

FileThumbnail.property.isDirectory = {
    set: function (value) {
        if (value) {
            this.addClass('as-is-directory');
        }
        else {
            this.removeClass('as-is-directory');
        }
    },
    get: function () {
        return this.hasClass('as-is-directory');
    }
};

FileThumbnail.property.externalFields = {
    set: function (fields) {
        if (!Array.isArray(fields)) fields = [];
        this._externalFields = fields;
        this._updateExternalFields();
    },
    get: function () {
        return this._externalFields || [];
    }
};

FileThumbnail.property.showCheck = {
    set: function (value) {
        this.classList.toggle('as-show-check', !!value);
    },
    get: function () {
        return this.hasClass('as-show-check');
    }
};

FileThumbnail.property.showQuickMenu = {
    set: function (value) {
        this.classList.toggle('as-show-quick-menu', !!value);
    },
    get: function () {
        return this.hasClass('as-show-quick-menu');
    }
};

FileThumbnail.property.quickMenuItems = {
    set: function (items) {
        this.$quickMenu.items = items;
    },
    get: function () {
        return this.$quickMenu.items;
    }
};

ACore.install(FileThumbnail);

export default FileThumbnail;
