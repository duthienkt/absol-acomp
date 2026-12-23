import { openVideUrlDialog } from "../videourldialog/VideoUrlDialog";
import { $, _ } from "../../ACore";
import { base64DecodeUnicode, base64EncodeUnicode } from "absol/src/Converter/base64";
import { getSelectedObject, insertObject, registerButton, registerInlineObject } from "./CKEditor5Utils";


var name = 'video';
var command = 'insert_video';

function getInfoFromCKImage(elt) {
    var initInfo = null;
    if (elt.getAttribute('data-node-type') === 'video') {
        initInfo = JSON.parse(base64DecodeUnicode(elt.getAttribute('data-info')));
        initInfo.embedUrl = elt.getAttribute('data-embed-url');
        initInfo.image = elt.getAttribute('src');
        initInfo.image = elt.getAttribute('src');
    }
    return initInfo;
}

function init(editor) {
    editor.ui.addButton(command, {
        label: 'Insert Video',
        command: command,
    });


    editor.on('doubleclick', (event) => {
        var info;
        if (event.data && event.data.element) {
            info = getInfoFromCKImage(event.data.element);
            if (info) {
                event.cancel();
                editor.execCommand(command);
            }
        }
    });


    editor.addCommand(command, {
        exec: function (editor) {
            var initInfo;
            var sel = editor.getSelection();
            var elt;
            if (sel) {
                elt = sel.getSelectedElement();
            }

            if (elt) {
                initInfo = getInfoFromCKImage(elt);
            }


            openVideUrlDialog(initInfo).then((result) => {
                var savedInfo = Object.assign({}, result);
                delete savedInfo.image;
                delete savedInfo.embedUrl;
                if (result) {
                    var html = `<img src="${result.image}" data-type="${result.type}" \
                        onload="window.ckeditorVideoInit && window.ckeditorVideoInit(this)"\
                         data-embed-url="${result.embedUrl}"\
                         width="${result.displayWidth}px"  height="${result.displayHeight}px"\
                          data-node-type="video" \
                          data-info="${base64EncodeUnicode(JSON.stringify(savedInfo))}"
                          
                         >`;
                    editor.insertHtml(html);

                }
            });
        }
    });
}

function getInfoFromModelElement(element) {
    if (!element) return null;
    var info = {};
    try {
        info = JSON.parse(base64DecodeUnicode(element.getAttribute('info') || ''));
    }
    catch (e) {
        info = {};
    }
    info.type = element.getAttribute('videoType') || info.type;
    info.embedUrl = element.getAttribute('embedUrl');
    info.image = element.getAttribute('image');
    info.displayWidth = parseFloat(element.getAttribute('displayWidth')) || info.displayWidth;
    info.displayHeight = parseFloat(element.getAttribute('displayHeight')) || info.displayHeight;
    return info;
}

function initCKEditor5(editor, holder) {
    registerInlineObject(editor, 'asVideo', 'img', null, {
        view: { name: 'img', attributes: { 'data-node-type': 'video' } },
        attributes: ['videoType', 'embedUrl', 'image', 'displayWidth', 'displayHeight', 'info'],
        toModel: function (viewElement) {
            var info = {};
            try {
                info = JSON.parse(base64DecodeUnicode(viewElement.getAttribute('data-info') || ''));
            }
            catch (e) {
                info = {};
            }
            return {
                videoType: viewElement.getAttribute('data-type') || info.type || '',
                embedUrl: viewElement.getAttribute('data-embed-url') || '',
                image: viewElement.getAttribute('src') || '',
                displayWidth: parseFloat(viewElement.getAttribute('width')) || info.displayWidth || '',
                displayHeight: parseFloat(viewElement.getAttribute('height')) || info.displayHeight || '',
                info: viewElement.getAttribute('data-info') || ''
            };
        },
        toView: function (attributes, writer, conversionName) {
            var viewAttributes = {
                src: attributes.image || '',
                'data-type': attributes.videoType || '',
                'data-embed-url': attributes.embedUrl || '',
                width: attributes.displayWidth ? attributes.displayWidth + 'px' : '',
                height: attributes.displayHeight ? attributes.displayHeight + 'px' : '',
                'data-node-type': 'video',
                'data-info': attributes.info || ''
            };
            if (conversionName === 'dataDowncast') {
                viewAttributes.onload = 'window.ckeditorVideoInit && window.ckeditorVideoInit(this)';
            }
            return writer.createEmptyElement('img', viewAttributes);
        }
    });
    function openDialog(video) {
        if (editor.isReadOnly) return;
        openVideUrlDialog(getInfoFromModelElement(video)).then(function (result) {
            if (!result || editor.isReadOnly || editor.state === 'destroyed') return;
            var savedInfo = Object.assign({}, result);
            delete savedInfo.image;
            delete savedInfo.embedUrl;
            var attributes = {
                videoType: result.type || '',
                embedUrl: result.embedUrl || '',
                image: result.image || '',
                displayWidth: result.displayWidth || '',
                displayHeight: result.displayHeight || '',
                info: base64EncodeUnicode(JSON.stringify(savedInfo))
            };
            if (!video) {
                insertObject(editor, 'asVideo', attributes);
            }
            else if (video.root.isAttached() && video.root.rootName !== '$graveyard') {
                editor.model.change(function (writer) {
                    var replacement = writer.createElement('asVideo', attributes);
                    writer.insert(replacement, video, 'before');
                    writer.remove(video);
                    writer.setSelection(replacement, 'on');
                });
            }
        });
    }

    registerButton(editor, holder, command, 'Insert video', function () {
        openDialog(getSelectedObject(editor, 'asVideo'));
    });

    editor.once('ready', function () {
        var editable = editor.ui.getEditableElement();
        function onDoubleClick(event) {
            if (editor.isReadOnly || !event.target.matches('img[data-node-type="video"]')) return;
            var viewElement = editor.editing.view.domConverter.mapDomToView(event.target);
            var video = viewElement && editor.editing.mapper.toModelElement(viewElement);
            if (!video || video.name !== 'asVideo') return;
            event.preventDefault();
            openDialog(video);
        }
        editable.addEventListener('dblclick', onDoubleClick);
        editor.once('destroy', function () {
            editable.removeEventListener('dblclick', onDoubleClick);
        });
    });
}

window.ckeditorVideoInit = function (elt) {
    $(elt);
    if (!elt.isDescendantOf(document.body)) return;
    var newElt;
    var type = elt.attr('data-type');
    if (type.startsWith('video/')) {
        newElt = _({
            tag: 'video',
            attr: {
                crossorigin: "anonymous",
                crossOrigin: "anonymous",
                preload: 'auto',
                src: elt.attr('data-embed-url'),
                width: elt.attr('width'),
                height: elt.attr('height'),
                controls: true
            },
        });
    }
    else {
        newElt = _({
            tag: 'iframe',
            attr: {
                src: elt.attr('data-embed-url'),
                width: elt.attr('width'),
                height: elt.attr('height'),
            }
        })
    }
    elt.selfReplace(newElt);
}


export default {
    name: name,
    command: command,
    initCKEditor5: initCKEditor5,
    extendMethods: {}
}

/***
 * @name variables
 * @type {{}}
 * @memberOf CKPlaceholder#
 */