import Snackbar from "../Snackbar";
import { copyHtmlAndText, findSelectedDomElement, registerButton } from "./CKEditor5Utils";

var name = 'copy_table';
var command = 'copy-table';

function initCKEditor5(editor, holder) {
    registerButton(editor, holder, command, 'Copy selected table', function () {
        var target = findSelectedDomElement(editor, 'table');
        if (!target) {
            Snackbar.show('Please place the cursor inside a table.', { type: 'warning' });
            return;
        }
        copyHtmlAndText(target.outerHTML || '', target.textContent || '', target)
            .then(function () {
                Snackbar.show('Table copied to clipboard.', { type: 'success' });
            })
            .catch(function () {
                Snackbar.show('Failed to copy table to clipboard. Please try again.', { type: 'error' });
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
