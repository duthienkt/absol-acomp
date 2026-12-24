import ACore, { _, $ } from "../../ACore";
import OOP from "absol/src/HTML5/OOP";
import CKPlaceholder from "./CKPlaceholder";
import { arrayUnique } from "absol/src/DataStructure/Array";
import { CKExtensionDict } from "./plugins";
import { randomIdent } from "absol/src/String/stringGenerate";
import { escapeAttribute } from "./CKEditor5Utils";

/***
 * @extends CKPlaceholder
 * @constructor
 */
function CKInlineShortText() {
    CKPlaceholder.call(this);
    this.once('editorcreated', this.eventHandler.afterEditorCreated)
        .once('editorready', this.eventHandler.afterEditorReady);

}

OOP.mixClass(CKInlineShortText, CKPlaceholder);

CKInlineShortText.tag = 'CKInlineShortText'.toLowerCase();
CKInlineShortText.property = Object.assign({}, CKPlaceholder.property);
CKInlineShortText.eventHandler = Object.assign({}, CKPlaceholder.eventHandler);


CKInlineShortText.render = function () {
    return _({
        class: 'as-ck-inline-short-text',
        extendEvent: ['editorcreated', 'editorready', 'editorerror', 'change', 'command', 'focus'],
        id: randomIdent(8)
    });
};

CKInlineShortText.prototype.mode = 'inline';

CKInlineShortText.prototype._makeInitConfig = function () {
    return {
        toolbar: {
            items: this._extensions.map(function (name) {
                return CKExtensionDict[name] && CKExtensionDict[name].command;
            }).filter(Boolean)
        }
    };
};

CKInlineShortText.property.extensions = Object.assign({}, CKPlaceholder.property.extensions,
    {
        set: function (value) {
            value = typeof value === 'string' ? [value] : (value || []).slice();
            value.push('simple_text');
            value = arrayUnique(value);
            CKPlaceholder.property.extensions.set.call(this, value);
            this._config = Object.assign(this._config, this._makeInitConfig());
        }
    });




CKInlineShortText.eventHandler.afterEditorCreated = function () {
    var editor = this.editor;
    editor.editing.view.document.on('clipboardInput', function (event, data) {
        event.stop();
        if (editor.isReadOnly) return;
        var plainText = data.dataTransfer && data.dataTransfer.getData('text/plain');
        if (!plainText) return;
        var viewFragment = editor.data.processor.toView(this._implicit(escapeAttribute(plainText)));
        var modelFragment = editor.data.toModel(viewFragment);
        editor.model.change(function () {
            editor.model.insertContent(modelFragment);
        });
    }.bind(this), { priority: 'highest' });

    editor.editing.view.document.on('keydown', function (event, data) {
        if (data.keyCode === 13) {
            event.stop();
            this.blur();
        }
    }.bind(this), { priority: 'high' });
};

CKInlineShortText.eventHandler.afterEditorReady = function () {
    if (!this.editor) return;
    var toolbar = this.editor && this.editor.ui.view.toolbar;
    this.$toolbarElt = toolbar && toolbar.element ? $(toolbar.element) : null;
    if (this.$toolbarElt) this.$toolbarElt.addClass('as-ck-inline-short-text-toolbar');
    if (this.removeToolbar) this.$toolbarElt && this.$toolbarElt.addClass('as-hidden');
};


CKInlineShortText.property.removeToolbar = {
    set: function (value) {
        this._removeToolbar = !!value;
        if (this.$toolbarElt) {
            if (this._removeToolbar) {
                this.$toolbarElt.addClass('as-hidden');
            }
            else {
                this.$toolbarElt.removeClass('as-hidden');
            }
        }
    },
    get: function () {
        return this._removeToolbar;
    }
};


ACore.install(CKInlineShortText);

export default CKInlineShortText;