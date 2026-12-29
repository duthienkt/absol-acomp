import Fragment from "absol/src/AppPattern/Fragment";
import PhotoSwipeViewer from "../PhotoSwipeViewer";
import WindowBox from "../WindowBox";
import Modal from "../Modal";
import { _ } from '../../ACore';
import { mixClass, quickAssign } from "absol/src/HTML5/OOP";
import { fileInfoOf, loadArtplayer, loadHighlightJS, loadShowdown } from "../utils";
import ExtIcons from "../../assets/exticons/catalog.json";
import MessageInput from "../messageinput/MessageInput";
import AbsolFileSystem from "./AbsolFileSystem";

/**
 * @extends {Fragment}
 * @param {{stat: FileStat, fileSystem?: FinderFileSystem, zIndex?, fileInfo?}}opt
 * @constructor
 */
function UniversalFileViewer(opt) {
    Fragment.call(this);
    this.opt = opt;
    this.stat = opt.stat;
    this.fileSystem = opt.fileSystem;
    this.fileInfo = opt.fileInfo || fileInfoOf(this.stat);
}

mixClass(UniversalFileViewer, Fragment);

UniversalFileViewer.prototype.createView = function () {
    var handlerName = this.getHandlerName();
    this.viewHandlers[handlerName].call(this);
};

UniversalFileViewer.prototype.getHandlerName = function () {
    var mimeType = this.fileInfo.mimeType || '';
    if (['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'].includes(this.fileInfo.type)) return 'office';
    if (mimeType.startsWith('video/')) return 'video';
    if (mimeType.startsWith('image/') || (this.stat.mimeType || '').startsWith('image/')) return 'image';
    if (mimeType.startsWith('audio/')) return 'iframe';
    if (this.fileInfo.type === 'md') return 'markdown';
    if (['pdf', 'htm', 'html', 'xht', 'xhtml', 'shtm', 'shtml', 'stm',
        'php', 'phtml', 'asp', 'aspx', 'jsp', 'jspx', 'cfm', 'cgi'].includes(this.fileInfo.type)) return 'iframe';

    var hljsSupported = [
        '1c', 'abnf', 'accesslog', 'actionscript', 'ada', 'angelscript', 'apache',
        'applescript', 'arcade', 'arduino', 'armasm', 'asciidoc', 'aspectj', 'autohotkey',
        'autoit', 'avrasm', 'awk', 'axapta', 'bash', 'basic', 'bnf',
        'brainfuck', 'c', 'cal', 'capnproto', 'ceylon', 'clean', 'clojure-repl',
        'clojure', 'cmake', 'coffeescript', 'coq', 'cos', 'cpp', 'crmsh',
        'crystal', 'csharp', 'csp', 'css', 'd', 'dart', 'delphi',
        'diff', 'django', 'dns', 'dockerfile', 'dos', 'dsconfig', 'dts',
        'dust', 'ebnf', 'elixir', 'elm', 'erb', 'erlang-repl', 'erlang',
        'excel', 'fix', 'flix', 'fortran', 'fsharp', 'gams', 'gauss',
        'gcode', 'gherkin', 'glsl', 'gml', 'go', 'golo', 'gradle',
        'graphql', 'groovy', 'haml', 'handlebars', 'haskell', 'haxe', 'hsp',
        'http', 'hy', 'inform7', 'ini', 'irpf90', 'isbl', 'java',
        'javascript', 'jboss-cli', 'json', 'julia-repl', 'julia', 'kotlin', 'lasso',
        'latex', 'ldif', 'leaf', 'less', 'lisp', 'livecodeserver', 'livescript',
        'llvm', 'lsl', 'lua', 'makefile', 'markdown', 'mathematica', 'matlab',
        'maxima', 'mel', 'mercury', 'mipsasm', 'mizar', 'mojolicious', 'monkey',
        'moonscript', 'n1ql', 'nestedtext', 'nginx', 'nim', 'nix', 'node-repl',
        'nsis', 'objectivec', 'ocaml', 'openscad', 'oxygene', 'parser3', 'perl',
        'pf', 'pgsql', 'php-template', 'php', 'plaintext', 'pony', 'powershell',
        'processing', 'profile', 'prolog', 'properties', 'protobuf', 'puppet', 'purebasic',
        'python-repl', 'python', 'q', 'qml', 'r', 'reasonml', 'rib',
        'roboconf', 'routeros', 'rsl', 'ruby', 'ruleslanguage', 'rust', 'sas',
        'scala', 'scheme', 'scilab', 'scss', 'shell', 'smali', 'smalltalk',
        'sml', 'sqf', 'sql', 'stan', 'stata', 'step21', 'stylus',
        'subunit', 'swift', 'taggerscript', 'tap', 'tcl', 'thrift', 'tp',
        'twig', 'typescript', 'vala', 'vbnet', 'vbscript-html', 'vbscript', 'verilog',
        'vhdl', 'vim', 'wat', 'wren', 'x86asm', 'xl', 'xml',
        'xquery', 'yaml', 'zephir',
        'log', 'py', 'rb', 'sh', 'txt', 'yml'
    ];
    if (mimeType.startsWith('text/') || /(?:^application\/|\+)(?:json|xml)$/.test(mimeType) ||
        hljsSupported.includes(this.fileInfo.type)) {
        return 'text';
    }
    return 'iframe';
};

UniversalFileViewer.prototype.viewHandlers = {};

UniversalFileViewer.prototype.viewHandlers.image = function () {
    var viewer = this.imageViewer = new PhotoSwipeViewer();
    this.$view = viewer.getView();
    var current = {
        name: this.fileInfo.name || this.stat.name,
        title: this.stat.displayName,
        url: this.fileInfo.url
    };
    viewer.openGallery([current], 0);
    if (!this.fileSystem || !this.stat.path) return;

    this.getImageEntries().then(entries => {
        if (this.state === 'DIE') return;
        var photos = [];
        var index = -1;
        entries.forEach(entry => {
            if (!entry || entry.isDirectory || entry.readable === false) return;
            if (entry.path === this.stat.path) {
                index = photos.length;
                photos.push(current);
            }
            else if (entry.url && ((entry.mimeType || '').startsWith('image/') ||
                (fileInfoOf(entry).mimeType || '').startsWith('image/'))) {
                photos.push({ name: entry.name, title: entry.displayName, url: entry.url });
            }
        });
        if (index >= 0 && photos.length > 1) viewer.setGallery(photos, index);
    }).catch(() => {
        // Reading the directory is optional. The selected file can still be viewed.
    });
};


UniversalFileViewer.prototype.getImageEntries = function () {
    var path = this.stat.path;
    var directory = path.slice(0, path.lastIndexOf('/') + 1);
    var parentPath = directory === '/' ? '/' : directory.slice(0, -1);
    var fileSystem = this.fileSystem;
    return Promise.resolve().then(() => fileSystem.readDir(parentPath)).then(names => {
        var candidates = names.filter(name => directory + name === path ||
            (fileInfoOf(name).mimeType || '').startsWith('image/'));
        return Promise.all(candidates.map(name => {
            if (directory + name === path) return this.stat;
            return Promise.resolve().then(() => fileSystem.stat(directory + name)).catch(() => null);
        }));
    });
};


UniversalFileViewer.prototype.onStart = function () {
    if (this.pendingVideo) this.pendingVideo();
};

UniversalFileViewer.prototype.onStop = function () {
    if (this.videoPlayer) this.videoPlayer.pause();
    if (this.$video) this.$video.pause();
};

UniversalFileViewer.prototype.onDestroy = function () {
    this.pendingVideo = null;
    if (this.imageViewer) this.imageViewer.remove();
    if (this.videoPlayer) {
        this.videoPlayer.destroy();
        this.videoPlayer = null;
    }
    if (this.$video) {
        this.$video.pause();
        this.$video.removeAttribute('src');
        this.$video.load();
        this.$video = null;
    }
};

UniversalFileViewer.prototype.findVideoSubtitle = function () {
    var path = this.stat.path;
    var fileSystem = this.fileSystem;
    if (!fileSystem || !path) return Promise.resolve();
    var slash = path.lastIndexOf('/');
    var directory = path.slice(0, slash + 1);
    var fileName = path.slice(slash + 1);
    var extensionIndex = fileName.lastIndexOf('.');
    var stem = extensionIndex < 0 ? fileName : fileName.slice(0, extensionIndex);
    var parentPath = directory === '/' ? directory : directory.slice(0, -1);

    function readSubtitle(candidate) {
        return Promise.resolve(fileSystem.stat(directory + candidate.name)).then(stat => {
            if (stat && !stat.isDirectory && stat.url) {
                return { url: stat.url, type: candidate.type, encoding: 'utf-8', escape: true };
            }
        });
    }

    return Promise.resolve().then(() => fileSystem.readDir(parentPath)).then(names => {
        var subtitles = [];
        var otherVideos = [];
        names.forEach(name => {
            var dot = name.lastIndexOf('.');
            var type = name.slice(dot + 1).toLowerCase();
            if (dot >= 0 && ['srt', 'vtt', 'ass'].includes(type)) {
                subtitles.push({ name: name, type: type, matchesName: name.slice(0, dot) === stem });
            }
            else if (name !== fileName && (fileInfoOf(name).mimeType || '').startsWith('video/')) {
                otherVideos.push(name);
            }
        });

        var namedSubtitle = subtitles.filter(candidate => candidate.matchesName).reduce((result, candidate) => {
            return result.then(subtitle => subtitle || readSubtitle(candidate));
        }, Promise.resolve());

        return namedSubtitle.then(subtitle => {
            if (subtitle) return subtitle;
            if (!subtitles.length) return;
            return Promise.all(otherVideos.map(name => fileSystem.stat(directory + name))).then(stats => {
                if (stats.some(stat => stat && !stat.isDirectory)) return;
                return Promise.all(subtitles.filter(candidate => !candidate.matchesName).map(readSubtitle)).then(results => {
                    var available = results.filter(Boolean);
                    if (available.length === 1) return available[0];
                });
            });
        });
    });
};

UniversalFileViewer.prototype.viewHandlers.video = function () {
    var container = this.$view = _({
        style: {
            maxWidth: 'calc(90vw - 20px)',
            maxHeight: 'calc(90vh - 80px)',
            width: '900px',
            height: '600px',
            background: '#000'
        }
    });
    var url = this.fileInfo.url;
    if (!url) return;

    var initVideo = ([Artplayer, subtitle]) => {
        if (this.state === 'DIE') return;
        if (!container.isConnected) {
            this.pendingVideo = () => initVideo([Artplayer, subtitle]);
            return;
        }
        this.pendingVideo = null;
        if (!Artplayer) {
            this.$video = _({
                tag: 'video',
                style: { width: '100%', height: '100%' },
                props: { src: url, controls: true }
            }).addTo(container);
            return;
        }
        this.videoPlayer = new Artplayer({
            container: container,
            url: url,
            fullscreen: true,
            fullscreenWeb: true,
            setting: true,
            playbackRate: true,
            subtitleOffset: Boolean(subtitle),
            subtitle: subtitle || {}
        });
    };
    Promise.all([loadArtplayer(), this.findVideoSubtitle().catch(() => undefined)]).then(initVideo);
};


UniversalFileViewer.prototype.viewHandlers.markdown = function () {
    this.$view = _({
        tag: 'iframe',
        style: {
            maxWidth: 'calc(90vw - 20px)',
            maxHeight: 'calc(90vh - 80px)',
            width: '900px',
            height: '600px',
            border: 'none',
            background: 'white'
        },
        attr: {
            title: this.stat.displayName || this.stat.name,
            sandbox: ''
        }
    });
    var frame = this.$view;
    var url = this.fileInfo.url;
    if (!url) return;

    var textSync = fetch(url).then(res => {
        if (!res.ok) throw new Error('Could not load file: ' + res.status);
        return res.text();
    });
    Promise.all([textSync, loadShowdown()]).then(([text, showdown]) => {
        var plainText = document.createElement('pre');
        plainText.textContent = text;
        var html = showdown ? new showdown.Converter({ tables: true }).makeHtml(text) : plainText.outerHTML;
        frame.srcdoc = '<!doctype html><meta charset="utf-8">' +
            '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data: https: http:">' +
            '<meta name="referrer" content="no-referrer">' +
            '<style>body{margin:24px;font:14px/1.6 system-ui,sans-serif;overflow-wrap:anywhere}pre{overflow:auto;background:#f3f4f6;padding:12px}img{max-width:100%}table{border-collapse:collapse}th,td{border:1px solid #ddd;padding:4px 8px}</style>' +
            html;
    }).catch(() => {
        frame.srcdoc = '<!doctype html><p>Could not load file.</p>';
    });
};

UniversalFileViewer.prototype.viewHandlers.office = function () {
    var url = this.fileInfo.url;
    var embedUrl = url ? 'https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(url) : 'about:blank';
    this.viewHandlers.iframe.call(this, embedUrl);
};

UniversalFileViewer.prototype.viewHandlers.iframe = function (url) {
    this.$view = _({
        tag: 'iframe',
        style: {
            maxWidth: 'calc(90vw - 20px)',
            maxHeight: 'calc(90vh - 80px)',
            width: '900px',
            height: '600px',
            border: 'none'
        },
        attr: {
            title: this.stat.displayName || this.stat.name,
            src: url || this.fileInfo.url
        }
    });
};

/**
 * @this UniversalFileViewer
 * @type {{}}
 */
UniversalFileViewer.prototype.viewHandlers.text = function () {
    this.$view = _({
        style: {
            overflow: 'auto',
            background: 'white',
            maxWidth: 'calc(90vw - 80px)',
            minWidth: '300px',
            maxHeight: 'calc(90vh - 180px)',
            minHeight: '100px',
            padding: '10px'
        },
        child: {
            tag: 'pre',
            child: 'code.as-universal-file-viewer-code'
        }
    });
    this.$content = this.$view.firstChild.firstChild;
    var url = this.fileInfo.url;
    if (url) {
        var content = this.$content;
        var language = this.fileInfo.type;
        var textSync = fetch(url).then(res => {
            if (!res.ok) throw new Error('Could not load file: ' + res.status);
            return res.text();
        }).then(text => {
            content.textContent = text;
        });
        Promise.all([textSync.catch(() => {
            content.textContent = 'Could not load file.';
            return false;
        }), loadHighlightJS()]).then(([loaded, hljs]) => {
            if (loaded === false || !content.isConnected || !hljs || !language || !hljs.getLanguage(language)) return;
            content.classList.add('language-' + language);
            hljs.highlightElement(content);
        });
    }
};


UniversalFileViewer.prototype.getWindowProps = function () {
    var iconType = this.fileInfo.type;
    if (ExtIcons.indexOf(iconType) < 0) iconType = 'blank';
    return {
        windowTitle: this.stat.displayName || this.stat.name,
        windowIcon: {
            tag: 'img',
            attr: { src: MessageInput.iconAssetRoot + '/' + iconType + '.svg', alt: '' }
        }
    };
}

export default UniversalFileViewer;

// A child hook also receives lifecycle callbacks when an ancestor is moved.
export function createUniversalFileViewer(opt) {
    var hookTag = 'as-file-viewer-hook';
    if (!customElements.get(hookTag)) {
        customElements.define(hookTag, class extends HTMLElement {
            connectedCallback() {
                if (this.onAttach) this.onAttach();
            }

            disconnectedCallback() {
                if (this.viewer) this.viewer.stop();
            }
        });
    }

    var container = _('div');
    var viewer = container.viewer = new UniversalFileViewer(opt);
    var hook = document.createElement(hookTag);
    hook.hidden = true;
    hook.viewer = viewer;
    hook.onAttach = function () {
        if (viewer.state === 'DIE') return;
        var view = viewer.getView();
        if (view.parentNode !== container) {
            container.insertBefore(view, hook);
            if (viewer.imageViewer) {
                view.addStyle('position', 'relative');
                viewer.imageViewer.onClose = () => container.remove();
            }
        }
        viewer.start();
    };
    container.appendChild(hook);
    return container;
}

export function openUniversalFileViewerWindow(opt) {
    var viewer = new UniversalFileViewer(opt);
    var resolver = Promise.withResolvers();

    var view = viewer.getView();
    if (viewer.imageViewer) {
        var previousFocus = document.activeElement;
        viewer.imageViewer.onClose = () => {
            viewer.destroy();
            if (previousFocus && previousFocus.isConnected) previousFocus.focus();
            resolver.resolve();
        };
        view.addStyle('z-index', opt.zIndex || 1e7).addTo(document.body);
        viewer.start();
        view.focus();
        return resolver.promise;
    }

    var windowElt = _({
        tag: WindowBox,
        child: view,
        props: {
            windowActions: [
                { name: 'close', icon: 'span.mdi.mdi-close' }
            ]
        },
        on: {
            action: (event) => {
                if (event.action.name !== 'close') return;
                modalElt.remove();
                viewer.destroy();
                resolver.resolve();
            }
        }
    });

    quickAssign(windowElt, viewer.getWindowProps());

    var modalElt = _({
        tag: Modal,
        style: {
            zIndex: opt.zIndex || 1e7
        },
        child: windowElt
    });

    modalElt.addTo(document.body);
    viewer.start();
    return resolver.promise;
}


export function openRemoteFileViewerWindow(opt) {
    opt = Object.assign({}, opt);
    var file = opt.file;
    var url = typeof file === 'string' ? file : (file && file.url) || opt.url;
    opt.fileInfo = fileInfoOf({ name: file && file.name, url: url });
    opt.stat = {
        displayName: (file && file.displayName) || opt.fileInfo.name || url,
        path: (file && file.path) || opt.path,
        mimeType: file && file.mimeType,
        name: opt.fileInfo.name,
        url
    };
    return openUniversalFileViewerWindow(opt);
}

export function openLocalFileViewerWindow(opt) {
    opt = Object.assign({}, opt);
    var file = opt.file;
    opt.fileInfo = fileInfoOf(file);
    opt.stat = {
        displayName: file.name
    };
    var url;
    var sync = Promise.withResolvers();
    var fileName, fileSystem;
    var filePath;
    if (['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'].includes(opt.fileInfo.type)) {
        fileName = 'T' + Math.floor(new Date().getTime() / 1000) + "_" + file.name;
        filePath = '/html/temp/' + fileName;
        fileSystem = new AbsolFileSystem();
        fileSystem.writeFile(filePath, file).then(() => {
            opt.fileInfo.url = fileSystem.filePath2Url(filePath);
            sync.resolve(true);
        }, () => {
            sync.resolve(false);
        });
        //need to upload to temp
    }
    else {
        url = URL.createObjectURL(file);
        opt.fileInfo.url = url;
        sync.resolve(true);
    }

    return sync.promise.then(() => openUniversalFileViewerWindow(opt)).then(() => {
        if (fileSystem && filePath) {
            fileSystem.unlink(filePath);
        }
        else if (url) {
            URL.revokeObjectURL(url);
        }
    });
    // var fileSystem = new AbsolFileSystem();
}


