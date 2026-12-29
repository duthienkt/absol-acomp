import '../../css/finder.css';
import '../../css/mobileapp.css';
import ACore, { _, $, $$ } from "../../ACore";
import ResizeSystem from "absol/src/HTML5/ResizeSystem";
import FlexiconButton from "../FlexiconButton";
import OOP, { drillProperty, mixClass } from "absol/src/HTML5/OOP";
import { ExpGroup, ExpTree } from "../ExpTree";
import MessageInput from "../messageinput/MessageInput";
import ExtIcons from "../../assets/exticons/catalog.json";
import ext2MineType from "absol/src/Converter/ext2MineType";
import {
    fileInfoOf,
    findMaxZIndex,
    openFileDialog,
    openYesNoQuestionDialog,
    vScrollIntoView
} from "../utils";
import TaskManager from "absol/src/AppPattern/TaskManager";
import Modal from "../Modal";
import MessageDialog from "../MessageDialog";
import Hanger from "../Hanger";
import Vec2 from "absol/src/Math/Vec2";
import Rectangle from "absol/src/Math/Rectangle";
import WindowBox from "../WindowBox";
import { saveAs } from "absol/src/Network/FileSaver";
import DropZone from "../DropZone";
import BrowserDetector from "absol/src/Detector/BrowserDetector";
import EventEmitter, { isMouseRight } from "absol/src/HTML5/EventEmitter";
import ContextCaptor from "../ContextMenu";
import TextArea2 from "../TextArea2";
import FileThumbnail from "./FileThumbnail";
import SearchTextInput, { SearchMenuInput } from "../Searcher";
import Context from "absol/src/AppPattern/Context";
import { nonAccentVietnamese } from "absol/src/String/stringFormat";
import { randomIdent } from "absol/src/String/stringGenerate";
import DomSignal from "absol/src/HTML5/DomSignal";
import RibbonButton from "../RibbonButton";
import { getScreenSize } from "absol/src/HTML5/Dom";
import { cropTextByUTF8BytesCount } from "absol/src/String/stringUtils";
import { copyText } from "absol/src/HTML5/Clipboard";
import Snackbar from "../Snackbar";
import PathMenu from "../PathMenu";
import RibbonSplitButton from "../RibbonSplitButton";
import IconButton from "../IconButton";
import LangSys from "absol/src/HTML5/LanguageSystem";
import "../MutiLanguageExt";
import TextMeasure from "../TextMeasure";
import { StatFieldDefinitions } from "./FinderAbstraction";
import AbsolFileSystem from "./AbsolFileSystem";
import { revokeResource } from "absol/src/DataStructure/Object";
import noop from "absol/src/Code/noop";
import { openUniversalFileViewerWindow } from "./UniversalFileViewer";
import { isRealNumber } from "absol/src/Converter/DataTypes";
import CheckboxInput from "../CheckBoxInput";


var isMobile = BrowserDetector.isMobile;

var EV_CONTENT_CHANGED = 'contentchanged';
var EV_LAYOUT_CHANGED = 'layoutchanged';
var EV_SIZE_CHANGED = 'sizechanged';


/**
 * Root path is empty string, root/html means /html
 */
/***
 * @extends AElement
 * @constructor
 */
function Finder() {
    if (isMobile) this.addClass('as-mobile');
    this.lcEmitter = new EventEmitter();
    this.lifeCycleCtrl = new LifeCycleController(this);
    this.commandCtrl = new CommandController(this);


    this.$attachhook = _('attachhook').addTo(this);
    this.$attachhook.requestUpdateSize = () => {
        this.lcEmitter.emit(EV_SIZE_CHANGED);

    };
    this.$attachhook.once('attached', () => {
        this.lifeCycleCtrl.onAttachView();
    });

    this.domSignal = new DomSignal(_('attachhook').addTo(this));
    this.$nomalActionCtn = $('.as-finder-normal-action-button-ctn', this);

    this.$navCtn = $('.as-finder-nav-ctn', this);
    this.$nav = $(ExpGroup.tag, this.$navCtn);
    this.$navHeaderRight = $('.as-finder-nav-header-right', this);

    this.$searchCtn = $('.as-finder-search-ctn', this);

    this.$detailsHeader = $('.as-finder-details-header', this);
    this.$checkAll = $(CheckboxInput.tag, this.$detailsHeader);

    this.$contentCtn = $('.as-finder-content-ctn', this);
    this.$content = $('.as-finder-content', this);
    this.$body = $('.as-finder-body', this);
    this.$actionBar = $('.as-finder-action-bar', this);
    this.$addressBar = $('.as-finder-address-bar', this);
    this.$commandButtonArray = [];
    this.$commandButtons = $$('.as-finder-nav-header button', this)//keep to adapt, before refactor code
        .concat($$(FlexiconButton.tag, this.$actionBar))
        .concat($$(RibbonSplitButton.tag, this.$actionBar))
        .concat($$(IconButton.tag, this.$actionBar))
        .concat($$(IconButton.tag, this.$addressBar).filter(button => button.hasAttribute('name')))
        .concat($$('.as-finder-search-footer button', this))
        .concat($$('.as-finder-search-header button', this))
        .reduce((ac, cr) => {
            this.$commandButtonArray.push(cr);
            var name = cr.attr('name');

            ac[name] = cr;
            return ac;
        }, Object.create(null));

    this.$searchText = $(SearchMenuInput.tag, this);

    this.$navResizer = $('.as-finder-nav-resizer', this);
    /**
     *
     * @type {PathMenu}
     */
    this.$pathMenu = $(PathMenu.tag, this);

    this.fileSystem = new AbsolFileSystem();
    this.layoutCtrl = new LayoutController(this);
    this.navCtrl = new NavigatorController(this);
    this.selectCtrl = isMobile ? new MobileSelectController(this) : new SelectController(this);
    this.uploadCtrl = new UploadController(this);
    this.folderDialog = new FolderDialog(this);
    this.searchCtrl = new SearchController(this);
    this.resizeCtrl = new ResizeController(this);
    this.contentCtrl = new ContentController(this);
    this.$commandButtonArray.forEach(btn => {
        this.commandCtrl.registerButton(btn.attr('name'), btn);
    });

    this.commandCtrl.setupView();
    this.commandCtrl.setupRegisteredCommandButtons();

    this.lcEmitter.on(EV_SIZE_CHANGED, () => {
        this.layoutCtrl.update();
        this.navCtrl.notifyVisibleContentItems();
    });

    this.lcEmitter.on(EV_LAYOUT_CHANGED, () => {
        this.layoutCtrl.updateDetailsHeader();
    });
    this.lcEmitter.on(EV_CONTENT_CHANGED, () => {
        this.navCtrl.notifyVisibleContentItems();
        this.layoutCtrl.updateDetailsHeader();
    });

    /***
     * @type {string}
     * @name displayPath
     * @memberOf Finder#
     */
    /***
     * @type {string}
     * @name path
     * @memberOf Finder#
     */
    /***
     * @type {string}
     * @name rootPath
     * @memberOf Finder#
     */

    /***
     * @type {string}
     * @name accept
     * @memberOf Finder#
     */

    /**
     * @type {"quick_menu"|"context_menu"|"both"}
     * @name menuMode
     * @memberOf Finder#
     */
}

Finder.tag = 'Finder'.toLowerCase();

Finder.render = function () {
    return _({
        class: 'as-finder',
        extendEvent: ['selectedchange', 'dblclickfile'],
        attr: {
            'data-menu-mode': Finder.defaultMenuMode
        },
        child: [
            {
                class: 'as-finder-layout',
                child: [
                    {
                        class: ['as-finder-nav-ctn'],
                        child: [
                            {
                                class: 'as-finder-nav-header',
                                child: [
                                    {
                                        tag: IconButton,
                                        style: {
                                            size: 'regular'
                                        },
                                        attr: {
                                            name: 'nav_close'
                                        },
                                        props: {
                                            icon: 'span.mdi.mdi-arrow-left'
                                        }
                                    },
                                    {
                                        tag: RibbonButton,
                                        props: {
                                            // text: LangSys.getText('txt_finder')
                                        }
                                    },
                                    {
                                        class: 'as-finder-nav-header-right',
                                        child: [
                                            {
                                                tag: 'button',
                                                class: 'as-transparent-button',
                                                attr: {
                                                    title: LangSys.getText('txt_expand_all'),
                                                    name: 'nav_expand_all'
                                                },

                                                child: 'span.mdi.mdi-unfold-more-horizontal',
                                            },
                                            {
                                                tag: 'button',
                                                class: 'as-transparent-button',
                                                attr: {
                                                    title: LangSys.getText('txt_collapse_all'),
                                                    name: 'nav_collapse_all'
                                                },
                                                child: 'span.mdi.mdi-unfold-less-horizontal'
                                            }
                                        ]
                                    }
                                ]
                            },
                            {
                                tag: ExpGroup.tag,
                                class: 'as-bscroller',
                                props: {
                                    isDirectory: true
                                }
                            }

                        ]
                    },
                    {
                        tag: DropZone.tag,
                        class: ['as-finder-body'],
                        child: [
                            {
                                class: 'as-finder-address-bar',
                                child: [
                                    {
                                        tag: IconButton,
                                        style: { size: 'regular', variant: 'neutral' },
                                        attr: {
                                            name: 'nav_toggle',
                                        },
                                        props: { icon: 'span.mdi.mdi-menu' }
                                    },
                                    {
                                        class: 'as-finder-history-ctn',
                                        child: [
                                            {
                                                tag: IconButton,
                                                style: { size: 'regular', variant: 'neutral' },
                                                attr: {
                                                    name: 'historyBack',
                                                    title: LangSys.getText('txt_back')
                                                },
                                                props: { icon: 'span.mdi.mdi-chevron-left' }
                                            },
                                            {
                                                tag: IconButton,
                                                style: { size: 'regular', variant: 'neutral' },
                                                attr: {
                                                    name: 'historyForward',
                                                    title: LangSys.getText('txt_forward')
                                                },
                                                props: { icon: 'span.mdi.mdi-chevron-right' }
                                            }
                                        ]
                                    },
                                    {
                                        tag: IconButton,
                                        style: { size: 'regular', variant: 'neutral' },
                                        attr: {
                                            name: 'reload',
                                            title: LangSys.getText('txt_reload')
                                        },
                                        props: { icon: 'span.mdi.mdi-reload' }
                                    },
                                    {
                                        class: 'as-finder-address-ctn',
                                        child: PathMenu
                                    },
                                    {
                                        tag: IconButton,
                                        class: 'as-finder-address-menu',
                                        style: { size: 'regular', variant: 'neutral' },
                                        attr: {
                                            'aria-label': ['txt_back', 'txt_forward', 'txt_reload'].map(key => LangSys.getText(key)).join(', '),
                                            'aria-haspopup': 'menu',
                                            name: 'address_menu'
                                        },
                                        props: { icon: 'span.mdi.mdi-dots-horizontal' }
                                    },
                                    {
                                        tag: SearchMenuInput,

                                    }
                                ]
                            },
                            {
                                class: 'as-finder-action-bar',
                                child: [
                                    {
                                        class: 'as-finder-normal-action-button-ctn',
                                    },
                                    {
                                        class: 'as-finder-action-right',
                                        child: [
                                            {
                                                tag: 'button',
                                                style: { display: 'none' }, // todo
                                                attr: {
                                                    title: LangSys.getText('txt_open_navigator'),
                                                    name: 'nav_toggle'
                                                },
                                                class: 'as-transparent-button',
                                                child: ['span.mdi.mdi-menu']
                                            },
                                            {
                                                tag: RibbonSplitButton,
                                                attr: {
                                                    title: LangSys.getText('txt_view_as'),
                                                    name: 'content_view_as'
                                                },
                                                style: { variant: 'light', size: 'regular' },
                                                props: {
                                                    // text: 'List',
                                                    icon: 'span.mdi.mdi-format-list-bulleted-square',
                                                    items: [
                                                        {
                                                            icon: 'span.mdi.mdi-format-list-bulleted-square',
                                                            text: LangSys.getText('txt_details'),
                                                            value: 'details',
                                                        },
                                                        {
                                                            icon: 'span.mdi.mdi-format-columns',
                                                            text: LangSys.getText('txt_list'),
                                                            value: 'list_item',

                                                        },
                                                        {
                                                            text: LangSys.getText('txt_medium_icons'),
                                                            icon: 'span.mdi.mdi-grid',
                                                            value: 'medium_icon'
                                                        },
                                                        {
                                                            text: LangSys.getText('txt_large_icons'),
                                                            icon: 'span.mdi.mdi-image-outline',
                                                            value: 'large_icon'
                                                        }
                                                    ]
                                                },
                                            },
                                            {
                                                tag: IconButton,
                                                attr: { title: LangSys.getText('txt_sort'), name: 'content_sort_by' },
                                                style: {
                                                    size: 'regular',
                                                    variant: 'light'
                                                },
                                                props: {
                                                    icon: 'span.mdi.mdi-sort',
                                                    menuAnchor: [2, 5, 3, 4]
                                                }
                                            }
                                        ]
                                    }

                                ]
                            },
                            {
                                class: 'as-finder-details-header',
                                child: [
                                    {
                                        tag: CheckboxInput,
                                        style: {
                                            size: 'regular'
                                        }
                                    }
                                ]
                            },
                            {
                                tag: Hanger.tag,
                                class: 'as-finder-content-ctn',
                                props: {
                                    hangOn: 5
                                },
                                child: {
                                    class: ['as-finder-content',]
                                }
                            },
                            {
                                class: 'as-finder-upload-overlay',
                                child: [
                                    {
                                        class: 'as-finder-upload-overlay-icon-ctn',
                                        child: 'span.mdi.mdi-cloud-upload-outline'
                                    },
                                    {
                                        child: { text: LangSys.getText('txt_drop_files_to_upload') }
                                    }
                                ]

                            },

                        ]

                    }

                ]
            },
            {
                tag: Hanger,
                class: 'as-finder-nav-resizer'
            }
        ]
    });
};

Finder.defaultMenuMode = location.href.indexOf('absoljs')>= 0? 'context_menu': 'quick_menu';


Finder.property = {};

Finder.property.menuMode = {
    set: function (mode) {
        if (['quick_menu', 'context_menu', 'both'].indexOf(mode) < 0) {
            mode = Finder.defaultMenuMode;
        }
        this.attr('data-menu-mode', mode);
        this.contentCtrl.updateQuickMenu();
    },
    get: function () {
        return this.attr('data-menu-mode');
    }
};

Finder.property.fileSystem = {
    set: function (fs) {
        this._fileSystem = fs;
        if (["PAUSE", "RUNNING"].indexOf(this.lifeCycleCtrl.state) >= 0) {
            setTimeout(() => {
                this.execCommand('reload');
            }, 10);
        }
    },
    get: function () {
        return this._fileSystem;
    }
};

Finder.property.path = {
    set: function (path) {
        this.navCtrl.path = path;
    },
    get: function () {
        return this.navCtrl.path;
    }
};

Finder.property.location = {
    set: function (path) {
        // this.navCtrl.location = path;
    },
    get: function () {
        return this.navCtrl.location;
    }
};


Finder.property.rootPath = {
    set: function (path) {
        this.navCtrl.rootPath = path;
    },
    get: function () {
        return this.navCtrl.rootPath;
    }
};


Finder.property.selectedFiles = {
    get: function () {
        return this.selectCtrl.$selectedItems.filter(elt => elt.stat && !elt.stat.isDirectory).map(elt => elt.stat);
    }
};

Finder.property.selectedStats = {
    get: function () {
        return this.selectCtrl.$selectedItems.map(elt => elt.stat).filter(x => !!x);
    }
};


Finder.property.selectedRaws = {
    get: function () {
        return this.selectedStats.map(stat => {
            if (!stat) return stat;
            if (stat.raw) {
                return Object.assign({}, stat, stat.raw || {});
            }
        });
    }
};

Finder.property.showNavMenu = {
    set: function (value) {
        this.navCtrl.showMenu = value;
    },
    get: function () {
        return this.navCtrl.showMenu;
    }
}

Finder.prototype.revokeResource = function () {
    this.$attachhook.offAll();
    this.lifeCycleCtrl.destroy();
    this.childNodes.forEach(child => revokeResource(child));
    this.clearChild();
    this.revokeResource = noop;
}

Finder.prototype.execCommand = function (name) {
    return this.commandCtrl.execCommand.apply(this.commandCtrl, arguments);
};

/**
 * Add a command or override only the supplied fields of an existing command.
 * @param {string} name
 * @param {FinderCommandDescriptor} descriptor
 */
Finder.prototype.addCommand = function (name, descriptor) {
    this.commandCtrl.addCommand(name, descriptor);
};

Finder.prototype.matchCommand = function (name) {
    return this.commandCtrl.matchCommand.apply(this.commandCtrl, arguments);
};

/**
 * Add commands by name, overriding only the supplied fields of existing commands.
 * @param {Object<string, FinderCommandDescriptor>} obj
 */
Finder.prototype.addCommands = function (obj) {
    this.commandCtrl.addCommands(obj);
};

Finder.prototype.addButton = function (name, bf) {
    this.commandCtrl.addButton(name, bf);
};


Finder.prototype.addNavButton = function (name, bf) {
    this.navCtrl.addButton(name, bf);
};

Finder.prototype.addNavNodeMenuCommand = function (name, bf) {
    this.navCtrl.addNodeMenuCommand(name, bf);
};


/****
 *
 * @param {string} name
 * @param {string=} bf
 */
Finder.prototype.addFolderMenuItem = function (name, bf) {
    this.commandCtrl.addFolderMenuItem(name, bf);
};


Finder.prototype.findZIndex = function () {
    var c = this;
    var res = 0;
    var zIndex;
    while (c) {
        zIndex = parseInt(getComputedStyle(c).getPropertyValue('z-index'));
        if (!isNaN(zIndex)) res = Math.max(zIndex, res);
        c = c.parentElement;
    }
    return res;
};

ACore.install(Finder);

export default Finder;

/**
 * - `actionBar` covers the action buttons and their compact Actions menu.
 * - `contextMenu` covers both right-click menus.
 * - `folderContextMenu` covers the folder tree's right-click menu.
 * - `contentContextMenu` covers the content pane's right-click menu.
 * @typedef {'actionBar'|'contextMenu'|'folderContextMenu'|'contentContextMenu'} FinderCommandPlacement
 */

/**
 * @typedef {Object} FinderCommandDescriptor
 * @property {string|function(): string} [text] Label or label provider.
 * @property {string} [icon] Icon selector.
 * @property {string} [variant] Button style variant.
 * @property {FinderCommandPlacement[]} [placements] Allowed display locations, e.g. ['actionBar', 'contentContextMenu'].
 *   Omit to allow all registered locations. An empty array hides the command everywhere.
 *   This setting does not restrict direct calls to execCommand. Placement filtering is pending.
 * @property {Function} [match] Returns a truthy value when the command applies to the current context.
 * @property {Function} [exec] Runs the command with the Finder instance as `this`.
 */

/** @type {Object<string, FinderCommandDescriptor>} */
export var FinderCommands = Object.create(null);
Finder.prototype.commands = FinderCommands;


FinderCommands.upload = {
    text: () => LangSys.getText('txt_upload'),
    icon: 'span.mdi.mdi-upload-outline',
    variant: 'primary',
    match: function (fileElt) {
        return !fileElt && this.searchCtrl.state !== 'RUNNING' && this.dirStat && (this.dirStat.writable || this.dirStat.canAddFile);
    },
    /***
     * @this Finder
     */
    exec: function () {
        openFileDialog({ multiple: true }).then(files => {
            if (files && files.length > 0) {
                this.uploadCtrl.upload(files);
            }
        })
    }
};

FinderCommands.upload_to_folder = {
    text: () => LangSys.getText('txt_upload'),
    icon: 'span.mdi.mdi-upload-outline',
    match: function (treElt) {
        return treElt && treElt.stat && treElt.stat.writable;
    },
    /***
     * @this Finder
     */
    exec: function () {
        //todo: selected folder
        openFileDialog({ multiple: true }).then(files => {
            if (files && files.length > 0) {
                this.uploadCtrl.upload(files);
            }
        })
    }
};

FinderCommands.delete = {
    icon: 'span.mdi.mdi-delete-outline',
    text: () => LangSys.getText('txt_delete'),
    variant: 'danger',
    /***
     * @this Finder
     */
    match: function (fileElt) {
        if (fileElt) {
            return this.selectCtrl.$selectedItems.length > 0 && this.selectCtrl.$selectedItems.every(elt => elt.stat && !elt.stat.isDirectory && elt.stat.writable);
        }
        else {
            return this.selectCtrl.$selectedItems.length > 0 && this.selectCtrl.$selectedItems.every(elt => elt.stat && !elt.stat.isDirectory && elt.stat.writable);

        }
    },
    /***
     * @this Finder
     */
    exec: function () {
        var paths = this.selectCtrl.$selectedItems.map(elt => elt.stat.path);
        var names = this.selectCtrl.$selectedItems.map(elt => elt.fileName);
        if (names.length === 0) return;
        var contentElt = _({
            style: { maxHeight: '50vh', overflow: 'auto' },
            child: {
                style: { display: 'table' },
                child: names.map(name => ({
                    style: { display: 'table-row' },
                    child: [
                        {
                            style: { display: 'table-cell', padding: '5px 20px 5px 10px' },
                            child: {
                                style: {
                                    'min-width': '30em',
                                },
                                child: { text: name }
                            }
                        },
                        {
                            style: { display: 'table-cell', padding: '5px 10px' },
                            child: {
                                class: 'as-finder-task-check',
                                style: {
                                    'min-width': '3em',
                                    textAlign: 'right',
                                },
                                child: 'span'
                            }
                        }
                    ]
                }))
            }
        });
        var modal = _({
            tag: Modal.tag,
            style: { zIndex: this.findZIndex() + 9000 },
            child: {
                tag: MessageDialog.tag,
                props: {
                    dialogTitle: LangSys.getText('txt_delete_files'),
                    dialogActions: [
                        { name: "ok", text: LangSys.getText('txt_ok') },
                        { name: 'cancel', text: LangSys.getText('txt_cancel') }
                    ]
                },
                child: [{
                    child: {
                        tag: 'span',
                        child: { text: LangSys.getText('txt_confirm_delete_files') }
                    }
                }, contentElt],
                on: {
                    action: (event, sender) => {
                        var promises;
                        var errors = [];
                        if (event.action.name === 'ok') {
                            sender.$actionBtns[0].disabled = true;
                            sender.$actionBtns[0].text = LangSys.getText('txt_deleting');
                            sender.$actionBtns[1].disabled = true;
                            promises = paths.map((path, i) => {
                                return this.fileSystem.unlink(path).then(() => {
                                    $('.as-finder-task-check', contentElt.firstChild.childNodes[i]).addChild(_('span.mdi.mdi-check'))
                                }).catch(err => {
                                    errors.push(err);
                                    $('.as-finder-task-check', contentElt.firstChild.childNodes[i])
                                        .addChild(_('span.mdi.mdi-alert-decagram-outline'))
                                        .addChild(_({
                                            tag: 'span',
                                            class: '.as-finder-task-error-message',
                                            child: { text: err.message }
                                        }))
                                });
                            });
                            Promise.all(promises).then(() => {
                                var commands = Object.create(null);
                                if (errors.length > 0) {
                                    errors.forEach(err => {
                                        if (err.command) {
                                            commands[err.command] = true;
                                        }
                                    });
                                    if (commands.reload) this.execCommand('reload');
                                    sender.$actionBtns[1].disabled = false;
                                    sender.$actionBtns[0].text = LangSys.getText('txt_completed');
                                }
                                else {
                                    this.navCtrl.reload(this.path, true).then(() => modal.remove());
                                }
                            });
                        }
                        else {
                            modal.remove();

                        }
                    }
                }
            }
        }).addTo(document.body);
    }
};


FinderCommands.view = {
    icon: 'span.mdi.mdi-eye-outline',
    text: () => LangSys.getText('txt_view'),
    match: function (fileElt) {
        var selected = this.selectCtrl.$selectedItems;
        if (selected.length !== 1) return false;
        if (arguments.length && fileElt !== selected[0]) return false;
        var stat = selected[0].stat;
        return !!stat && !stat.isDirectory;
    },
    /***
     * @this Finder
     */
    exec: function () {
        var elt = this.selectCtrl.$selectedItems[0];
        if (!elt) return;
        if (elt.stat.isDirectory) {
            this.navCtrl.viewDir(elt.stat.path);
            return;
        }
        openUniversalFileViewerWindow({
            stat: elt.stat,
            fileSystem: this.fileSystem,
            zIndex: findMaxZIndex(this) + 1e9
        });

    }
};


FinderCommands.download = {
    icon: 'span.mdi.mdi-download-outline',
    text: () => LangSys.getText('txt_download'),
    match: function (elt) {
        return elt && this.selectCtrl.$selectedItems.length > 0
            && this.selectCtrl.$selectedItems.every(elt => elt.stat && !elt.stat.isDirectory);
    },
    /***
     * @this Finder
     */
    exec: function () {
        var taskMng = new TaskManager({ limit: 4 });
        this.selectCtrl.$selectedItems.forEach(elt => {
            if (elt.isDirectory) return;
            var url = elt.stat.url;
            if (!url) return;
            taskMng.requestTask(function (onFinish, bundle) {
                saveAs(bundle.url, bundle.name)
                setTimeout(onFinish, 100);
            }, { url: url, name: elt.fileName });
        });
    }
};

FinderCommands.copy_url = {
    icon: 'span.mdi.mdi-link-variant',
    text: () => LangSys.getText('txt_copy_link'),
    match: function (elt) {
        return elt && this.selectCtrl.$selectedItems.length === 1
            && this.selectCtrl.$selectedItems.every(elt => elt.stat && !elt.stat.isDirectory);
    },
    /***
     * @this Finder
     */
    exec: function () {
        this.selectCtrl.$selectedItems.slice(0, 1).forEach(elt => {
            if (elt.isDirectory) return;
            var url = elt.stat.url;
            if (!url) return;
            copyText(url).then(() => {
                Snackbar.show(LangSys.getText('txt_link_copied_to_clipboard'));
            });
        });
    }
};


FinderCommands.rename = {
    icon: 'span.mdi.mdi-rename',
    text: () => LangSys.getText('txt_rename'),
    /***
     * @this Finder
     */
    match: function (elt) {
        return elt && this.selectCtrl.$selectedItems.length === 1 && elt.stat && !elt.stat.isDirectory && elt.stat.writable;//todo: rename folder
    },
    /***
     * @this Finder
     */
    exec: function () {
        var elt = this.selectCtrl.$selectedItems[0];
        if (!elt) return;
        var path = elt.stat.path;
        var value = elt.fileName;
        var input = _({
            tag: TextArea2.tag,
            style: {
                outline: 'none',
                position: 'absolute',
                zIndex: 100,
                left: 0,
                bottom: 0,
                width: '100%'
            },
            props: {
                value: elt.fileName
            },
            on: {
                blur: () => {
                    var newValue = input.value.replace(/<>:\\\/\|\?\*\^/g, '').trim();
                    input.remove();
                    if (!value) return;
                    if (value === newValue) return;
                    this.fileSystem.rename(path, newValue).then(newStat => {
                        elt.stat = newStat;
                        elt.value = newStat.url;
                        elt.fileName = newStat.displayName || newStat.name;
                    });
                }
            }
        });
        elt.addChild(input);
        input.on('keydown', function (event) {
            if (event.key.match(/<>:\\\/\|\?\*\^/)) {
                event.preventDefault();
                setTimeout(() => input.updateSize(), 30)
            }
            else if (event.key === 'Enter') {
                input.blur();
            }
            else if (event.key === 'Escape') {
                input.value = value;
                input.updateSize();
                input.blur();
            }
        }, true);
        input.updateSize();
        input.focus();
        var ext = value.match(/\.[a-zA-Z0-9]+$/);
        if (ext) {
            ext = ext[0].toLowerCase();
        }
        else {
            ext = '';
        }
        input.setSelectionRange(0, value.length - ext.length);

    }
};

FinderCommands.copy = {
    icon: 'span.mdi.mdi-content-copy',
    text: () => LangSys.getText('txt_copy'),
    exec: function () {

    }
};

FinderCommands.move = {
    text: () => LangSys.getText('txt_move'),
    icon: 'span.mdi.mdi-file-move-outline',
    match: function (fileElt) {
        if (arguments.length === 0 && this.selectCtrl.$selectedItems.length) {
            return this.selectCtrl.$selectedItems.every(elt => elt.stat.writable && !elt.stat.isVirtual);
        }

        return fileElt && fileElt.stat && fileElt.stat.writable && !fileElt.stat.isVirtual;
    },
    /***
     * @this Finder
     */
    exec: function () {
        var itemElements = this.selectCtrl.$selectedItems.slice();
        var paths = itemElements.map(elt => elt.stat.path);
        var names = itemElements.map(elt => elt.fileName);
        if (names.length === 0) return;
        var currentFolderPath = this.path;
        this.folderDialog.open(currentFolderPath, false, (newFolderPath, stat) => newFolderPath !== currentFolderPath && stat.writable, LangSys.getText('txt_move_files')).then(newFolderPath => {
            if (!newFolderPath) return;
            if (newFolderPath === currentFolderPath) return;
            var contentElt = _({
                style: { maxHeight: '50vh', overflow: 'auto' },
                child: {
                    style: { display: 'table' },
                    child: names.map(name => ({
                        style: { display: 'table-row' },
                        child: [
                            {
                                style: { display: 'table-cell', padding: '5px 20px 5px 10px' },
                                child: {
                                    style: {
                                        'min-width': '30em',
                                    },
                                    child: { text: name }
                                }
                            },
                            {
                                style: { display: 'table-cell', padding: '5px 10px' },
                                child: {
                                    class: 'as-finder-task-check',
                                    style: {
                                        'min-width': '3em',
                                        textAlign: 'right',
                                    },
                                    child: 'span'
                                }
                            }
                        ]
                    }))
                }
            });
            var modal = _({
                tag: Modal.tag,
                style: { zIndex: this.findZIndex() + 9000 },
                child: {
                    tag: MessageDialog.tag,
                    props: {
                        dialogTitle: LangSys.getText('txt_move_files'),
                        dialogActions: [{
                            name: 'close',
                            text: LangSys.getText('txt_close')
                        }]
                    },
                    child: [{
                        child: {
                            tag: 'span',
                            child: { text: LangSys.getText('txt_files_being_moved') }
                        }
                    }, contentElt],
                    on: {
                        action: (event, sender) => {
                            modal.remove();
                        }
                    }
                }
            }).addTo(document.body);
            var errors = [];
            var promises = paths.map((path, i) => {
                var newPath = newFolderPath + '/' + path.split('/').pop();
                return this.fileSystem.move(path, newPath).then(() => {
                    $('.as-finder-task-check', contentElt.firstChild.childNodes[i]).addChild(_('span.mdi.mdi-check'))
                }).catch(err => {
                    errors.push(err);
                    $('.as-finder-task-check', contentElt.firstChild.childNodes[i])
                        .addChild(_('span.mdi.mdi-alert-decagram-outline')).addChild(_({
                        tag: 'span',
                        class: '.as-finder-task-error-message',
                        child: { text: err.message }
                    }));
                });
            });
            Promise.all(promises).then(() => {
                var commands = Object.create(null);
                if (errors.length > 0) {
                    errors.forEach(err => {
                        if (err.command) {
                            commands[err.command] = true;
                        }
                    });
                    if (commands.reload) this.execCommand('reload');
                }
                else {
                    this.navCtrl.reload(this.path, true).then(() => modal.remove());
                }
            });

        });
    }
};


FinderCommands.move_dir = {
    text: () => LangSys.getText('txt_move'),
    icon: 'span.mdi.mdi-folder-arrow-right-outline',
    match: function (expElt) {
        return expElt && expElt.stat && expElt.stat.writable && !expElt.stat.isVirtual && !expElt.stat.isDirectory;
    },
    /***
     * @this Finder
     */
    exec: function (expElt) {
        var path = expElt.stat.path;
        var currentFolderPath = path.split('/');
        var name = currentFolderPath.pop();
        currentFolderPath = currentFolderPath.join('/');
        this.folderDialog.open(currentFolderPath, true, newPath => !newPath.startsWith(path), LangSys.getText('txt_move_folder')).then(newFolderPath => {
            if (!newFolderPath) return;
            return this.fileSystem.move(path, newFolderPath + '/' + name).then(() => {
                this.path = newFolderPath + '/' + name;
                this.navCtrl.reload(this.rootPath).then(() => {
                    this.navCtrl.viewDir(this.path)
                });
            });
        })
    }
};


FinderCommands.rmdir = {
    text: () => LangSys.getText('txt_delete'),
    icon: 'span.mdi.mdi-delete-outline',
    /***
     * @this Finder
     * @param elt
     */
    match: function (elt) {
        if (elt.stat && elt.stat.isVirtual) return false;
        if (elt) return elt.stat && elt.stat.writable;
        return false;
    },
    exec: function (elt) {

    }
};


FinderCommands.select_all = {
    text: () => LangSys.getText('txt_select_all'),
    icon: 'span.mdi.mdi-select-all',
    match: function (fileElt) {
        return !fileElt;
    },
    /***
     * @this Finder
     */
    exec: function () {
        this.selectCtrl.selectAll();
    }
};

FinderCommands.nav_expand_all = {
    /***
     * @this Finder
     */
    exec: function () {
        this.navCtrl.expandAll();
    }
};

FinderCommands.nav_collapse_all = {
    /***
     * @this Finder
     */
    exec: function () {
        this.navCtrl.collapseAll();
    }
};


FinderCommands.historyBack = {
    match: function () {
        return !this.$commandButtons['historyBack'].disabled;
    },
    exec: function () {
        return this.navCtrl.historyBack();
    }
};

FinderCommands.historyForward = {
    match: function () {
        return !this.$commandButtons['historyForward'].disabled;
    },
    exec: function () {
        return this.navCtrl.historyNext();
    }
};

FinderCommands.reload = {
    /***
     * @this Finder
     */
    exec: function () {
        this.fileSystem.clearCache();
        this.navCtrl.reload().then(() => {
            this.navCtrl.viewDir(this.path);
        });
    }
};


FinderCommands.address_menu = {
    exec: function (cmd) {
        this.execCommand(cmd);
    }
};

FinderCommands.content_view_as = {
    /***
     * @this Finder
     */
    exec: function (value, item) {
        this.navCtrl.itemViewAs = value;
    }
};

FinderCommands.content_sort_by = {
    /***
     * @this Finder
     */
    exec: function (value, item) {
        if (!item) return;
        var sortOrder = this.contentCtrl.sortOrder;
        sortOrder.field = item.field || sortOrder.field;
        sortOrder.direction = item.direction || sortOrder.direction;
        this.contentCtrl.sortOrder = sortOrder;
    }
}

FinderCommands.switch_to_search = {
    /***
     * @this Finder
     */
    exec: function () {
        this.searchCtrl.start();
    }
};

FinderCommands.cancel_search = {
    /***
     * @this Finder
     */
    exec: function () {
        this.searchCtrl.stop();
        this.navCtrl.viewDir(this.path);
    }
};


FinderCommands.start_search = {
    /***
     * @this Finder
     */
    exec: function () {
        this.searchCtrl.search();
    }
};

FinderCommands.nav_toggle = {
    icon: 'span.mdi.mdi-menu',
    exec: function () {
        if (this.hasClass('as-nav-open')) {
            this.removeClass('as-nav-open');
        }
        else {
            this.addClass('as-nav-open');
        }
    }
};

FinderCommands.nav_close = {
    icon: 'span.mdi.mdi-menu',
    exec: function () {
        if (this.hasClass('as-nav-open')) {
            this.removeClass('as-nav-open');
        }
    }
};

FinderCommands.actions = {
    icon: 'span.mdi.mdi-lightning-bolt-outline',
    match: function (fileElt) {
        if (arguments.length === 0) return this.selectCtrl.$selectedItems.length;
        return !!fileElt;
    },
    exec: function (cmd) {

    }
};

/**
 * @extends Context
 * @
 * @constructor
 */
function LifeCycleController(elt) {
    this.elt = elt;
    Context.call(this);
    this.ev_click = this.ev_click.bind(this);
    this.checkState = this.checkState.bind(this);
    this.$tabFrames = [];
}

mixClass(LifeCycleController, Context);


LifeCycleController.prototype.onAttachView = function () {
    var parent = this.elt.parentElement;
    while (parent) {
        if (parent.isSupportedEvent && parent.isSupportedEvent('active', 'inactive')) {
            this.$tabFrames.push(parent);
            parent.on('active', this.checkState);
            parent.on('inactive', this.checkState);
        }
        parent = parent.parentElement;
    }
    this.checkState();
};

LifeCycleController.prototype.checkState = function () {
    if (this.state === "STOP" || this.state === "DIE") return;
    var isActive = !this.$tabFrames.length || this.$tabFrames.every(t => {
        return t.isActive;
    });
    if (isActive) {
        this.start();
        return;
    }
    else if (this.state === "RUNNING") {
        this.pause();
        return;
    }

    var isAlive = document.body.contains(this.elt);
    if (!isAlive) {
        this.destroy();
    }
};


LifeCycleController.prototype.onStart = function () {
    ResizeSystem.add(this.elt.$attachhook);
    document.addEventListener('click', this.ev_click);
    this.elt.contentCtrl.onStart();
    this.elt.contentCtrl.updateDetailsHeader();
    this.elt.layoutCtrl.update();
    this.elt.navCtrl.onStart();
    this.elt.navCtrl.notifyVisibleContentItems();
    ContextCaptor.auto();
};

LifeCycleController.prototype.onPause = function () {
    // console.log("onPause", this.elt);
};

LifeCycleController.prototype.onResume = function () {
    // console.log("onResume", this.elt);
};

LifeCycleController.prototype.onStop = function () {
    document.removeEventListener('click', this.ev_click);
    this.$tabFrames.forEach(tabFrame => {
        tabFrame.off('active', this.checkState);
        tabFrame.off('inactive', this.checkState);
    });
};

LifeCycleController.prototype.onDestroy = function () {
    var elt = this.elt;//anti loop
    this.elt = null;
    if (!elt) return;
    elt.revokeResource();
    ResizeSystem.removeTrash();
};

LifeCycleController.prototype.ev_click = function () {
    setTimeout(() => {
        this.checkState();
    }, 100);
};

/**
 * @typedef {Object} ContentSortOrder
 * @property {string} field
 * @property {'asc'|'desc'} direction
 */

/**
 * @param {Finder} elt
 * @constructor
 */
function ContentController(elt) {
    this.elt = elt;
    this.$headerFields = [];
    elt.$commandButtons['content_sort_by'].items = this.getSortMenuItems.bind(this);

}

ContentController.prototype.onStart = function () {
    this.headerFields = this.elt.fileSystem.supportedStatFields.filter(field => StatFieldDefinitions[field].viewable);
    this.externalFields = this.headerFields.slice(1);
};

ContentController.prototype.updateSortIcon = function () {
    var sortOrder = this.sortOrder;
    if (!this.$sortIcon) {
        this.$sortIcon = _('span.mdi');
    }
    this.$sortIcon.addClass('mdi-chevron-' + (sortOrder.direction === 'asc' ? 'up' : 'down'))
        .removeClass('mdi-chevron-' + (sortOrder.direction === 'asc' ? 'down' : 'up'));
    var ctn = this.$headerFields.find(elt => elt.attr('name') === sortOrder.field);
    if (ctn) {
        ctn.addChild(this.$sortIcon);
    }
};

ContentController.prototype.updateDetailsHeader = function () {
    var fs = this.elt.fileSystem;
    var fields = this.headerFields;
    if (this.$headerFields) {
        this.$headerFields.forEach(elt => elt.remove());
    }
    this.$headerFields = fields.map(field => {
        return _({
            tag: 'div',
            attr: {
                name: field
            },
            child: [
                {
                    tag: 'span',
                    child: {
                        text: LangSys.getText(StatFieldDefinitions[field].label)
                    }
                }
            ],
            on: {
                click: () => {
                    var sortOder = this.sortOrder;
                    if (sortOder.field === field) {
                        sortOder.direction = sortOder.direction === 'asc' ? 'desc' : 'asc';
                    }
                    else {
                        sortOder.field = field;
                        sortOder.direction = 'asc';
                    }
                    this.sortOrder = sortOder;
                }
            }
        });
    });
    this.elt.$detailsHeader.addChild(this.$headerFields);
    this.updateSortIcon();
};

function isQuickMenuEnabled(mode) {
    return mode === 'quick_menu' || mode === 'both';
}

ContentController.prototype.updateQuickMenu = function () {
    var showQuickMenu = isQuickMenuEnabled(this.elt.menuMode);
    Array.prototype.forEach.call(this.elt.$content.children, item => {
        item.showQuickMenu = showQuickMenu;
    });
};

ContentController.prototype.clearItems = function () {
    var contentElt = this.elt.$content;
    var child;
    while (contentElt.firstChild) {
        child = contentElt.firstChild;
        if (child.offAll) child.offAll();
        child.remove();
    }
};

/**
 * @param {Object} stat
 */
ContentController.prototype.pushItem = function (stat) {
    var elt = _({
        tag: FileThumbnail.tag,
        extendEvent: ['visible'],
        attr: {
            title: stat.displayName || stat.name
        },
        props: {
            isDirectory: stat.isDirectory,
            value: stat.url,
            fileName: stat.displayName || stat.name,
            stat: stat,
            displayMode: this.elt.navCtrl.itemViewAs,
            showQuickMenu: isQuickMenuEnabled(this.elt.menuMode),
            quickMenuItems: () => this.elt.commandCtrl.getContentMenuItems(elt),
            externalFields: this.externalFields
        },
        on: {
            visible: () => {
                var mineType = ext2MineType[elt.fileType];
                if (mineType && mineType.startsWith('image/')) {
                    elt.thumbnail = stat.url;
                }
            },
            dblclick: (oe) => {
                if (oe.target.classList && oe.target.classList.contains('as-checkbox-input')) return;
                var prevented = false;
                var event;
                if (!stat.isDirectory) {
                    event = {
                        fileElt: elt,
                        stat: stat,
                        preventDefault: () => {
                            prevented = true;
                        }
                    };
                    this.elt.emit('dblclickfile', event);
                }
                if (!prevented)
                    this.elt.execCommand('view');

            },
            quickmenuselect: event => {
                this.elt.execCommand(event.item.cmd, elt);
            },
            fieldaction: event => {
                if (this.elt.matchCommand(event.command, elt)) this.elt.execCommand(event.command, elt);
            },
            checkedchange: this.elt.selectCtrl.ev_thumbnailCheckedChange
        }
    });
    this.elt.$content.addChild(elt);
};

ContentController.prototype.sort = function () {
    function toComparable(x) {
        if (x === null || x === undefined) return 0;
        if (!x) return 0;
        if (x === true) return 1;
        if (typeof x === 'string') return nonAccentVietnamese(x.toLowerCase());
        if (x.getTime) return x.getTime();
        return x;
    }

    function cmp(a, b) {
        if ((typeof a) !== (typeof b)) {
            a = a + '';
            b = b + '';
        }
        if (a < b) return -1;
        if (a > b) return 1;
        return 0;
    }


    function getValue(elt) {
        var info = Object.assign(Object.create(null), elt._valueInfo, elt.stat);
        var definition = StatFieldDefinitions[field];
        var value = info[field] || info[definition.fallbackField];
        if (definition.type === 'status_action' && value && typeof value === 'object') return value.status;
        return value;
    }

    var childNodes = Array.prototype.slice.call(this.elt.$content.childNodes);
    var field = this.sortOrder.field;
    var holders = childNodes.map(elt => {
        return {
            elt: elt,
            value: toComparable(getValue(elt))
        }
    });
    var sign = this.sortOrder.direction === 'asc' ? 1 : -1;
    holders.sort((a, b) => cmp(a.value, b.value) * sign);
    var orderChanged = false;
    for (var i = 0; i < holders.length - 1; i++) {
        if (childNodes[i] !== holders[i].elt) {
            orderChanged = true;
            break;
        }
    }

    if (orderChanged) {
        childNodes.forEach(elt => elt.remove());
        holders.forEach(holder => this.elt.$content.appendChild(holder.elt));
    }

};

ContentController.prototype.getSortMenuItems = function () {
    var sortOrder = this.sortOrder;
    var fields = this.elt.fileSystem.supportedStatFields.filter(field => StatFieldDefinitions[field].viewable);

    var items = fields.map(field => {
        return {
            text: LangSys.getText(StatFieldDefinitions[field].label),
            field: field,
            icon: sortOrder.field === field ? 'span.mdi.mdi-check' : ''
        };
    });
    items.push(
        '-------',
        {
            text: LangSys.getText('txt_ascending'),
            direction: 'asc',
            icon: sortOrder.direction === 'asc' ? 'span.mdi.mdi-check' : ''
        },
        {
            text: LangSys.getText('txt_descending'),
            direction: 'desc',
            icon: sortOrder.direction === 'desc' ? 'span.mdi.mdi-check' : ''
        }
    );

    return items;

};


/**
 * @member {ContentSortOrder|null} ContentController#sortOrder
 */
Object.defineProperty(ContentController.prototype, 'sortOrder', {
    set: function (value) {
        this._sortOrder = value;
        this.updateSortIcon();
        this.sort();
    },
    get: function () {
        return this._sortOrder || { field: 'displayName', direction: 'asc' };
    }
});


/***
 *
 * @param {Finder} elt
 * @constructor
 */
function LayoutController(elt) {
    /**
     *
     * @type {Finder}
     */
    this.elt = elt;
    this.elt.on('click', this.ev_click.bind(this))
}


LayoutController.prototype.compactBreakpoint = 800;

LayoutController.prototype.compactToNormalLayout = function () {
    // console.log('compactToNormalLayout');
    this.elt.removeClass('as-compact-mode');
};

LayoutController.prototype.normalToCompactLayout = function () {
    // console.log('normalToCompactLayout')
    this.elt.addClass('as-compact-mode');
};


LayoutController.prototype.checkMode = function () {
    this.bound = this.elt.getBoundingClientRect();
    //this.bound.width === this.compactBreakpoint : not change for anti-flicker
    if (this.elt.hasClass('as-compact-mode')) {
        if (this.bound.width > this.compactBreakpoint) {
            this.compactToNormalLayout();
        }
    }
    else {
        if (this.bound.width < this.compactBreakpoint) {
            this.normalToCompactLayout();
        }
    }
};


LayoutController.prototype.updateDetailsHeader = function () {
    var headerElt = this.elt.$detailsHeader;
    var contentElt = this.elt.$content;
    var contentBound = contentElt.getBoundingClientRect();
    headerElt.addStyle('width', contentBound.width + 'px');
    var widths = Array.prototype.map.call(headerElt.childNodes, nd => {
        return Math.ceil(TextMeasure.measureWidth(nd.innerText, TextMeasure.FONT_ROBOTO, 14) + 30);
    });
    widths.unshift(0);
    widths = Array.prototype.reduce.call(contentElt.childNodes, (ac, nd) => {
        var row = nd.getColumnWidths();
        for (var i = 0; i < ac.length; i++)
            ac[i] = Math.max(ac[i], row[i]);
        return ac;
    }, widths);


    var gt = widths.map(c => isRealNumber(c) ? c + 8 + 'px' : 'auto');
    gt[2] = '1fr';
    gt = gt.join(' ');
    this.elt.$body.addStyle('--details-template-columns', gt);
};


LayoutController.prototype.update = function () {
    this.checkMode();
    this.updateDetailsHeader();
};

LayoutController.prototype.ev_click = function (event) {
    if (event.target === this.elt) {
        this.elt.removeClass('as-nav-open');
    }
};

/***
 *
 * @param {Finder} elt
 * @constructor
 */

function CommandController(elt) {
    Object.keys(this.constructor.prototype).forEach(key => {
        if (key.startsWith('ev_')) {
            this[key] = this[key].bind(this);
        }
    });

    this.elt = elt;
    this.buttonsByCommand = Object.create(null);

    this.commands = Object.assign(Object.create(null), this.elt.commands);
    this.buttonNames = ['upload', 'actions', 'view', 'download', 'move', 'rename', 'delete'];
    this.actionButtonNames = ['view', 'download', 'move', 'rename', 'delete'];
    this.folderMenuItemNames = ['upload_to_folder', 'move_dir'];
    this.contentMenuItemNames = ['view', 'download', 'copy_url', 'upload', 'select_all', 'move', 'delete', 'rename'];

}

function getCommandText(desc) {
    return typeof desc.text === 'function' ? desc.text() : desc.text;
}

CommandController.prototype.setupView = function () {
    this.$normalActionCtn = this.elt.$nomalActionCtn;
    this.$navCtn = this.elt.$navCtn;
    this.$navCtn.defineEvent('contextmenu').on('contextmenu', this.ev_navContextMenu);
    this.$contentCtn = this.elt.$contentCtn;
    this.$contentCtn.defineEvent('contextmenu').on('contextmenu', this.ev_contentContextMenu);
    this.updateButtons();
    this.updateCommandStates();
    this.elt.on('selectedchange', this.updateCommandStates.bind(this));
}

CommandController.prototype.setupRegisteredCommandButtons = function () {
    Object.keys(this.buttonsByCommand).forEach(name => {
        this.buttonsByCommand[name].forEach(button => {
            if (button.isSupportedEvent('select') && (button.items || name === 'address_menu')) {
                button.on('select', (event) => {
                    this.execCommand(name, event.item.value, event.item);
                });
            }
            else {
                button.on('click', () => {
                    this.execCommand(name);
                });
            }
        });
    });
};

CommandController.prototype.registerButton = function (name, button) {
    var buttons = this.buttonsByCommand[name];
    if (!buttons) buttons = this.buttonsByCommand[name] = [];
    if (buttons.indexOf(button) < 0) buttons.push(button);
};

CommandController.prototype.unregisterButton = function (button) {
    Object.keys(this.buttonsByCommand).forEach(name => {
        var buttons = this.buttonsByCommand[name];
        var idx = buttons.indexOf(button);
        if (idx < 0) return;
        buttons.splice(idx, 1);
        if (!buttons.length) delete this.buttonsByCommand[name];
    });
};

CommandController.prototype.getRegisteredButton = function (name) {
    var buttons = this.buttonsByCommand[name];
    return buttons && buttons.length ? buttons[0] : null;
};

CommandController.prototype.getRegisteredButtons = function (name) {
    if (name !== undefined) {
        var buttons = this.buttonsByCommand[name];
        return buttons ? buttons.slice() : [];
    }
    var result = new Set();
    Object.values(this.buttonsByCommand).forEach(buttons => {
        buttons.forEach(button => result.add(button));
    });
    return Array.from(result);
};

CommandController.prototype.updateButtons = function () {
    this.$normalActionCtn.clearChild();
    var buttons = this.buttonNames.map(name => {
        if (name === 'actions') {
            return _({
                tag: RibbonButton,
                attr: { name: name },
                style: { variant: 'light', size: 'regular' },
                props: {
                    text: LangSys.getText('txt_actions'),
                    icon: FinderCommands.actions.icon,
                    items: () => {
                        return this.actionButtonNames.map(cmd => {//todo: calc actions
                            var matched = this.matchCommand(cmd);
                            return matched ? {
                                value: cmd,
                                text: getCommandText(FinderCommands[cmd]),
                                icon: FinderCommands[cmd].icon
                            } : null;
                        }).filter(x => !!x);
                    }
                },
                on: {
                    select: (evt) => {
                        this.execCommand(evt.item.value);
                    }
                }
            });
        }
        var desc = this.commands[name] || {};
        return _({
            tag: FlexiconButton.tag,
            attr: { name: name },
            class: this.actionButtonNames.includes(name) ? 'as-action-button' : [],
            style: {
                variant: desc.variant || 'light',
                size: 'regular'
            },
            props: {
                text: getCommandText(desc) || name,
                icon: desc.icon
            },
            on: {
                click: () => {
                    this.execCommand(name);
                }
            }
        });
    });
    this.$normalActionCtn.addChild(buttons);
};


CommandController.prototype.execCommand = function (name) {
    var args = Array.prototype.slice.call(arguments, 1);
    var desc = this.commands[name];
    if (desc && typeof desc.exec === 'function') {
        return desc.exec.apply(this.elt, args);
    }
    return null;
};

//check command is available or visible
CommandController.prototype.matchCommand = function (name) {
    var args = Array.prototype.slice.call(arguments, 1);
    var desc = this.commands[name];
    if (desc && (typeof desc.match === 'function')) {
        return desc.match.apply(this.elt, args) || false;
    }
    return true;
};

CommandController.prototype.addCommand = function (name, desc) {
    this.commands[name] = Object.assign({}, this.commands[name], desc);
};

CommandController.prototype.addCommands = function (obj) {
    Object.keys(obj).forEach(name => {
        this.addCommand(name, obj[name]);
    });
};

/****
 *
 * @param {string} name
 * @param {string=} bf
 */
CommandController.prototype.addButton = function (name, bf) {
    var idx = this.buttonNames.indexOf(name);
    if (idx >= 0) return;
    idx = this.buttonNames.indexOf(bf);

    if (idx >= 0) {
        this.buttonNames.splice(idx, 0, name);
    }
    else {
        this.buttonNames.push(name);
    }
    this.updateButtons();
    this.updateCommandStates();
};

/****
 *
 * @param {string} name
 * @param {string=} bf
 */
CommandController.prototype.addFolderMenuItem = function (name, bf) {
    idx = this.folderMenuItemNames.indexOf(name);
    if (idx >= 0) return;
    var idx = this.folderMenuItemNames.indexOf(bf);
    if (idx >= 0)
        this.folderMenuItemNames.splice(idx, 0, name);
    else this.folderMenuItemNames.push(name);
};

/****
 *
 * @param {string} name
 * @param {string=} bf
 */
CommandController.prototype.addContentMenuItem = function (name, bf) {
    idx = this.folderMenuItemNames.indexOf(name);
    if (idx >= 0) return;//todo
    var idx = this.folderMenuItemNames.indexOf(bf);
    if (idx >= 0)
        this.folderMenuItemNames.splice(idx, 0, name);
    else this.folderMenuItemNames.push(name);
};


CommandController.prototype.ev_navContextMenu = function (event) {
    var expTree;
    var c = event.target;
    while (c && !expTree) {
        if (c.stat) expTree = c;
        c = c.parentElement;
    }
    if (expTree) this.elt.navCtrl.viewDir(expTree.stat.path, [this.elt.rootPath].concat(expTree.getPath()).join('/'));
    var items = this.folderMenuItemNames.map(name => {
        var desc = this.commands[name];
        if (!desc) return null;
        if (typeof desc.match === "function") {
            if (!desc.match.call(this.elt, expTree)) return null;
        }
        return {
            text: getCommandText(desc),
            icon: desc.icon,
            cmd: name
        }
    }).filter(x => !!x);
    if (items.length > 0) {
        event.showContextMenu({ items: items }, (event) => {
            var cmd = event.menuItem.cmd;
            this.execCommand(cmd, expTree);
        });
    }
};


CommandController.prototype.getContentMenuItems = function (fileElt) {
    var selectCtrl = this.elt.selectCtrl;
    if (fileElt && !selectCtrl.$selectedItems.includes(fileElt)) {
        selectCtrl.select(fileElt);
    }

    return this.contentMenuItemNames.map(name => {
        var desc = this.commands[name];
        if (!desc || !this.matchCommand(name, fileElt)) return null;
        return {
            text: getCommandText(desc),
            icon: desc.icon,
            cmd: name
        };
    }).filter(Boolean);
};

CommandController.prototype.ev_contentContextMenu = function (event) {
    var fileElt;
    var c = event.target;
    while (c && !fileElt) {
        if (c.stat) fileElt = c;
        c = c.parentElement;
    }

    var items = this.getContentMenuItems(fileElt);
    if (items.length > 0) {
        event.showContextMenu({ items: items }, (event) => {
            var cmd = event.menuItem.cmd;
            this.execCommand(cmd, fileElt);
        });
    }
};

CommandController.prototype.updateCommandStates = function () {
    Array.prototype.forEach.call(this.$normalActionCtn.childNodes, button => {
        var desc;
        var commandName = button.getAttribute('name');
        desc = this.commands[commandName];
        if (!desc) return;
        if (typeof desc.match === "function") {
            if (desc.match.call(this.elt)) {
                button.removeStyle('display');
            }
            else {
                button.addStyle('display', 'none');

            }
        }
    });
};

function CommandContext(elt, opt) {
    this.opt = opt || {};
    this.elt = elt;
    this.type = opt.type || "action";
}

Object.defineProperty(CommandContext.prototype, 'selectedStats', {
    get: function () {

    }
})


/***
 * for desktop
 * @param {Finder} elt
 * @constructor
 */
function SelectController(elt) {
    this.elt = elt;
    this.$selectedItems = [];// first element is focus
    this.$content = this.elt.$content;
    this.$contentCtn = this.elt.$contentCtn;
    Object.keys(this.constructor.prototype).forEach(key => {
        if (key.startsWith('ev_')) {
            this[key] = this[key].bind(this);
        }
    });
    this._setupSelectTool();
    this.elt.$checkAll.on('change', this.ev_checkAllChange);

}

/***
 *
 * @protected
 */
SelectController.prototype._setupSelectTool = function () {
    this._draged = false;
    this._dragOffset = new Vec2(0, 0);
    this.$selectArea = _('.as-finder-select-area');
    this.$contentCtn.on('draginit', this.ev_dragInit)
        .on('dragdeinit', this.ev_dragDeinit)
        .on('dragstart', this.ev_dragStart)
        .on('drag', this.ev_drag)
        .on('dragend', this.ev_dragEnd);
};

SelectController.prototype.deselectAll = function () {
    while (this.$selectedItems.length > 0) {
        this.$selectedItems.pop().checked = false;
    }
    this._updateCount();
    this.elt.emit('selectedchange');
};

SelectController.prototype.select = function (elt) {//todo: more option
    this.deselectAll();
    this.$selectedItems.push(elt);
    elt.checked = true;
    this._updateCount();
    this.elt.emit('selectedchange');
};

SelectController.prototype.selectAll = function () {//todo: more option
    this.deselectAll();
    var fileElements = Array.prototype.slice.call(this.$content.childNodes);
    this.$selectedItems.push.apply(this.$selectedItems, fileElements);
    fileElements.forEach(elt => {
        elt.checked = true;
    });
    this._updateCount();
    this.elt.emit('selectedchange');
};

SelectController.prototype.isDraggableZone = function (target) {
    if (["INPUT", "TEXTAREA", "BUTTON"].indexOf(target.tagName) >= 0) return false;
    if (target.closest('.as-file-thumbnail-quick-menu')) return false;
    if (target.hasClass && target.hasClass('as-checkbox-input')) return false;

    return true;
};

SelectController.prototype.ev_dragInit = function (event) {
    if (!this.isDraggableZone(event.target)) {
        event.cancel();
        return;
    }
    // event.preventDefault();
    this._draged = false;
};


SelectController.prototype.ev_dragDeinit = function (event) {
    if (!this._draged) this.ev_click(event);
};

SelectController.prototype.ev_dragStart = function (event) {
    this._draged = true;
    this.elt.addClass('as-dragging');
    this.$selectArea.addStyle('z-index', this.elt.findZIndex() + 100 + '').addTo(document.body);
    var bound = Rectangle.fromClientRect(this.$content.getBoundingClientRect());
    this._dragOffset = event.currentPoint.sub(bound.A());
    var pos = bound.A().add(this._dragOffset);
    this.$selectArea.addStyle({
        left: pos.x + 'px',
        top: pos.y + 'px',
    });
};

SelectController.prototype.ev_drag = function (event) {
    this._draged = true;
    var bound = Rectangle.fromClientRect(this.$content.getBoundingClientRect());
    var A = bound.A().add(this._dragOffset);
    var C = event.currentPoint;
    var sRect = Rectangle.boundingPoints([A, C]);

    this.$selectArea.addStyle({
        left: sRect.x + 'px',
        top: sRect.y + 'px',
        width: sRect.width + 'px',
        height: sRect.height + 'px',
    });
};

SelectController.prototype.ev_dragEnd = function () {
    while (this.$selectedItems.length > 0) {
        this.$selectedItems.pop().checked = false;
    }
    var selectBound = Rectangle.fromClientRect(this.$selectArea.getBoundingClientRect());
    Array.prototype.forEach.call(this.$content.childNodes, elt => {
        var bound = Rectangle.fromClientRect(elt.getBoundingClientRect());
        if (selectBound.isCollapse(bound, 0)) {
            this.$selectedItems.push(elt);
            elt.checked = true;
        }
    });
    this._draged = true;
    this.$selectArea.remove();
    this.elt.removeClass('as-dragging');
    this._updateCount();
    this.elt.layoutCtrl.update();
    this.elt.emit('selectedchange');
};


SelectController.prototype._updateCount = function () {
    var isSelectAll = this.$selectedItems.length === this.$content.childNodes.length && this.$content.childNodes.length > 0;
    this.elt.$checkAll.checked = isSelectAll;
}

SelectController.prototype.ev_click = function (event) {
    event = event.originalEvent || event.originEvent || event;
    var c = event.target;
    var itemElt;
    while (c && !itemElt) {
        if (c.hasClass && c.hasClass('as-file-thumbnail')) {
            itemElt = c;
            break;
        }

        c = c.parentElement;
    }

    var focusIdx;
    var currentIdx;
    if (this.$selectedItems.length === 0 && itemElt) {
        this.$selectedItems.push(itemElt);
        itemElt.checked = true;
    }
    else if (isMouseRight(event)) {

    }
    else if (!event.ctrlKey && !event.shiftKey && !event.metaKey) {
        while (this.$selectedItems.length > 0) {
            this.$selectedItems.pop().checked = false;
        }
        if (itemElt) {
            this.$selectedItems.push(itemElt);
            itemElt.checked = true;
        }
    }
    else if (event.shiftKey) {
        if (itemElt) {
            focusIdx = Array.prototype.indexOf.call(this.$content.childNodes, this.$selectedItems[0]);
            currentIdx = Array.prototype.indexOf.call(this.$content.childNodes, itemElt);
            while (this.$selectedItems.length > 1) {
                this.$selectedItems.pop().checked = false;
            }
            while (currentIdx !== focusIdx) {
                itemElt = this.$content.childNodes[currentIdx];
                this.$selectedItems.push(itemElt);
                itemElt.checked = true;
                if (currentIdx < focusIdx) currentIdx++;
                else currentIdx--;
            }
        }
    }
    else if (event.ctrlKey || event.metaKey) {
        if (itemElt) {
            currentIdx = this.$selectedItems.indexOf(itemElt);
            if (currentIdx >= 0) {
                this.$selectedItems.splice(currentIdx, 1);
                itemElt.checked = false;
            }
            else {
                this.$selectedItems.unshift(itemElt);
                itemElt.checked = true;
            }
        }
    }

    this._updateCount();
    this.elt.layoutCtrl.update();
    this.elt.emit('selectedchange');
};

SelectController.prototype.ev_thumbnailCheckedChange = function (event) {
    this.$selectedItems.splice(0, this.$selectedItems.length);
    var fileElements = Array.prototype.filter.call(this.$content.childNodes, e => e.checked);
    this.$selectedItems.push.apply(this.$selectedItems, fileElements);
    this._updateCount();
    this.elt.emit('selectedchange');
};

SelectController.prototype.ev_checkAllChange = function (event) {
    if (this.elt.$checkAll.checked) {
        this.selectAll();
    }
    else {
        this.deselectAll();
    }
};

/***
 * @extends SelectController
 * @param elt
 * @constructor
 */
function MobileSelectController(elt) {
    SelectController.apply(this, arguments);
}


OOP.mixClass(MobileSelectController, SelectController);

MobileSelectController.prototype._setupSelectTool = function () {
    this.$content.on('click', this.ev_click);
};


/***
 *
 * @param {Finder} elt
 * @constructor
 */
function UploadController(elt) {
    /***
     *
     * @type {Finder}
     */
    this.elt = elt;
    this.$body = this.elt.$body;
    Object.keys(this.constructor.prototype).forEach(key => {
        if (key.startsWith('ev_')) {
            this[key] = this[key].bind(this);
        }
    });

    this.$body.on({
        fileenter: this.ev_fileEnter,
        filedrop: this.ev_fileDrop
    })
}

UploadController.prototype.upload = function (files) {
    var screenSize = getScreenSize();

    var contentElt = _({
        style: { maxHeight: '50vh', overflow: 'auto' },
        child: {
            style: { display: 'table' },
            child: files.map(file => ({
                style: { display: 'table-row' },
                child: [
                    {
                        style: { display: 'table-cell', padding: '5px 20px 5px 10px' },
                        child: {
                            style: {
                                'width': Math.min(screenSize.width - 180, 800) / 14 + 'em',
                                textOverflow: 'ellipsis',
                                overflow: 'hidden'

                            },
                            child: { text: file.name }
                        }
                    },
                    {
                        style: { display: 'table-cell', padding: '5px 10px' },
                        child: {
                            class: 'as-upload-percent',
                            style: {
                                'min-width': '3em',
                                textAlign: 'right',
                                color: 'rgb(30,237,219)'
                            },
                            child: { text: '' }
                        }
                    }
                ]
            }))
        }
    });
    var modal = _({
        tag: Modal.tag,
        style: { zIndex: this.elt.findZIndex() + 9000 },
        child: {
            tag: MessageDialog.tag,
            props: {
                dialogTitle: LangSys.getText('txt_upload'),
            },
            child: contentElt
        }
    }).addTo(document.body);

    //because file system in keeview not allow writing multiple file at the same time
    var syncs = files.reduce((sync, file, i) => {
        var percentText = $('.as-upload-percent', contentElt.firstChild.childNodes[i]);
        return sync.then(() => {
            var fileFullName = file.name || 'upload.bin';
            var parts = fileFullName.split('.');
            var ext;
            var fileName;
            if (location.href.indexOf('keeview') >= 0) {
                if (parts.length >= 2) {
                    ext = parts.pop();
                    fileName = parts.join('.');
                    fileName = cropTextByUTF8BytesCount(fileName, 100);
                    fileFullName = fileName + '.' + ext;
                }
                else {
                    fileName = parts.join('.');
                    fileName = cropTextByUTF8BytesCount(fileName, 100);
                    fileFullName = fileName
                }
            }
            return this.elt.fileSystem.writeFile(this.elt.path + '/' + fileFullName, file, done => {
                var textBound = percentText.getBoundingClientRect();
                var ctnBound = contentElt.getBoundingClientRect();
                if (textBound.bottom > ctnBound.bottom) {
                    contentElt.scrollTop += textBound.bottom - ctnBound.bottom;
                }
                percentText.firstChild.data = Math.round(done * 100) + '%';
            });
        });
    }, Promise.resolve());
    syncs.then(() => {
        this.elt.navCtrl.reload(this.elt.path, true).then(() => modal.remove());
    });
};


UploadController.prototype.ev_fileEnter = function (event) {
    var files = Array.prototype.slice.call(event.dataTransfer.files);
    if (files.length === 0) return;
};


UploadController.prototype.ev_fileDrop = function (event) {
    if (this.elt.searchCtrl.state === "RUNNING") return;
    var files = event.files;
    if (files.length > 0)
        this.upload(files);
};

/***
 * @extends EventEmitter
 * @param {Finder} elt
 * @constructor
 */
function FolderDialog(elt) {
    EventEmitter.call(this);
    this.elt = elt;
}

OOP.mixClass(FolderDialog, EventEmitter);

FolderDialog.prototype._init = function () {
    if (this.$modal) return;
    this.$modal = _({
        tag: 'modal',
        class: 'as-finder-folder-dialog-modal',
        child: {
            tag: MessageDialog.tag,
            props: {
                dialogTitle: LangSys.getText('txt_browse_folders'),
                dialogActions: [
                    { name: 'ok', text: LangSys.getText('txt_ok') },
                    { name: 'cancel', text: LangSys.getText('txt_cancel') }
                ]
            },
            child: [
                {
                    class: 'as-finder-folder-dialog-content',
                    child: [
                        {
                            class: 'as-finder-folder-dialog-selected-ctn',
                            child: [
                                { tag: 'span', child: { text: LangSys.getText('txt_selected_folder') } },
                                { tag: 'span', child: { text: ' ... ' } }
                            ]
                        },
                        {
                            class: 'as-finder-folder-dialog-tree-ctn',
                            child: [
                                {
                                    tag: ExpGroup.tag,
                                    attr: {
                                        'data-path': '',
                                        isDirectory: true
                                    }
                                },
                                {
                                    tag: ExpTree.tag,
                                    class: 'as-finder-folder-dialog-tree-root',
                                    props: {
                                        name: 'root',
                                        icon: 'span.mdi.mdi-harddisk'
                                    }
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    });
    this.$dialog = $(MessageDialog.tag, this.$modal);
    this.$treeCtn = $('.as-finder-folder-dialog-tree-ctn', this.$modal);
    this.$rootTree = $('.as-finder-folder-dialog-tree-root', this.$modal);
    this.$content = $('.as-finder-folder-dialog-content', this.$modal);
    this.$expGroup = $(ExpGroup.tag, this.$content);
    this.$selectedCtn = $('.as-finder-folder-dialog-selected-ctn', this.$content);
    this.$selectedPath = this.$selectedCtn.childNodes[1];
    this.$activeNode = null;
}

FolderDialog.prototype.open = function (initPath, showRoot, checkFunc, title) {
    var cPath = initPath;
    this._init();
    var fileSystem = this.elt.fileSystem;
    var zIndex = this.elt.findZIndex() + 9000;
    this.$modal.addStyle('z-index', zIndex + '');
    this.$modal.addTo(document.body);
    if (this.$activeNode) {
        this.$activeNode.active = false;
        this.$activeNode = null;
    }

    this.$dialog.$actionBtns[0].disabled = true;
    this.$dialog.dialogTitle = title || LangSys.getText('txt_browse');


    var makeTree = (path, ctnElt, level) => {
        level = level || 0;
        return fileSystem.readDir(path).then(dirs => Promise.all(dirs.map(dir => fileSystem.stat(path + '/' + dir))))
            .then(stats => stats.filter(stat => {
                return stat.isDirectory
            }))
            .then(stats => {
                var syncs = [];
                ctnElt.clearChild();
                var children = stats.map(stat => {
                    var nodePath = path + '/' + stat.name;
                    var node = _({
                        tag: ExpTree.tag,
                        props: {
                            stat: stat,
                            name: stat.displayName || stat.name,
                            icon: { tag: 'img', props: { src: MessageInput.iconAssetRoot + '/folder.svg' } },
                            path: nodePath
                        },
                        on: {
                            statuschage: () => {
                            },
                            press: () => {
                                if (this.$activeNode) this.$activeNode.active = false;
                                this.$activeNode = node;
                                this.$activeNode.active = true;
                                this.$selectedPath.firstChild.data = node.getPath().join('/');
                                cPath = nodePath;
                                if (checkFunc && !checkFunc(cPath, stat)) {
                                    this.$dialog.$actionBtns[0].disabled = true;
                                }
                                else {
                                    this.$dialog.$actionBtns[0].disabled = false;
                                }
                            }
                        }

                    });
                    if (nodePath === cPath) {
                        node.active = true;
                        this.$activeNode = node;
                    }
                    if (checkFunc && !checkFunc(nodePath, stat)) {
                        node.getNode().addStyle('opacity', 0.3 + '');
                    }
                    node.getNode().on({
                        dblclick: () => {
                            if (node.status === 'close') {
                                node.status = 'open';
                            }
                            else if (node.status === 'open') {
                                node.status = 'close';
                            }
                        }
                    });
                    if (stat.name !== 'node_modules')
                        syncs.push(makeTree(nodePath, node, level + 1));

                    return node;
                });
                children.forEach(c => {
                    ctnElt.addChild(c);
                });
                if (children.length) {
                    ctnElt.status = level > 1 ? 'close' : 'open';
                }
                else {
                    ctnElt.status = 'none';
                }
                return Promise.all(syncs);
            });
    }

    var onRootPress;

    if (showRoot) {
        this.$expGroup.addStyle('display', 'none');
        this.$rootTree.removeStyle('display');
        if (cPath === this.elt.rootPath) {
            this.$activeNode = this.$rootTree;
            this.$activeNode.active = true;
        }

        onRootPress = () => {
            var node = this.$rootTree;
            var nodePath = this.elt.rootPath;
            if (this.$activeNode) this.$activeNode.active = false;
            this.$activeNode = node;
            this.$activeNode.active = true;
            this.$selectedPath.firstChild.data = node.getPath().join('/');
            cPath = nodePath;
            if (cPath === initPath || (checkFunc && !checkFunc(cPath, { writable: true }))) {
                this.$dialog.$actionBtns[0].disabled = true;
            }
            else {
                this.$dialog.$actionBtns[0].disabled = false;
            }
        };
        this.$rootTree.on('press', onRootPress);
    }
    else {
        this.$expGroup.removeStyle('display');
        this.$rootTree.addStyle('display', 'none');
    }

    makeTree(this.elt.rootPath, showRoot ? this.$rootTree : this.$expGroup).then(() => {
        var p;
        if (this.$activeNode) {
            this.$selectedPath.firstChild.data = this.$activeNode.getPath().join('/');
            p = this.$activeNode.getParent();
            while (p) {
                if (p.status === 'close') {
                    p.status = 'open';
                }
                p = p.getParent && p.getParent();
            }
            setTimeout(() => {
                vScrollIntoView(this.$activeNode.firstChild);
            }, 10)
        }
    });


    return new Promise((resolve) => {
        var finish = (event) => {
            this.$dialog.off('action', finish);
            this.$modal.remove();
            if (event.action.name === 'cancel') resolve(null);
            else resolve(cPath);
            if (onRootPress) {
                this.$rootTree.off('press', onRootPress);
            }
        }

        this.$dialog.on('action', finish);
    });
};

var isMatchAccept = (accept, statInfo) => {
    if (accept && (typeof accept === "object") && accept.accept) accept = accept.accept;
    if (typeof accept !== "string") return true;
    if (!accept) return true;
    if (statInfo.isDirectory) return true;
    var fileInfo = fileInfoOf(statInfo);
    if (accept.startsWith('image')) {
        return fileInfo.mimeType && fileInfo.mimeType.startsWith('image');
    }
    return true;// not handle other case
}


function ResizeController(elt) {
    this.elt = elt;
    this.$navResizer = this.elt.$navResizer;
    for (var key in this) {
        if (key.startsWith('ev_')) {
            this[key] = this[key].bind(this);
        }
    }
    this.$navResizer.on({
        dragstart: this.ev_dragStart,
        drag: this.ev_drag,
    });
    this.minNavWidth = TextMeasure.measureWidth(LangSys.getText('txt_finder'), TextMeasure.FONT_ROBOTO, 14) + 100;
}


ResizeController.prototype.ev_dragStart = function () {
    var cpStyle = getComputedStyle(this.elt);
    var width0 = cpStyle.getPropertyValue('--finder-nav-width') || '0px';
    width0 = parseFloat(width0.replace(/[^0-9.]/g, ''));
    this.width0 = width0;
};


ResizeController.prototype.ev_drag = function (event) {
    var delta = event.currentPoint.x - event.startingPoint.x;
    this.elt.style.setProperty('--finder-nav-width', Math.max(this.minNavWidth, Math.round(this.width0 + delta)) + 'px');
    this.elt.lcEmitter.emit(EV_LAYOUT_CHANGED);
};


/***
 *
 * @param {Finder} elt
 * @constructor
 */
function NavigatorController(elt) {
    this.elt = elt;
    this.path = '';//only for view, not has setter or getter
    this.query = '';
    this.rootPath = '';
    this.showMenu = false;
    this.nodeMenuCommands = [];
    drillProperty(this, this.elt, 'fileSystem');

    this.savedState = {
        exp: Object.assign(Object.create(null), { '<ROOT>': 'open' })
    };
    this._notifiedVisibleIdx = 0;

    this.$navCtn = this.elt.$navCtn;
    this.$nav = this.elt.$nav;
    this.$contentCtn = this.elt.$contentCtn;
    this.$content = this.elt.$content;

    Object.keys(this.constructor.prototype).forEach(key => {
        if (key.startsWith('ev_')) {
            this[key] = this[key].bind(this);
        }
    });

    this.$contentCtn.on('scroll', this.ev_contentScroll);
    this.elt.$pathMenu.on('press', this.ev_pressPathMenu);
    this.elt.$pathMenu.on('change', this.ev_changePathMenu);
    this.history = [];
    this.historyIndex = -1;
    this.updateHistoryButtons();
    // this.itemViewAs = 'list_item';//
    this.itemViewAs = 'details';
    this.elt.$commandButtons['address_menu'].items = this.getAddressMenuItems.bind(this);

}

NavigatorController.prototype.addNodeMenuCommand = function (name, bf) {
    if (this.nodeMenuCommands.indexOf(name) >= 0) return;
    var idx = this.nodeMenuCommands.indexOf(bf);
    if (idx >= 0) this.nodeMenuCommands.splice(idx, 0, name);
    else this.nodeMenuCommands.push(name);
};

NavigatorController.prototype.getAddressMenuItems = function () {
    var items = [
        // {
        //     value: 'historyBack',
        //     text: LangSys.getText('txt_back'),
        //     icon: 'span.mdi.mdi-chevron-left'
        // },
        {
            value: 'historyForward',
            text: LangSys.getText('txt_forward'),
            icon: 'span.mdi.mdi-chevron-right'
        },
        {
            value: 'reload',
            text: LangSys.getText('txt_reload'),
            icon: 'span.mdi.mdi-reload'
        }
    ];

    items = items.filter(it => {
        var matched = true;
        if (FinderCommands[it.value] && FinderCommands[it.value].match) {
            matched = FinderCommands[it.value].match.call(this.elt);
        }

        return matched;
    });

    return items;
};

NavigatorController.prototype.updateHistoryButtons = function () {
    var buttons = this.elt.$commandButtons;
    if (buttons.historyBack) buttons.historyBack.disabled = this.historyIndex <= 0;
    if (buttons.historyForward) buttons.historyForward.disabled = this.historyIndex >= this.history.length - 1;
};

NavigatorController.prototype.historyBack = function () {
    if (this.historyIndex <= 0) return;
    this.historyIndex--;
    return this.viewDir(this.history[this.historyIndex]);
};

NavigatorController.prototype.historyNext = function () {
    if (this.historyIndex >= this.history.length - 1) return;
    this.historyIndex++;
    return this.viewDir(this.history[this.historyIndex]);
};

NavigatorController.prototype.onStart = function () {
    /**
     *
     * @type {AbsolFileSystem}
     */
    this.fileSystem = this.elt.fileSystem;

    this.$treeByPath = Object.create(null);
    this.setExpOfPath(null, this.$nav);
    this.$nav.attr('data-path', this.rootPath);
    this.$nav.path = this.rootPath;
    this.setExpOfPath(this.rootPath, this.$nav);
    this.$nav.status = 'open';
    this.reload(this.rootPath, true);

};

NavigatorController.prototype.loadNode = function (nodeCtnElt, depth) {
    depth = depth || 0;
    if (depth > 5) return;//prevent loop
    if (!nodeCtnElt) return;
    if (!nodeCtnElt.isDirectory) return;
    var loaded = nodeCtnElt.attr('data-child-loaded') || false;
    var isOpen = nodeCtnElt.status === 'open' || !nodeCtnElt.status;
    if (loaded && !isOpen) return;//not need to load
    var children = nodeCtnElt.getChildren().filter(child => child.isDirectory);
    var syncs;
    if (loaded) {
        syncs = children.map(child => this.loadNode(child, depth + 1));
        return Promise.all(syncs);
    }

    var path = nodeCtnElt.path || this.rootPath || '';
    var fileSystem = this.elt.fileSystem;
    return fileSystem.readDir(path).then(dirs => Promise.all(dirs.map(dir => fileSystem.stat(path + '/' + dir))), () => ([]))
        .then(stats => stats.filter(stat => stat.isDirectory))
        .then(stats => {
            nodeCtnElt.clearChild();
            var children = stats.map(stat => {
                var nodePath = path + '/' + stat.name;
                var nodeElt = _({
                    tag: ExpTree,
                    attr: {
                        'data-path': nodePath
                    },
                    props: {
                        isDirectory: stat.isDirectory,//always true
                        name: stat.displayName || stat.name,
                        icon: { tag: 'img', props: { src: MessageInput.iconAssetRoot + '/folder.svg' } },
                        path: nodePath,
                        stat: stat
                    },
                    on: {
                        statuschange: () => {
                            this.savedState.exp[nodePath] = nodeCtnElt.status;
                            if (nodeCtnElt.status === 'open') {
                                this.loadNode(nodeElt);
                            }
                        },
                        press: () => {
                            if (this.path !== nodePath) {
                                this.elt.searchCtrl.stopSearch();
                                this.viewDir(nodePath);
                            }
                        }
                    }
                });
                this.attachExpQuickMenu(nodeElt);
                this.setExpOfPath(nodePath, nodeElt);
                return nodeElt;
            });
            if (children.length === 0) {
                nodeCtnElt.status = 'none';
            }
            else {
                nodeCtnElt.status = this.savedState.exp[path || '<ROOT>'] === 'open' ? 'open' : 'close';
            }
            nodeCtnElt.attr('data-child-loaded', 'true');
            nodeCtnElt.addChild(children);

            if (nodeCtnElt.status === 'open' || nodeCtnElt === this.$nav) {
                syncs = children.map(c => this.loadNode(c));
                return Promise.all(syncs);
            }

        });
};

NavigatorController.prototype.attachExpQuickMenu = function (nodeElt) {
    if (!this.showMenu)
        return;
    var nodeBtn = nodeElt.getNode();
    nodeBtn.addClass('as-has-qm');

    var qmBtn = _({
        tag: IconButton,
        class: ['as-exp-quick-menu-btn', 'as-finder-quick-menu-btn'],
        props: {
            icon: 'span.mdi.mdi-dots-vertical',
            items: () => {
                return this.nodeMenuCommands.map(name => {
                    var handler = this.elt.commandCtrl.commands[name];
                    if (!handler)
                        return;
                    return {
                        name: name,
                        text: getCommandText(handler),
                        icon: handler.icon
                    };
                }).filter(Boolean);
            }
        },
        on: {
            select: (event) => {
                this.elt.execCommand(event.item.name, nodeElt);
            }
        }
    });
    nodeBtn.addChild(qmBtn);
};

NavigatorController.prototype.getExpOfPath = function (path) {
    return this.$treeByPath[path || "<ROOT>"] || null;
};

NavigatorController.prototype.setExpOfPath = function (path, exp) {
    this.$treeByPath[path || "<ROOT>"] = exp;
};


NavigatorController.prototype.getCommandButtons = function () {

};

NavigatorController.prototype.backupExpTreeState = function () {
    var expState = Object.create(null);
    var visit = nd => {
        if (nd === this.$nav) {
            expState[nd.path || '<ROOT>'] = nd.status || 'open';
        }
        else if (nd.__isExpTree__ && nd.path) {
            expState[nd.path] = nd.status;
        }

        var children = nd.getChildren ? nd.getChildren() : nd.children;
        if (children) Array.prototype.forEach.call(children, visit);
    };
    visit(this.$nav);
    this.savedState.exp = expState;
    return expState;
};

NavigatorController.prototype.restoreExpTreeState = function () {

};


NavigatorController.prototype.cleanExpTree = function () {
    var root = this.getExpOfPath();
    root.clearChild();
    root.attr('data-child-loaded', null);
};

NavigatorController.prototype.reload = function (fromPath, autoOpen) {
    this.backupExpTreeState();
    this.elt.$commandButtons['reload'].disabled = true;
    this.cleanExpTree();
    var res;
    var expElt = this.getExpOfPath(fromPath);
    if (expElt) {
        expElt.attr('data-child-loaded', null);
        res = this.loadNode(expElt);
    }
    res = Promise.resolve(res).then(() => {
        this.elt.$commandButtons['reload'].disabled = false;
    });
    if (autoOpen) {
        res = res.then(() => {//todo: load tree to current path
            this.fileSystem.exits(this.path).then((exits) => {
                if (exits) {
                    this.viewDir(this.path);
                }
                else {
                    this.path = this.elt.rootPath;
                    this.viewDir(this.elt.rootPath);
                }
            })
        });
    }
    return res;
};

NavigatorController.prototype.updatePathMenu = function () {
    var path = this.path || '';
    var rootPath = this.rootPath || '';
    var chain = path.slice(rootPath.length).split('/').reduce((ac, it, i) => {
        var sync;
        var icon;
        var name = it;
        if (i === 0) {
            name = '';
            icon = 'span.mdi.mdi-weather-cloudy';
        }
        else {
            icon = 'span.mdi.mdi-folder';
        }
        var nd = { name: name, icon: icon };
        ac.mPath.push(nd);
        ac.cPath += it;
        nd.path = ac.cPath;
        sync = this.fileSystem.stat(nd.path).then(stat => {
            if (stat) {
                nd.name = stat.displayName || stat.name;
            }
        });
        ac.syncs.push(sync);

        var cPath = ac.cPath;
        // console.log('read dir', cPath);
        sync = this.fileSystem.readDir(cPath).then(dirs => Promise.all(dirs.map(dir => this.fileSystem.stat(cPath + '/' + dir))))
            .then(stats => stats.filter(stat => {
                return stat.isDirectory
            })).then(stats => {
                nd.items = stats.map(stat => {
                    return {
                        name: stat.displayName || stat.name,
                        icon: 'span.mdi.mdi-folder',
                        path: cPath + '/' + stat.name
                    }
                });
            })

        ac.syncs.push(sync);

        ac.cPath += '/';
        return ac;//
    }, { cPath: this.rootPath || '', mPath: [], syncs: [] });

    Promise.all(chain.syncs).then(() => {
        this.elt.$pathMenu.path = chain.mPath;
    });

}

NavigatorController.prototype.viewDir = function (path) {
    //todo: view a dir not load in exptree
    this.elt.selectCtrl.deselectAll();
    var prevPath = this.path;
    this.path = path;
    if (this.history[this.historyIndex] !== path) {
        this.history.splice(this.historyIndex + 1);
        this.history.push(path);
        this.historyIndex = this.history.length - 1;
    }
    this.updateHistoryButtons();
    var prevExp = this.getExpOfPath(prevPath);
    if (prevExp) prevExp.active = false;

    //pull node

    var pathParts = path.split('/');
    pathParts.shift();
    var pulledPath = '';
    var pull = () => {
        if (!pathParts.length) {
            var exp = this.getExpOfPath(path);
            if (!exp) return;
            exp.active = true;
            var c = exp.getParent && exp.getParent();
            while (c) {
                if (c.status === 'close') {
                    c.status = 'open';
                    c.emit('statuschange');
                }
                c = c.getParent && c.getParent();
            }
            if (exp !== this.$nav && exp.firstChild)
                vScrollIntoView(exp.firstChild);

            return;
        }
        pulledPath += '/' + pathParts.shift();
        var sync = this.loadNode(this.getExpOfPath(pulledPath));
        Promise.resolve(sync).then(() => {
            pull();
        });
    }

    pull();


    this.updatePathMenu();

    this.fileSystem.stat(path).then(stat => {
        this.elt.dirStat = stat;
        if (this.path !== path) return;
        if (stat.writable) this.elt.addClass('as-writable-folder');
        else this.elt.removeClass('as-writable-folder');
        if (stat.isVirtual) {
            this.elt.addClass('as-virtual-folder');
        }
        else {
            this.elt.removeClass('as-virtual-folder');
        }
        this.elt.commandCtrl.updateCommandStates();
    })
    this.fileSystem.readDir(path).then(dirs => Promise.all(dirs.map(dir => this.fileSystem.stat(path + '/' + dir))))
        .then(stats => {
            if (this.path !== path || this.query) return;
            stats.sort((a, b) => {
                var aName, bName;
                if (a.isDirectory === b.isDirectory) {
                    aName = a.displayName || a.name;
                    bName = b.displayName || b.name;
                    if (aName < bName) return -1;
                    return 1;
                }
                else {
                    if (a.isDirectory) return -1;
                    return 1;
                }
            });
            stats = stats.filter(x => isMatchAccept(this.elt.accept, x));
            this.viewContent(stats);
            this.elt.commandCtrl.updateCommandStates();
        });
};

NavigatorController.prototype.viewContent = function (stats) {
    this.clearContent();
    stats.forEach(stat => {
        this.elt.contentCtrl.pushItem(stat);

    });
    this.elt.contentCtrl.sort();
    this.notifyVisibleContentItems();
    this.elt.lcEmitter.emit(EV_CONTENT_CHANGED);
};

NavigatorController.prototype.clearContent = function () {
    this._notifiedVisibleIdx = 0;
    this.elt.contentCtrl.clearItems();
};

/**
 * optimize load thumbnail
 */
NavigatorController.prototype.notifyVisibleContentItems = function () {
    var elt;
    var bound = this.$contentCtn.getBoundingClientRect();
    var eBound;
    while (this._notifiedVisibleIdx < this.$content.childNodes.length) {
        elt = this.$content.childNodes[this._notifiedVisibleIdx];
        eBound = elt.getBoundingClientRect();
        if (eBound.top < bound.bottom) {
            elt.emit('visible');
        }
        else {
            break;
        }
        this._notifiedVisibleIdx++;
    }
};

NavigatorController.prototype.expandAll = function () {
    var visit = nodeElt => {
        if (nodeElt.status === 'close') {
            nodeElt.status = 'open';
            this.savedState.exp[nodeElt.path] = 'open';
            nodeElt.emit('statuschange');
        }
        if (nodeElt.status === 'open') {
            nodeElt.getChildren().forEach(visit);
        }
    };

    Array.prototype.forEach.call(this.$nav.childNodes, visit);
};


NavigatorController.prototype.collapseAll = function () {
    var visit = nodeElt => {
        if (nodeElt.status === 'open') {
            nodeElt.status = 'close';
            this.savedState.exp[nodeElt.path] = 'close';
        }
        if (nodeElt.status === 'close') {
            nodeElt.getChildren().forEach(visit);
        }
    };

    Array.prototype.forEach.call(this.$nav.childNodes, visit);
};

NavigatorController.prototype.addButton = function (name, bf) {
    var commandHL = this.elt.commandCtrl.commands[name];
    if (!commandHL) return;

    var bfElt = bf && $('button[name="' + bf + '"]', this.elt.$navHeaderRight);
    var button = _({
        tag: 'button',
        class: 'as-transparent-button',
        child: commandHL.icon,
        on: {
            click: () => {
                this.elt.commandCtrl.execCommand(name);
            }
        }
    });

    this.elt.$navHeaderRight.addChildBefore(button, bfElt);
};

NavigatorController.prototype.ev_contentScroll = function (event) {
    this.notifyVisibleContentItems();
};

Object.defineProperty(NavigatorController.prototype, 'location', {
    get: function () {
        var isSearching = Boolean(this.query);
        var path = (isSearching ? this.rootPath : this.path).split('/').map(encodeURIComponent).join('/');
        if (!isSearching) return path;
        return path + '?' + new URLSearchParams({ query: this.query }).toString();
    }
});

Object.defineProperty(NavigatorController.prototype, 'itemViewAs', {
    get: function () {
        return this.elt.$body.attr('data-view-as') || 'list_item';
    },
    set: function (value) {
        var button = this.elt.$commandButtons['content_view_as'];
        var items = button.items;
        items.forEach(item => {
            if (item.value === value) {
                button.icon = item.icon;
            }
        });
        this.elt.$body.attr('data-view-as', value);

        Array.prototype.forEach.call(this.$content.childNodes, nd => {
            nd.displayMode = value;
        });
    }
});


var fileTextQuery2Regex = text => {
    var code = nonAccentVietnamese(text.toLowerCase())
        .replace(/[.,+^$()\[\]{}|\\]/g, x => '\\' + x)
        .replace(/\*+/g, '(.*)')
        .replace(/\?/g, '.');

    return new RegExp(code, 'i');
};

NavigatorController.prototype.ev_pressPathMenu = function (event) {
    // if (!event.index) return;
    var pathItem = event.pathItem;
    this.elt.searchCtrl.stopSearch();
    this.viewDir(pathItem.path);
};


NavigatorController.prototype.ev_changePathMenu = function (event) {
    var item = event.item;
    this.elt.searchCtrl.stopSearch();
    this.viewDir(item.path);
};

/***
 * @extends Context
 * @param {Finder} elt
 * @constructor
 */
function SearchController(elt) {
    Context.apply(this);
    this.elt = elt;
    // this.createView();//todo: search by type
    this.session = null;//null mean not in searching
    this.$searchText = this.elt.$searchText.on('keydown', event => {
        var value;
        if (event.key === 'Enter') {
            value = this.$searchText.value.trim();
            if (value) {
                this.search();
            }
            else {
                this.stopSearch();
            }

            this.$searchText.blur();
        }
    });

    this.$searchText.on('change', () => {
        var text = this.$searchText.value.trim();
        if (this.elt.navCtrl.query === text) return;
        if (text) {
            this.search();
        }
        else {
            this.stopSearch();
        }
    });

    this.$searchText.on('pressclear', event => {
        this.stopSearch();
    });
}


OOP.mixClass(SearchController, Context);


SearchController.prototype.createView = function () {
    this.$view = _({
        class: 'as-finder-search-ctn',
        child: [
            {
                class: 'as-finder-search-header',
                child: [{
                    tag: 'button',
                    class: 'as-transparent-button',
                    attr: { title: LangSys.getText('txt_close_navigator'), name: 'nav_toggle' },
                    child: 'span.mdi.mdi-menu-open'
                }]
            },
            {
                class: 'as-finder-search-body',
                child: [
                    {
                        tag: SearchTextInput.tag,
                        class: 'as-finder-search-text',
                    },
                    {
                        class: 'as-finder-search-field',
                        child: [
                            { child: { text: LangSys.getText('txt_type') } },
                            {
                                child: {
                                    tag: 'selectmenu',
                                    class: 'as-finder-search-type-select',
                                    props: {
                                        items: [
                                            {
                                                text: LangSys.getText('txt_all'),
                                                value: 'all',
                                                icon: 'span.mdi.mdi-asterisk'
                                            },
                                            {
                                                text: LangSys.getText('txt_images'),
                                                value: 'image',
                                                icon: 'span.mdi.mdi-image-outline'
                                            },
                                            {
                                                text: LangSys.getText('txt_documents'),
                                                value: 'document',
                                                icon: 'span.mdi.mdi-file-document'
                                            }
                                        ]
                                    }
                                }
                            }
                        ]
                    },
                    {
                        class: 'as-finder-search-footer',
                        child: [
                            {
                                tag: FlexiconButton.tag,
                                attr: { name: 'start_search' },
                                props: {
                                    text: LangSys.getText('txt_ok')
                                }
                            },
                            {
                                tag: FlexiconButton.tag,
                                attr: { name: 'cancel_search' },
                                props: {
                                    text: LangSys.getText('txt_cancel')
                                }
                            }
                        ]
                    }
                ]
            }
        ]
    });

    this.$searchTypeSelect = $('.as-finder-search-type-select', this.$view);


};

SearchController.prototype.onStart = function () {
    this.elt.addClass('as-searching');
    this.$searchText.value = '';
    this.$searchText.focus();
};


SearchController.prototype.onStop = function () {
    this.elt.removeClass('as-searching');
    this.elt.navCtrl.query = '';
    this.session = randomIdent(10);
    this.$searchText.waiting = false;

};

SearchController.prototype.stopSearch = function () {
    if (!this.session) return;
    this.session = null;
    this.elt.navCtrl.query = '';
    this.$searchText.value = '';
    this.$searchText.waiting = false;
    this.elt.navCtrl.viewDir(this.elt.navCtrl.path);

}

SearchController.prototype.search = function () {
    var session = randomIdent(10);
    this.session = session;
    this.elt.navCtrl.clearContent();
    this.$searchText.waiting = true;
    var fileSystem = this.elt.fileSystem;
    var rootPath = this.elt.path;//find in current folder
    var result = [];
    var type = 'all';// this.$searchTypeSelect.value;
    var text = this.$searchText.value.trim();
    this.elt.navCtrl.query = text;

    var regex = fileTextQuery2Regex(text);


    var isMatched = stat => {
        var fileInfo = fileInfoOf(stat.displayName || stat.name);
        var mineType = fileInfo.mimeType || '';
        var fileType = fileInfo.type || '';
        fileType = fileType.toLowerCase();

        if (mineType && type !== 'all') {
            if (type === 'image' && !mineType.startsWith('image') && type !== 'svg') {
                return false;
            }
            else if (type === 'document' && ['doc', 'docx', 'pdf', 'xlsx'].indexOf(fileType) < 0 && !mineType.startsWith('text')) {
                return false;
            }
        }
        if (text.length === 0) return true;
        if (stat.displayName && stat.displayName.match(regex)) return true;
        if (stat.name && nonAccentVietnamese(stat.name.toLowerCase()).match(regex)) return true;

        return false;
    }


    var handleStat = stat => {
        if (session !== this.session) return;
        if (stat.isDirectory) return new Promise(rs => {
            setTimeout(() => {
                rs(visitDir(stat.path));
            }, 5);
        });
        if (isMatched(stat)) {
            this.elt.contentCtrl.pushItem(stat);
            this.elt.navCtrl.notifyVisibleContentItems();
        }
    };

    var handleDirResult = (dir, names) => {
        var syncs = names.map(name => {
            return fileSystem.stat(dir + '/' + name).then(stat => {
                if (session !== this.session) return;
                if (stat)
                    return handleStat(stat);
            });
        });
        return Promise.all(syncs);
    }

    var visitDir = path => {
        return fileSystem.readDir(path).then((names => handleDirResult(path, names)));
    }

    visitDir(rootPath).then(() => {
        if (session !== this.session) return;
        this.$searchText.waiting = false;
    });
};

// SearchController.prototype.
