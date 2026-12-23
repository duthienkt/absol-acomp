import ckContentStyleText from './ckcontentstyle.css.tpl';
import { stringToBlob } from "absol/src/Converter/file";
import { _ } from "../../ACore";
import { arrayUnique } from "absol/src/DataStructure/Array";
import ExpressionExtension from "./ExpressionExtension";
import SimpleTextExtension from "./SimpleTextExtension";
import VariableExtension from "./VariableExtension";
import DynamicLinkExtension from "./DynamicLinkExtension";
import ImageFileExtension from "./ImageFileExtension";
import VideoExtension from "./VideoExtension";
import MDIExtension from "./MDIExtension";
import CopyCellContentExtension from "./CopyCellContentExtension";
import DynamicCSS from "absol/src/HTML5/DynamicCSS";
import CopyTablesExtension from "./CopyTablesExtension";
import CopyTableExtension from "./CopyTableExtension";
import CopyFullHtmlExtension from "./CopyFullHtmlExtension";
import { loadCKEditor5 } from "../utils";

var ckContentStyleUrl;
var ckPluginInitialized = false;

export var CKExtensions = [ExpressionExtension, SimpleTextExtension, VariableExtension, DynamicLinkExtension, ImageFileExtension, VideoExtension, MDIExtension, CopyCellContentExtension,CopyTableExtension, CopyTablesExtension, CopyFullHtmlExtension];

export var CKExtensionDict = CKExtensions.reduce(function (ac, cr) {
    ac[cr.name] = cr;
    return ac;
}, {});



export var CKStylesSetDefault = [
    {
        name: 'Notice',
        element: 'p',
        attributes: {
            class: 'as-ck-alert as-variant-notice'
        }
    },
    {
        name: 'Warning',
        element: 'p',
        attributes: {
            class: 'as-ck-alert as-variant-warning'
        }
    },
    {
        name: 'Tip',
        element: 'p',
        attributes: {
            class: 'as-ck-alert as-variant-info'
        }
    },
    {
        name: 'Success',
        element: 'p',
        attributes: {
            class: 'as-ck-alert as-variant-success'
        }
    }
];

function ckInitCKEditor4() {
    if (!window.CKEDITOR) return;
    if (ckPluginInitialized) return;

    var removedPlugins = (CKEDITOR.config.removePlugins || '').trim().split(/\s*,\s*/).filter(function (name) {
        return !!name;
    });
    if (removedPlugins.indexOf('magicline') < 0) {
        removedPlugins.push('magicline');
    }
    CKEDITOR.config.removePlugins = removedPlugins.join(',');

    var styleCode = ckContentStyleText
        .replace(/\$basePath/g, CKEDITOR.basePath)
        + '\n/*# sourceURL=ckeditor/ckcontentstyle.css */';

    ckContentStyleUrl = URL.createObjectURL(stringToBlob(styleCode, 'css'));
    ckPluginInitialized = true;
    document.head.appendChild(_('<link rel="stylesheet" href="' + ckContentStyleUrl + '">'));
    if (!CKEDITOR.stylesSet.get('as_styles_set_default')) {
        CKEDITOR.stylesSet.add('as_styles_set_default', CKStylesSetDefault);
    }
    CKExtensions.forEach(function (e) {
        if (e.plugin) {
            CKEDITOR.plugins.add(e.name, e.plugin);
        }
    });
}

function ckMakeDefaultConfigCKEditor4(config, extensions, holderElt) {
    ckInit();
    var userImageFileDialog = !!(window.contentModule && window.contentModule.chooseFile);

    /*
    * if (!this.attributes.directUpload && window.contentModule && window.contentModule.chooseFile) {
        window.contentModule.chooseFile({ type: "image_file" }).then(function (result) {
            if (result) {
                this.attributes.value = result;
            }
        }.bind(this));
    }
    * */
    config = config || {};
    //disable special chars encode
    config.entities = false;

    config.stylesSet = ['as_styles_set_default'].concat(arrayUnique((config.stylesSet || '').trim().split(/\s*,\s*/)))
        .filter(function (c) {
            return !!c;
        }).join(',');
    if (extensions) extensions.push('video');
    if (extensions) extensions.push('mdi');
    if (extensions) extensions.push(CopyCellContentExtension.name);
    if (extensions) extensions.push(CopyTableExtension.name);
    if (extensions) extensions.push(CopyTablesExtension.name);
    if (extensions) extensions.push(CopyFullHtmlExtension.name);

    if (extensions && extensions.indexOf(VariableExtension.name) >= 0) {
        config.title = false;
    }
    if (config.toolbar === 'SIMPLE') {
        config.toolbar = [
            {
                name: 'basicstyles',
                items: ['Bold', 'Italic', 'Underline', 'TextColor', 'BGColor', 'NumberedList', 'BulletedList',
                    'JustifyLeft', 'JustifyCenter', 'JustifyRight', 'JustifyBlock', 'RemoveFormat',
                    userImageFileDialog ? 'image_mgn_dialog' : 'Image']
            },
            // { name: 'styles', items: ['Styles', 'Format', 'Font', 'FontSize'] },
            {
                name: "extensions", items: extensions.map(function (eName) {
                    if (CKExtensionDict[eName] && CKExtensionDict[eName].command) {
                        return CKExtensionDict[eName].command;
                    }
                }).filter(function (u) {
                    return !!u;
                })
            },
            {
                name: 'tools', items: ['Maximize']
            }
        ];
    }
    else if (config.toolbar === 'BASIC') {
        config.toolbar = [
            {
                name: 'basicstyles',
                items: ['Bold', 'Italic', 'Underline', 'TextColor', 'BGColor', 'NumberedList', 'BulletedList',
                    'JustifyLeft', 'JustifyCenter', 'JustifyRight', 'JustifyBlock', 'RemoveFormat',
                    userImageFileDialog ? 'image_mgn_dialog' : 'Image']
            },
            { name: 'styles', items: ['Format', 'Font', 'FontSize'] },
            {
                name: "paragraph",
                items: ['Paragraph']
            },
            {
                name: "extensions", items: extensions.map(function (eName) {
                    if (CKExtensionDict[eName] && CKExtensionDict[eName].command) {
                        return CKExtensionDict[eName].command;
                    }
                }).filter(function (u) {
                    return !!u;
                })
            },
            {
                name: 'tools', items: ['Maximize']
            }
        ];
    }
    else if (!config.toolbar || config.toolbar === "ADVANCED") {
        config.toolbar = [
            { name: 'basicstyles', items: ['Bold', 'Italic', 'Underline', 'Strike', 'Subscript', 'Superscript'] },
            { name: 'colors', items: ['TextColor', 'BGColor'] },
            { name: "format", items: ['CopyFormatting', 'RemoveFormat'] },
            {
                name: 'paragraph',
                items: ['NumberedList', 'BulletedList', '-', 'Outdent', 'Indent', '-', 'Blockquote', 'CreateDiv', '-', 'JustifyLeft', 'JustifyCenter', 'JustifyRight', 'JustifyBlock']
            },
            { name: 'styles', items: ['Styles', 'Format', 'Font', 'FontSize'] },
            { name: 'links', items: ['Link', 'Unlink', 'Anchor'] },
            {
                name: 'insert',
                items: [userImageFileDialog ? 'image_mgn_dialog' : 'Image', 'Table', 'HorizontalRule', 'Smiley', 'SpecialChar', 'PageBreak', 'Iframe']
            },
            { name: 'tools', items: ['Maximize', 'ShowBlocks'] },
            { name: 'editing', items: ['Find', 'Replace'] },
            {
                name: "extensions", items: extensions.map(function (eName) {
                    if (CKExtensionDict[eName] && CKExtensionDict[eName].command) {
                        return CKExtensionDict[eName].command;
                    }
                }).filter(function (u) {
                    return !!u;
                })
            },
            { name: 'document', items: ['Source'] }
        ];
        console.log(config.toolbar)
    }

    config.toolbar = config.toolbar.filter(function (i) {
        return i.items && i.items.length > 0;
    });

    config.toolbar = [config.toolbar.reduce(function (ac, cr) {
        // if (ac.items.length > 0)
        //     ac.items.push('-');
        var items = cr.items.filter(function (it) {
            return it !== '-';
        });
        ac.items.push.apply(ac.items, items);
        return ac;
    }, { name: 'nogroup', items: [] })];
    if (!config.height) {
        config.height = '500px';
    }

    var contentsCss = [ckContentStyleUrl];
    if (typeof config.contentsCss === "string") {
        contentsCss.push(config.contentsCss);
    }
    else if (config.contentsCss instanceof Array) {
        contentsCss.push.apply(contentsCss, config.contentsCss);

    }

    var has = contentsCss.some(function (url) {
        return url.indexOf('materialdesignicons') >= 0;
    });
    if (!has) {
        contentsCss.push('https://absol.cf/vendor/materialdesignicons/materialdesignicons.css');
    }

    has = contentsCss.some(function (url) {
        return url.indexOf('family=Material+Icons') >= 0;
    });
    if (!has) {
        contentsCss.push('https://fonts.googleapis.com/icon?family=Material+Icons');
    }
    has = contentsCss.some(function (url) {
        return url.indexOf(CKEDITOR.basePath + 'contents.css') >= 0;
    });
    if (!has) {
        contentsCss.push(CKEDITOR.basePath + 'contents.css?time=' + Math.random());
    }

    config.contentsCss = contentsCss;

    var extraPlugins = ['image_mgn'];
    if (holderElt.stickyToolbar && !config.height) {
        extraPlugins.push('autogrow');
        config.autoGrow_minHeight = 400;
    }
    if (typeof config.extraPlugins === 'string') {
        extraPlugins.push.apply(extraPlugins, config.extraPlugins.trim().split(/\s*,\s*/));
    }
    else if (extraPlugins instanceof Array) {
        extraPlugins.push.apply(extraPlugins, config.extraPlugins)
    }

    extraPlugins = extraPlugins.filter(function (c) {
        return typeof c === 'string' && !!c;
    });
    CKExtensions.forEach(function (e) {
        if (extensions.indexOf(e.name) >= 0 && e.plugin) extraPlugins.push(e.name);
    });
    extraPlugins = arrayUnique(extraPlugins);
    config.extraPlugins = extraPlugins.join(',');
    config.allowedContent = true;//false: you must add button ui => bug

    Object.assign(config, {
        //style

        // htmlEncodeOutput: false,
        // entities: false,
        // basicEntities: false,
        // // config.cloudServices_uploadUrl: 'DDFFE2739B83A73DDF16AB641ECA2',
        // // config.cloudServices_tokenUrl: 'https://lab.daithangminh.vn/hr_system_settings/php/uploadMedia.php',
        // extraPlugins: 'LinkDB, Note',
        // filebrowserBrowseUrl: 'js/ckfinder/ckfinder.html',
        // filebrowserImageBrowseUrl: 'js/ckfinder/ckfinder.html?type=Images',
        // filebrowserFlashBrowseUrl: 'js/ckfinder/ckfinder.html?type=Flash',
        // filebrowserUploadUrl: 'js/ckfinder/core/connector/php/connector.php?command=QuickUpload&type=Files',
        // filebrowserImageUploadUrl: 'js/ckfinder/core/connector/php/connector.php?command=QuickUpload&type=Images',
        // filebrowserFlashUploadUrl: 'js/ckfinder/core/connector/php/connector.php?command=QuickUpload&type=Flash'
    });

    return config;
}

export function ckAddDefaultStyleSet(ckEditor) {

}

var ckEditor5Ready;
var CKEditor5ExtensionsPlugin;

function appendStylesheet(href) {
    var existing = Array.prototype.some.call(document.querySelectorAll('link[rel="stylesheet"]'), function (link) {
        return link.href === href;
    });
    if (!existing) {
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
    }
}

function makeCKEditor5ExtensionsPlugin(CKEDITOR5) {
    if (!CKEditor5ExtensionsPlugin) {
        CKEditor5ExtensionsPlugin = class extends CKEDITOR5.Plugin {
            init() {
                var editor = this.editor;
                var holder = editor.config.get('absolEditor');
                if (!holder) return;
                holder._extensions.forEach(function (name) {
                    var extension = CKExtensionDict[name];
                    if (extension && extension.initCKEditor5) {
                        extension.initCKEditor5(editor, holder);
                    }
                });
            }

            static get pluginName() {
                return 'AbsolACompCKEditor5Extensions';
            }
        };
    }
    return CKEditor5ExtensionsPlugin;
}

export function ckInit() {
    if (!ckEditor5Ready) {
        ckEditor5Ready = loadCKEditor5().then(function (CKEDITOR5) {
            if (!CKEDITOR5) return null;
            appendStylesheet('https://absoljs.dev/vendor/ckeditor5/ckeditor5.css');
            appendStylesheet('https://absoljs.dev/vendor/ckeditor5/ckeditor5-content.css');
            appendStylesheet('https://absol.cf/vendor/materialdesignicons/materialdesignicons.css');
            appendStylesheet('https://fonts.googleapis.com/icon?family=Material+Icons');
            if (!document.querySelector('style[data-as-ckeditor5-content]')) {
                var style = document.createElement('style');
                style.setAttribute('data-as-ckeditor5-content', '');
                style.textContent = ckContentStyleText.replace(/\.cke_contents_ltr/g, '.ck-content');
                document.head.appendChild(style);
            }
            makeCKEditor5ExtensionsPlugin(CKEDITOR5);
            return CKEDITOR5;
        }).catch(function () {
            ckEditor5Ready = null;
            return null;
        });
    }
    return ckEditor5Ready;
}

function getEnabledExtensions(extensions) {
    return arrayUnique((extensions || []).concat([
        'image_mgn', 'video', 'mdi', CopyCellContentExtension.name, CopyTableExtension.name,
        CopyTablesExtension.name, CopyFullHtmlExtension.name
    ])).filter(function (name) {
        return !!CKExtensionDict[name];
    });
}

function getExtensionCommands(extensions) {
    return extensions.map(function (name) {
        var extension = CKExtensionDict[name];
        return extension && extension.command;
    }).filter(Boolean);
}

function normalizeToolbarItem(item, commands, hasImageFileDialog) {
    var legacyNames = {
        Bold: 'bold', Italic: 'italic', NumberedList: 'numberedList', BulletedList: 'bulletedList',
        Outdent: 'outdent', Indent: 'indent', Link: 'link', Blockquote: 'blockQuote',
        Table: 'insertTable', Paragraph: 'heading', Format: 'heading'
    };
    if (item === 'Image') item = hasImageFileDialog ? 'image_mgn_dialog' : null;
    item = legacyNames[item] || item;
    var builtInItems = [
        'heading', 'bold', 'italic', 'link', 'bulletedList', 'numberedList', 'outdent', 'indent',
        'uploadImage', 'blockQuote', 'insertTable', 'mediaEmbed', 'undo', 'redo'
    ];
    return builtInItems.indexOf(item) >= 0 || commands.indexOf(item) >= 0 ? item : null;
}

function getToolbarConfig(toolbar, mode, commands, hasImageFileDialog) {
    if (toolbar === 'SIMPLE') {
        return { items: ['bold', 'italic', 'bulletedList', 'numberedList', 'link'].concat(commands) };
    }
    if (toolbar === 'BASIC') {
        return { items: ['heading', 'bold', 'italic', 'link', 'bulletedList', 'numberedList', 'insertTable'].concat(commands) };
    }
    if (!toolbar || toolbar === 'ADVANCED') {
        return {
            items: ['heading', 'bold', 'italic', 'link', 'bulletedList', 'numberedList', 'outdent', 'indent',
                'blockQuote', 'insertTable', 'mediaEmbed', 'undo', 'redo'].concat(
                hasImageFileDialog ? ['image_mgn_dialog'] : [], commands
            )
        };
    }

    var items;
    if (Array.isArray(toolbar)) {
        items = toolbar.reduce(function (result, group) {
            if (group && Array.isArray(group.items)) result.push.apply(result, group.items);
            else if (typeof group === 'string') result.push(group);
            return result;
        }, []);
    }
    else if (toolbar && Array.isArray(toolbar.items)) {
        items = toolbar.items.slice();
    }
    else {
        return toolbar;
    }
    items = items.map(function (item) {
        return item === '|' ? item : normalizeToolbarItem(item, commands, hasImageFileDialog);
    }).filter(function (item) {
        return item !== null;
    });
    return { items: items, shouldNotGroupWhenFull: true };
}

export function ckMakeDefaultConfig(config, extensions, holderElt) {
    config = Object.assign({}, config || {});
    extensions = getEnabledExtensions(extensions);
    holderElt._extensions = extensions;

    var hasImageFileDialog = !!(window.contentModule && window.contentModule.chooseFile);
    var commands = getExtensionCommands(extensions).filter(function (command) {
        return command !== 'image_mgn_dialog' || hasImageFileDialog;
    });
    var toolbar = getToolbarConfig(config.toolbar, holderElt.mode, commands, hasImageFileDialog);
    var userPlugins = Array.isArray(config.extraPlugins) ? config.extraPlugins.filter(function (plugin) {
        return typeof plugin === 'function';
    }) : [];

    config.extraPlugins = userPlugins.concat(makeCKEditor5ExtensionsPlugin(window.CKEDITOR5));
    config.toolbar = toolbar;
    config.image = Object.assign({ toolbar: ['imageTextAlternative'] }, config.image);
    config.heading = Object.assign({}, config.heading || {});
    config.heading.options = (config.heading.options || [
        { model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph' },
        { model: 'heading1', view: 'h1', title: 'Heading 1', class: 'ck-heading_heading1' },
        { model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2' },
        { model: 'heading3', view: 'h3', title: 'Heading 3', class: 'ck-heading_heading3' }
    ]).concat([
        { model: 'notice', view: { name: 'p', classes: ['as-ck-alert', 'as-variant-notice'] }, title: 'Notice', class: 'ck-heading_notice' },
        { model: 'warning', view: { name: 'p', classes: ['as-ck-alert', 'as-variant-warning'] }, title: 'Warning', class: 'ck-heading_warning' },
        { model: 'tip', view: { name: 'p', classes: ['as-ck-alert', 'as-variant-info'] }, title: 'Tip', class: 'ck-heading_tip' },
        { model: 'success', view: { name: 'p', classes: ['as-ck-alert', 'as-variant-success'] }, title: 'Success', class: 'ck-heading_success' }
    ]);

    if (config.contentsCss) {
        (Array.isArray(config.contentsCss) ? config.contentsCss : [config.contentsCss]).forEach(appendStylesheet);
    }
    delete config.contentsCss;
    delete config.stylesSet;
    delete config.entities;
    delete config.allowedContent;
    delete config.width;
    delete config.height;
    return config;
}