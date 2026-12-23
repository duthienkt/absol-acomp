import { $$, _ } from "../../ACore";
import TemplateString from "absol/src/JSMaker/TemplateString";
import { emitCommand, escapeAttribute, getSelectedObject, insertObject, registerButton, registerInlineObject } from "./CKEditor5Utils";

var name = 'expression';
var command = 'insert_expression';

function getViewText(node) {
    if (typeof node.data === 'string') return node.data;
    return node.getChildren ? Array.from(node.getChildren(), getViewText).join('') : '';
}

function initCKEditor5(editor, holder) {
    registerInlineObject(editor, 'asExpression', 'span', 'as-ck-widget-expression', {
        attributes: ['expression'],
        toModel: function (viewElement) {
            var value = getViewText(viewElement);
            value = value.replace(/^\{\{\s*/, '').replace(/\s*\}\}$/, '');
            return { expression: value.trim() };
        },
        toView: function (attributes, writer, conversionName) {
            var viewAttributes = {
                class: 'as-ck-widget-expression'
            };
            if (conversionName === 'editingDowncast') viewAttributes.contenteditable = 'false';
            var viewElement = writer.createContainerElement('span', viewAttributes);
            writer.insert(writer.createPositionAt(viewElement, 0), writer.createText('{{ ' + (attributes.expression || '') + ' }}'));
            return viewElement;
        },
        toEditingView: function (attributes, writer, viewElement) {
            writer.addClass('ck-widget', viewElement);
            writer.setCustomProperty('widget', true, viewElement);
            return viewElement;
        }
    });
    registerButton(editor, holder, command, 'Insert expression', function () {
        emitCommand(holder, editor, command);
    });
}

var parserDiv = _('div');

function explicit(data, placeHolderElt) {
    parserDiv.innerHTML = data;
    $$('.as-ck-widget-expression', parserDiv).forEach(function (elt) {
        var text = elt.textContent || '';
        text = text.replace(/^\{\{\s*/, '').replace(/\s*\}\}$/, '').trim();
        elt.parentElement.replaceChild(_({ text: text }), elt);
    });
    return parserDiv.innerHTML;
}

function implicit(data, placeHolderElt) {
    var template = TemplateString.parse(data);
    return template.parts.slice().map(function (part) {
        if (part.type === 1) {
            var expression = part.data.trim();
            return '<span class="as-ck-widget-expression">{{ ' + escapeAttribute(expression) + ' }}</span>';
        }
        else return part.data;
    }).join('');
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
         * @param expression
         *
         */
        insertExpression: function (expression) {
            insertObject(this.editor, 'asExpression', { expression: (expression || '').trim() });
        },
        getSelectedExpression: function () {
            var element = getSelectedObject(this.editor, 'asExpression');
            return element ? element.getAttribute('expression') : null;
        }
    }
}