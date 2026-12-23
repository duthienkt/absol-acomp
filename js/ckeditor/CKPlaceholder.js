import ACore, { _ } from "../../ACore";
import '../../css/ckplaceholder.css';
import { CKExtensionDict, ckInit, ckMakeDefaultConfig } from "./plugins";
import CKStickyToolbarController from "./CKStickyToolbarController";
import { AbstractInput } from "../Abstraction";
import { mixClass } from "absol/src/HTML5/OOP";

/***
 * @extends AElement
 * @constructor
 */
function CKPlaceholder() {
    this.$attachhook = _('attachhook').addTo(this);
    this.$attachhook.once('attached', this.eventHandler.attached);
    this._pendingData = '';
    this.isReady = false;
    this._initializing = false;
    this.editor = null;
    this._extensions = [];
    this._config = this._makeInitConfig();
    this.afterReady = new Promise(rs => {
        this.on('editorready', rs);
    });
    this.stickyToolbarCtrl = null;
    /***
     * @type {{}}
     * @name config
     * @memberOf CKPlaceholder#
     */
    /***
     * @type {string[]}
     * @name extensions
     * @memberOf CKPlaceholder#
     */
    /***
     *
     * @type {boolean}
     */
    this.stickyToolbar = true;
    AbstractInput.call(this);
}


mixClass(CKPlaceholder, AbstractInput);


CKPlaceholder.tag = 'CKPlaceholder'.toLowerCase();

CKPlaceholder.render = function () {
    return _({
        extendEvent: ['editorcreated', 'editorready', 'editorerror', 'change', 'command', 'focus'],
        class: 'as-ck-placeholder'
    });
};

CKPlaceholder.prototype.mode = 'replace';

/**
 *
 * @param {string}data
 * @private
 * @returns {string}
 */
CKPlaceholder.prototype._implicit = function (data) {
    if (typeof data !== "string") data = '';
    var self = this;
    return this._extensions.slice().reverse().reduce(function (ac, cr) {
        var extension = CKExtensionDict[cr];
        if (extension.implicit) {
            ac = extension.implicit(ac, self);
        }
        return ac;
    }, data);
};

/**
 *
 * @param {string}data
 * @private
 * @returns {string}
 */
CKPlaceholder.prototype._explicit = function (data) {
    var self = this;
    return this._extensions.reduce(function (ac, cr) {
        var extension = CKExtensionDict[cr];
        if (extension && extension.explicit) {
            ac = extension.explicit(ac, self);
        }
        return ac;
    }, data);
};

/***
 * @returns {{}}
 * @protected
 */
CKPlaceholder.prototype._makeInitConfig = function () {
    return {};
};

CKPlaceholder.prototype.focus = function () {
    if (this.focusing) return;//anti loop
    this.focusing = true;
    try {
        HTMLElement.prototype.focus.call(this);
        if (this.editor) {
            this.editor.editing.view.focus();
        }
        else {
            this.once('editorready', () => {
                if (this.editor) this.editor.editing.view.focus();
            })
        }
    }
    catch (e) {
        console.error(e);
    }
    this.focusing = false;
};


CKPlaceholder.prototype.selectNext = function () {
};

/***
 * @memberOf CKPlaceholder#
 * @type {{}}
 */
CKPlaceholder.eventHandler = {};

function normalizeSize(value) {
    if (typeof value === 'number' && isFinite(value)) return value + 'px';
    return typeof value === 'string' ? value.trim() : '';
}

/***
 * @this CKPlaceholder
 */
CKPlaceholder.eventHandler.attached = function () {
    this.$attachhook.remove();
    this._initializing = true;
    var pendingData = this._pendingData;
    var config = Object.assign({}, this.config);
    var parent = this.parentElement;
    var isWrapper = parent && parent.hasClass && parent.hasClass('as-ckeditor-wrapper');
    var wrapperWidth = isWrapper ? normalizeSize(parent.style.getPropertyValue('--as-width')) : '';
    var wrapperHeight = isWrapper ? normalizeSize(parent.style.getPropertyValue('--as-height')) : '';
    var styleWidth = normalizeSize(this.style.width);
    var styleHeight = normalizeSize(this.style.height);
    this._requestedWidth = wrapperWidth || styleWidth || normalizeSize(config.width);
    this._frameHeight = this.mode === 'replace' ? wrapperHeight || styleHeight : '';
    this._requestedHeight = this._frameHeight || (this.mode === 'replace' ? normalizeSize(config.height) : '');
    if (this._requestedWidth && styleWidth !== this._requestedWidth) this.style.width = this._requestedWidth;
    if (this.mode !== 'replace' && (wrapperHeight || !styleHeight && config.height != null)) {
        this.style.height = wrapperHeight || normalizeSize(config.height);
    }
    if (this.mode === 'replace') {
        if (this._frameHeight && styleHeight !== this._frameHeight) this.style.height = this._frameHeight;
        if (this._frameHeight) this.addClass('as-ck-has-frame-height');
        else this.removeClass('as-ck-has-frame-height');
    }

    ckInit().then(function (CKEDITOR5) {
        if (!CKEDITOR5) throw new Error('Unable to load CKEditor 5');
        config = ckMakeDefaultConfig(config, this.extensions, this);
        config.absolEditor = this;
        this._extensions.forEach(function (name) {
            var extension = CKExtensionDict[name];
            if (extension && extension.extendMethods) {
                Object.assign(this, extension.extendMethods);
            }
        }.bind(this));
        config.initialData = this._implicit(pendingData);

        this._editorSource = document.createElement('div');
        this._editorSource.className = 'as-ck-editor-source';
        this.appendChild(this._editorSource);
        var EditorClass = this.mode === 'replace' ? CKEDITOR5.ClassicEditor : CKEDITOR5.InlineEditor;
        if (this.mode !== 'replace' && !config.plugins && !(EditorClass.builtinPlugins || []).length) {
            config.plugins = CKEDITOR5.ClassicEditor.builtinPlugins;
        }
        return EditorClass.create(this._editorSource, config);
    }.bind(this)).then(function (editor) {
        this.editor = editor;
        this.editor.placeHolderElt = this;
        this._initializing = false;
        this.editor.model.document.on('change:data', this.eventHandler.change.bind(this));
        this.editor.editing.view.document.on('focus', this.eventHandler.focus.bind(this));
        if (this._pendingData !== pendingData) {
            this.editor.setData(this._implicit(this._pendingData));
        }
        this.isReady = true;
        if (this.readOnly) this.eventHandler.setReadOnly.call(this, true);
        this.eventHandler.applySize.call(this);
        this.emit('editorcreated', { type: 'editorcreated', target: this, editor: this.editor }, this);
        this.emit('editorready', { type: 'editorready', target: this, editor: this.editor }, this);
    }.bind(this)).catch(function (error) {
        this._initializing = false;
        this._editorError = error;
        if (this._editorSource && this._editorSource.parentElement) this._editorSource.remove();
        console.error(error);
        this.emit('editorerror', { type: 'editorerror', target: this, error: error }, this);
        this.emit('editorready', { type: 'editorready', target: this, editor: null, error: error }, this);
    }.bind(this));
};

CKPlaceholder.eventHandler.applySize = function () {
    var editorElement = this.editor.ui.view.element;
    var editable = this.editor.ui.getEditableElement();
    if (editorElement) {
        editorElement.classList.add('as-ck-editor');
    }
    if (editable && this.mode === 'replace') {
        if (this._frameHeight) {
            editable.style.height = '100%';
            editable.style.minHeight = '0';
        }
        else if (this._requestedHeight) {
            editable.style.height = this._requestedHeight;
            editable.style.minHeight = '0';
        }
        else {
            editable.style.minHeight = '500px';
        }
    }
};

CKPlaceholder.eventHandler.change = function () {
    this.emit('change', { type: 'change', target: this, editor: this.editor }, this);
};

CKPlaceholder.eventHandler.focus = function (event) {
    this.emit('focus', { target: this, type: 'focus', originalEvent: event }, this);
};

CKPlaceholder.eventHandler.setReadOnly = function (value) {
    if (!this.editor) return;
    if (value) this.editor.enableReadOnlyMode('as-ck-placeholder');
    else this.editor.disableReadOnlyMode('as-ck-placeholder');
};


CKPlaceholder.property.readOnly = {
    set: function (value) {
        value = !!value;
        if (value) {
            this.addClass('as-read-only');
        }
        else {
            this.removeClass('as-read-only');
        }
        CKPlaceholder.eventHandler.setReadOnly.call(this, value);
    },
    get: function () {
        return this.hasClass('as-read-only');
    }
};

CKPlaceholder.property.data = {
    /***
     * @this CKPlaceholder
     * @param data
     */
    set: function (data) {
        if (typeof data !== "string") data = '';
        if (this.isReady) {
            this.editor.setData(this._implicit(data));
        }
        else {
            this._pendingData = data;
        }
    },
    /***
     * @this CKPlaceholder
     * @returns {string}
     */
    get: function () {
        if (this.isReady) return this._explicit(this.editor.getData());
        return this._pendingData;
    }
};

CKPlaceholder.property.rawData = {
    get: function () {
        if (this.editor) return this.editor.getData();
        return this._implicit(this._pendingData);
    }
};

CKPlaceholder.property.config = {
    set: function (value) {
        if (this.editor || this._initializing) {
            throw new Error("Can not set config after the CKEditor created");
        }
        this._config = Object.assign(this._makeInitConfig(), value);
    },
    get: function () {
        return this._config;
    }
};

CKPlaceholder.property.extensions = {
    set: function (value) {
        if (this.editor || this._initializing) {
            throw new Error("Can not set extensions after the CKEditor created");
        }
        value = value || [];
        if (typeof value === "string") value = [value];
        if (!(value instanceof Array)) value = [];
        this._extensions = value.filter(function (c) {
            return typeof c === "string" && c.length > 0 && CKExtensionDict[c];
        });
    },
    get: function () {
        return this._extensions;
    }
};


CKPlaceholder.property.stickyToolbar = {
    set: function (value) {
        value = !!value;
        if (value) {
            this.addClass('as-has-sticky-toolbar');
        }
        else {
            this.removeClass('as-has-sticky-toolbar');
        }
        this.afterReady.then(() => {
            if (this.mode !== 'replace' || !this.editor) return;
            var editorElement = this.editor.ui.view.element;
            if (this.stickyToolbar) {
                if (!this.stickyToolbarCtrl) {
                    this.stickyToolbarCtrl = new CKStickyToolbarController(this);
                }
                this.stickyToolbarCtrl.start();
            }
            else {
                if (editorElement) editorElement.classList.remove('as-has-sticky-toolbar');
                if (this.stickyToolbarCtrl) this.stickyToolbarCtrl.stop();
            }
        });
    },
    get: function () {
        return this.hasClass('as-has-sticky-toolbar');
    }
};

ACore.install(CKPlaceholder);


export default CKPlaceholder;