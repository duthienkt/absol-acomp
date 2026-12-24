import Snackbar from "../Snackbar";
import { copyHtmlAndText, findSelectedDomElement, registerButton } from "./CKEditor5Utils";

var name = 'copy_cell_content';
var command = 'copy-cell-content';

function initCKEditor5(editor, holder) {
    registerButton(editor, holder, command, 'Copy cell content', function () {
        var target = findSelectedDomElement(editor, 'td, p, h1, h2, h3, h4');
        if (!target) return;
        copyHtmlAndText(target.innerHTML || '', target.textContent || '', target)
            .then(function () {
                Snackbar.show('Content copied to clipboard.', { type: 'success' });
            })
            .catch(function () {
                Snackbar.show('Failed to copy content to clipboard. Please try again.', { type: 'error' });
            });
    }, { affectsData: false });
}

export default {
	name: name,
	command: command,
    initCKEditor5: initCKEditor5
};

/***
 * @name variables
 * @type {{}}
 * @memberOf CKPlaceholder#
 */

