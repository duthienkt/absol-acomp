import Snackbar from "../Snackbar";
import { copyHtmlAndText, getEditableElement, registerButton } from "./CKEditor5Utils";

var name = 'copy_tables';
var command = 'copy-tables';

function initCKEditor5(editor, holder) {
    registerButton(editor, holder, command, 'Copy all tables', function () {
        var editable = getEditableElement(editor);
        var tables = editable ? Array.prototype.slice.call(editable.querySelectorAll('table')) : [];
        if (tables.length === 0) {
            Snackbar.show('No table found to copy.', { type: 'warning' });
            return;
        }
        var html = tables.map(function (table) { return table.outerHTML; }).join('\n');
        var text = tables.map(function (table) { return table.textContent || ''; }).join('\n\n');
        copyHtmlAndText(html, text)
            .then(function () {
                Snackbar.show('All tables copied to clipboard.', { type: 'success' });
            })
            .catch(function () {
                Snackbar.show('Failed to copy tables to clipboard. Please try again.', { type: 'error' });
            });
    }, { affectsData: false });
}

export default {
	name: name,
	command: command,
    initCKEditor5: initCKEditor5
};
