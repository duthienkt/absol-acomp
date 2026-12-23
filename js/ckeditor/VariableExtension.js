import { $$, _ } from "../../ACore";
import TemplateString from "absol/src/JSMaker/TemplateString";
import { emitCommand, escapeAttribute, getSelectedObject, insertObject, registerButton, registerInlineObject } from "./CKEditor5Utils";

var name = 'variable';
var command = 'insert_variable';

function initCKEditor5(editor, holder) {
    registerInlineObject(editor, 'asVariable', 'span', 'as-ck-widget-variable', {
        attributes: ['variable', 'title'],
        toModel: function (viewElement) {
            return {
                variable: viewElement.getAttribute('data-variable') ||
                    (viewElement.getChild(0) ? viewElement.getChild(0).data : ''),
                title: viewElement.getAttribute('title') || ''
            };
        },
        toView: function (attributes, writer, conversionName) {
            var viewAttributes = { class: 'as-ck-widget-variable' };
            if (attributes.title) viewAttributes.title = attributes.title;
            if (conversionName === 'editingDowncast') viewAttributes.contenteditable = 'false';
            var viewElement = writer.createContainerElement('span', viewAttributes);
            writer.insert(writer.createPositionAt(viewElement, 0), writer.createText(attributes.variable || ''));
            return viewElement;
        }
    });
    registerButton(editor, holder, command, 'Insert variable', function () {
        emitCommand(holder, editor, command);
    });
}

var parserDiv = _('div');

function explicit(data, placeHolderElt) {
    parserDiv.innerHTML = data;
    $$('.as-ck-widget-variable', parserDiv).forEach(function (elt) {
        var text = elt.textContent || '';
        elt.parentElement.replaceChild(_({ text: text }), elt);
    });
    return parserDiv.innerHTML;
}

var tokenRgx = /("([^\\"]|(\\.))*")|([a-zA-Z_$A-Z]([a-zA-Z_$A-Z0-9]*))/g;

function implicit(data, placeHolderElt) {
    data = (data || '') + '';
    data = data.replace(tokenRgx, function (full, isString, u1, u2, isIdent) {
        if (isIdent && placeHolderElt.variables && placeHolderElt.variables[isIdent]) {
            return placeHolderElt.makeVariableHtml(isIdent);
        }
        else return full;
    });
    return data;

}


export default {
    name: name,
    command: command,
    implicit: implicit,
    explicit: explicit,
    initCKEditor5: initCKEditor5,
    extendMethods: {
        makeVariableHtml: function (variable, text) {
            variable = (variable || '').trim();
            if (this.variables && this.variables[variable]) {
                text = this.variables[variable].text;
            }
            text = text || variable;
            return '<span class="as-ck-widget-variable" title="' + escapeAttribute(text) + '">' + escapeAttribute(variable) + '</span>';
        },
        /***
         * @this CKPlaceholder
         * @memberOf CKPlaceholder#
         * @param variable
         *
         */
        insertVariable: function (variable, text) {
            variable = (variable || '').trim();
            if (this.variables && this.variables[variable]) text = this.variables[variable].text;
            insertObject(this.editor, 'asVariable', { variable: variable, title: text || variable });
        },
        getSelectedVariable: function () {
            var element = getSelectedObject(this.editor, 'asVariable');
            return element ? element.getAttribute('variable') : null;
        }
    }
}

/***
 * @name variables
 * @type {{}}
 * @memberOf CKPlaceholder#
 */