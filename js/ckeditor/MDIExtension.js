import { $, _ } from "../../ACore";
import { findMaxZIndex } from "../utils";
import MDIPicker from "../MDIPicker";
import AElement from "absol/src/HTML5/AElement";
import { insertObject, registerButton, registerInlineObject } from "./CKEditor5Utils";

var name = 'mdi';

var command = 'mdi_dialog';


function initCKEditor5(editor, holder) {
    registerInlineObject(editor, 'asMdi', 'span', 'as-ck-widget-mdi', {
        attributes: ['icon'],
        toModel: function (viewElement) {
            var classes = viewElement.getAttribute('class') || '';
            var icon = classes.split(/\s+/).filter(function (className) {
                return className.indexOf('mdi-') === 0;
            })[0] || '';
            return { icon: icon.replace(/^mdi-/, '') };
        },
        toView: function (attributes, writer, conversionName) {
            var iconClass = attributes.icon ? ' mdi mdi-' + attributes.icon : ' mdi';
            var viewAttributes = { class: 'as-ck-widget-mdi' + iconClass };
            if (conversionName === 'editingDowncast') viewAttributes.contenteditable = 'false';
            var viewElement = writer.createContainerElement('span', viewAttributes);
            writer.insert(writer.createPositionAt(viewElement, 0), writer.createText('\u00a0'));
            return viewElement;
        }
    });
    registerButton(editor, holder, command, 'Insert MDI icon', function () {
        var buttonView = holder._extensionButtons && holder._extensionButtons[command];
        var button = buttonView && buttonView.element ? $(buttonView.element) : holder;
        var picker = _({
            tag: MDIPicker,
            style: { zIndex: findMaxZIndex(button) + 2e3 },
            attr: { tabindex: 1 },
            on: {
                pick: function (event) {
                    picker.followTarget = null;
                    picker.selfRemove();
                    insertObject(editor, 'asMdi', { icon: event.icon });
                }
            }
        }).addTo(document.body);
        picker.followTarget = button;
        setTimeout(function () {
            picker.focus();
        }, 100);
        picker.on('blur', function () {
            setTimeout(function () {
                if (!document.activeElement || !AElement.prototype.isDescendantOf.call(document.activeElement, picker)) {
                    picker.followTarget = null;
                    picker.selfRemove();
                }
            }, 200);
        }, true);
    });
}


export default {
    name: name,
    command: command,
    initCKEditor5: initCKEditor5
}