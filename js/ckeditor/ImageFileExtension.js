import { escapeAttribute, insertHtml, registerButton } from "./CKEditor5Utils";

var name = 'image_mgn';
var command = 'image_mgn_dialog';

function initCKEditor5(editor, holder) {
    registerButton(editor, holder, command, 'Insert image', function () {
        if (!window.contentModule || !window.contentModule.chooseFile) return;
        window.contentModule.chooseFile({ type: 'image_file' }).then(function (result) {
            if (result instanceof Array) result = result[0];
            if (!result) return;
            var alt = result.title || result.name || '';
            insertHtml(editor, '<img alt="' + escapeAttribute(alt) + '" src="' + escapeAttribute(result.url) + '" style="max-width: 100%; border-width: 1px; border-style: solid;">');
        });
    });
}

function explicit(data, placeHolderElt) {
    return data;
}

var tokenRgx = /("([^\\"]|(\\.))*")|([a-zA-Z_$A-Z]([a-zA-Z_$A-Z0-9]*))/g;

function implicit(data, placeHolderElt) {
    return data;

}


export default {
    name: name,
    command: command,
    initCKEditor5: initCKEditor5
}

/***
 * @name variables
 * @type {{}}
 * @memberOf CKPlaceholder#
 */