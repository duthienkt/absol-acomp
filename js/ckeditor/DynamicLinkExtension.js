import { $$, _ } from "../../ACore";
import { resolveDynamicLink } from "../utils";
import { emitCommand, getSelectedObject, insertObject, registerButton, registerInlineObject } from "./CKEditor5Utils";

var name = 'dynamic_link';
var command = 'insert_dynamic_link';

function initCKEditor5(editor, holder) {
    registerInlineObject(editor, 'asDynamicLink', 'a', 'as-ck-widget-dynamic-link', {
        attributes: ['linkId', 'fragment', 'href', 'text'],
        toModel: function (viewElement) {
            return {
                linkId: viewElement.getAttribute('data-link-id') || '',
                fragment: viewElement.getAttribute('data-fragment') || '',
                href: viewElement.getAttribute('href') || '',
                text: viewElement.getChild(0) ? viewElement.getChild(0).data : ''
            };
        },
        toView: function (attributes, writer, conversionName) {
            var viewAttributes = { class: 'as-ck-widget-dynamic-link' };
            if (attributes.linkId) viewAttributes['data-link-id'] = attributes.linkId;
            if (attributes.fragment) viewAttributes['data-fragment'] = attributes.fragment;
            if (attributes.href) viewAttributes.href = attributes.href;
            if (conversionName === 'editingDowncast') viewAttributes.contenteditable = 'false';
            var viewElement = writer.createContainerElement('a', viewAttributes);
            writer.insert(writer.createPositionAt(viewElement, 0), writer.createText(attributes.text || ''));
            return viewElement;
        }
    });
    registerButton(editor, holder, command, 'Insert dynamic link', function () {
        emitCommand(holder, editor, command);
    });
}

var parserDiv = _('div');

function explicit(data, placeHolderElt) {
    return data;
    // parserDiv.innerHTML = data;
    // $$('.as-ck-widget-dynamic-link', parserDiv).forEach(function (elt) {
    // });
    // return parserDiv.innerHTML;
}

function implicit(data, placeHolderElt) {
    parserDiv.innerHTML = data;
    $$('.as-ck-widget-dynamic-link', parserDiv).forEach(function (elt) {
        var anchorData = {};
        anchorData.id = elt.getAttribute('data-link-id');
        anchorData.fragment = elt.getAttribute('data-fragment');
        anchorData.href = elt.getAttribute('href');
        anchorData.text = elt.textContent;
        var resolved = resolveDynamicLink(placeHolderElt.dynamicLinks, anchorData);
        elt.attr(resolved.attr);
        elt.textContent = resolved.text;
        // //return
        // var id = elt.getAttribute('data-link-id');
        // var info = placeHolderElt.dynamicLinks && placeHolderElt.dynamicLinks[id];
        // if (info){
        //     elt.setAttribute('href', info.href);
        //     elt.innerHTML = info.text || info.href;
        // }
    });
    return parserDiv.innerHTML;
}


export default {
    name: name,
    command: command,
    implicit: implicit,
    explicit: explicit,
    initCKEditor5: initCKEditor5,
    extendMethods: {
        /***
         * @this CKPlaceholder
         * @memberOf CKPlaceholder#
         * @param {string} id
         * @param {string=} href
         * @param {string=} text
         *
         */
        insertDynamicLink: function (id, href, text) {
            var info = (this.dynamicLinks && this.dynamicLinks[id]) || { href: '.', text: location.href };
            if (!href) {
                href = info.href;
            }
            if (!text) {
                text = info.text;
            }
            insertObject(this.editor, 'asDynamicLink', {
                linkId: String(id),
                href: href,
                text: text || '',
                fragment: info.fragment || ''
            });
        },
        getSelectedDynamicLink: function () {
            var element = getSelectedObject(this.editor, 'asDynamicLink');
            return element ? element.getAttribute('linkId') : null;
        }
    }
}


export function getCKAnchorsInHTML(html) {
    var div = document.createElement('div');
    div.innerHTML = html;
    Array.prototype.forEach.call(div.querySelectorAll('img'), function (img) {//prevent loading images
        img.src = '';
        img.remove();
    });
    var anchors = div.getElementsByTagName('a');
    anchors = Array.from(anchors).map(function (e) {
        return {
            elt: e.parentElement,
            id: e.id,
            name: e.getAttribute('name'),
        };
    }).filter(function (e) {
        return e.id && e.name;
    }).map(function (e) {
        e.text = e.elt.textContent || e.name;
        return e;
    });
    return anchors;
}

/***
 * @name dynamicLinks
 * @type {{}}
 * @memberOf CKPlaceholder#
 */
