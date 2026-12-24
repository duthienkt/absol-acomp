import { copyFullHTML } from "absol/src/HTML5/Clipboard";

import Snackbar from "../Snackbar";
import { registerButton } from "./CKEditor5Utils";

var name = 'copy_full_html';
var command = 'copy-full-html';


function initCKEditor5(editor, holder) {
    registerButton(editor, holder, command, 'Copy hypertext', function () {
        setTimeout(function () {
            copyFullHTML(editor.getData())
                .then(function () {
                    Snackbar.show('HyperText copied to clipboard.');
                })
                .catch(function () {
                    Snackbar.show('Failed to copy HyperText to clipboard. Please try again.');
                });
        }, 10);
    }, { affectsData: false });
}

export default {
    name: name,
    command: command,
    initCKEditor5: initCKEditor5
};

