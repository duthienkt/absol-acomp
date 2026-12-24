import '../css/photoswipefrag.css';
import Fragment from "absol/src/AppPattern/Fragment";
import AComp from '../AComp';
import { mixClass } from "absol/src/HTML5/OOP";

var _ = AComp._;
var $ = AComp.$;

function PhotoSwipeFrag() {
    Fragment.call(this);
    this.photoItems = [];
    this.currentPhotoItem = null;
    this.sync = Promise.resolve();
    this.mode = this.MODE_PAN;
    this.pan = new PanTool();
    this.zoomIn = new ZoomTool(1.3);
    this.zoomOut = new ZoomTool(1 / 1.3);
    this.tool = this.pan;
}

mixClass(PhotoSwipeFrag, Fragment);

PhotoSwipeFrag.prototype.SNAP_FIX_SIZE = 'SNAP_FIX_SIZE';
PhotoSwipeFrag.prototype.SNAP_ORIGIN_SIZE = 'SNAP_ORIGIN_SIZE';
PhotoSwipeFrag.prototype.MODE_PAN = 3;
PhotoSwipeFrag.prototype.MODE_ZOOM_IN = 4;
PhotoSwipeFrag.prototype.MODE_ZOOM_OUT = 5;

PhotoSwipeFrag.prototype.topbarBtnNames = [
    'download',
    'fixsize',
    'originsize',
    'pan_tool',
    'zoom_in',
    'zoom_out'];

PhotoSwipeFrag.prototype.topbarDescriptors = {
    download: {
        cmd: 'download',
        title: 'Tải về',
        mticon: 'file_download'
    },
    fixsize: {
        mticon: 'fullscreen',
        title: 'Vừa màn hình',
        cmd: 'showFixSize'
    },
    originsize: {
        mticon: 'fullscreen_exit',
        title: 'Kích thước gốc',
        cmd: 'showOriginSize'
    },
    pan_tool: {
        mticon: 'pan_tool',
        title: 'Di chuyển',
        cmd: 'panTool'
    },
    zoom_in: {
        mticon: 'zoom_in',
        title: 'Phóng to',
        cmd: 'zoomInTool'
    },
    zoom_out: {
        mticon: 'zoom_out',
        title: 'Thu nhỏ',
        cmd: 'zoomOutTool'
    }
};


PhotoSwipeFrag.prototype.createView = function () {
    var self = this;
    this.$view = _({
        class: 'ptswpf',
        child: [
            {
                tag: 'button',
                attr: { type: 'button', 'aria-label': 'Ảnh trước' },
                class: 'ptswpf-to-prev-image',
                child: { tag: 'i', child: { text: 'keyboard_arrow_left' }, class: 'material-icons' },
                on: {
                    click: this.prev.bind(this)
                }
            },
            {
                tag: 'button',
                attr: { type: 'button', 'aria-label': 'Ảnh sau' },
                class: 'ptswpf-to-next-image',
                child: { tag: 'i', child: { text: 'keyboard_arrow_right' }, class: 'material-icons' },
                on: {
                    click: this.next.bind(this)
                }
            },
            {
                class: 'ptswpf-top-bar',
                child: this.topbarBtnNames.map(function (name) {
                    var action = self.topbarDescriptors[name];
                    return {
                        tag: 'button',
                        attr: { type: 'button', 'aria-label': action.title },
                        class: 'ptswpf-action-' + name,
                        props: {
                            title: action.title
                        },
                        on: {
                            click: self[action.cmd].bind(self)
                        },
                        child: { tag: 'i', child: { text: action.mticon }, class: 'material-icons' }
                    }
                })
            },
            '<a class="ptswpf-download-trigger" href="#" download target="_blank" rel="noopener"></a>'
        ]
    });
    this.$downloadTrigger = $('.ptswpf-download-trigger', this.$view);
    this.$view.addEventListener('pointerdown', event => {
        var item = this.currentPhotoItem;
        if (!item || !item.ready || event.target !== item.$image) return;
        if (!event.isPrimary || event.button !== 0) return;
        event.preventDefault();
        this.tool.start(item, event);
    });
    this.selectTool(this.mode, this.tool);
    this.resizeObserver = new ResizeObserver(() => this.updateSize());
    this.resizeObserver.observe(this.$view);
    return this.$view;
};


PhotoSwipeFrag.prototype.onDestroy = function () {
    this.pan.stop();
    if (this.resizeObserver) this.resizeObserver.disconnect();
};


PhotoSwipeFrag.prototype.addItem = function (photo) {
    var item = new PhotoSwipeFragItem(this, photo);
    this.photoItems.push(item);
    if (this.photoItems.length === 2) this.getView().addClass('ptswpf-multi-image');
    return item;
};


PhotoSwipeFrag.prototype.push = function (photo) {
    var item = this.addItem(photo);
    if (!this.currentPhotoItem) this.setCurrentItem(item);
};


PhotoSwipeFrag.prototype.findItem = function (src) {
    return this.photoItems.find(item => item.src === src) || null;
};


PhotoSwipeFrag.prototype.setCurrentItem = function (photo, direction = 1) {
    if (!photo) return;
    var item = photo instanceof PhotoSwipeFragItem && photo.parent === this
        ? photo : this.findItem(photo.src || photo);
    if (!item) item = this.addItem(photo);
    var previous = this.currentPhotoItem;
    if (item === previous) return;

    this.pan.stop();
    this.currentPhotoItem = item;
    item.load();
    item.autoSize();
    if (previous) {
        previous.move(-direction);
        item.move(direction, false);
        // Commit the starting position before enabling the slide transition.
        item.$frame.getBoundingClientRect();
    }
    item.move(0);
    this.sync = item.sync;
};


PhotoSwipeFrag.prototype.navigate = function (direction) {
    var count = this.photoItems.length;
    if (count < 2) return;
    var index = this.photoItems.indexOf(this.currentPhotoItem);
    this.setCurrentItem(this.photoItems[(index + direction + count) % count], direction);
};


PhotoSwipeFrag.prototype.next = function () {
    this.navigate(1);
};


PhotoSwipeFrag.prototype.prev = function () {
    this.navigate(-1);
};


PhotoSwipeFrag.prototype.showFixSize = function () {
    this.pan.stop();
    if (this.currentPhotoItem) this.currentPhotoItem.fixSize();
};


PhotoSwipeFrag.prototype.showOriginSize = function () {
    this.pan.stop();
    if (this.currentPhotoItem) this.currentPhotoItem.originSize();
};


PhotoSwipeFrag.prototype.download = function () {
    var item = this.currentPhotoItem;
    if (!item) return;
    this.$downloadTrigger.href = item.src;
    this.$downloadTrigger.download = item.fileName;
    this.$downloadTrigger.click();
};


PhotoSwipeFrag.prototype.updateSize = function () {
    this.pan.stop();
    if (this.currentPhotoItem) this.currentPhotoItem.updateSize();
};


PhotoSwipeFrag.prototype.selectTool = function (mode, tool) {
    this.pan.stop();
    this.mode = mode;
    this.tool = tool;
    if (!this.$view) return;
    this.$view.classList.toggle('ptswpf-mode-pan', tool === this.pan);
    this.$view.classList.toggle('ptswpf-mode-zoom-in', tool === this.zoomIn);
    this.$view.classList.toggle('ptswpf-mode-zoom-out', tool === this.zoomOut);
};


PhotoSwipeFrag.prototype.panTool = function () {
    this.selectTool(this.MODE_PAN, this.pan);
};


PhotoSwipeFrag.prototype.zoomInTool = function () {
    this.selectTool(this.MODE_ZOOM_IN, this.zoomIn);
};


PhotoSwipeFrag.prototype.zoomOutTool = function () {
    this.selectTool(this.MODE_ZOOM_OUT, this.zoomOut);
};


function PanTool() {
    this.cleanup = null;
    this.returnAnimation = null;
}


PanTool.prototype.start = function (item, event) {
    var image = item.$image;
    var id = event.pointerId;
    var x = item.x;
    var y = item.y;
    if (this.returnAnimation) {
        // Start a new drag where the image is currently visible.
        var rect = image.getBoundingClientRect();
        var frame = item.$frame.getBoundingClientRect();
        x = rect.left - frame.left + (rect.width - frame.width) / 2;
        y = rect.top - frame.top + (rect.height - frame.height) / 2;
    }
    this.stop();
    item.translate(x, y);

    var move = e => {
        if (e.pointerId !== id) return;
        item.translate(x + e.clientX - event.clientX, y + e.clientY - event.clientY);
    };
    var finish = e => {
        if (e.pointerId !== id) return;
        if (e.type === 'pointerup') move(e);
        this.stop(true);
    };

    image.setPointerCapture(id);
    image.addClass('ptswpf-panning');
    image.addEventListener('pointermove', move);
    image.addEventListener('pointerup', finish);
    image.addEventListener('pointercancel', finish);
    image.addEventListener('lostpointercapture', finish);
    this.cleanup = animate => {
        image.removeEventListener('pointermove', move);
        image.removeEventListener('pointerup', finish);
        image.removeEventListener('pointercancel', finish);
        image.removeEventListener('lostpointercapture', finish);
        image.removeClass('ptswpf-panning');
        if (image.hasPointerCapture(id)) image.releasePointerCapture(id);

        var from = image.style.transform;
        item.position(item.x, item.y);
        var to = image.style.transform;
        if (animate && from !== to) {
            this.returnAnimation = image.animate([{ transform: from }, { transform: to }],
                { duration: 300, easing: 'ease-out' });
            this.returnAnimation.onfinish = () => this.returnAnimation = null;
        }
    };
};


PanTool.prototype.stop = function (animate) {
    if (this.returnAnimation) {
        this.returnAnimation.cancel();
        this.returnAnimation = null;
    }
    if (this.cleanup) this.cleanup(animate);
    this.cleanup = null;
};


class ZoomTool {
    constructor(factor) {
        this.factor = factor;
    }

    start(item, event) {
        item.zoom(this.factor, event);
    }
}


class PhotoSwipeFragItem {
    constructor(parent, photo) {
        this.parent = parent;
        this.src = typeof photo === 'string' ? photo : photo.src;
        this.title = photo.title || '';
        this.fileName = photo.fileName || '';
        this.scale = 1;
        this.x = this.y = 0;
    }

    load() {
        if (this.$frame) return this.sync;
        this.$frame = _('.ptswpf-frame').addTo(this.parent.getView());
        var status = _('.ptswpf-status').addTo(this.$frame);
        status.textContent = 'Đang tải ảnh…';
        var image = this.$image = _('img.ptswpf-image').addTo(this.$frame);
        image.draggable = false;
        image.alt = this.title;
        image.hidden = true;
        this.sync = new Promise(resolve => {
            image.onload = image.onerror = () => {
                image.onload = image.onerror = null;
                this.naturalWidth = image.naturalWidth;
                this.naturalHeight = image.naturalHeight;
                this.ready = this.naturalWidth > 0 && this.naturalHeight > 0;
                if (this.ready) {
                    status.remove();
                    if (this.parent.currentPhotoItem === this) this.updateSize();
                    image.hidden = false;
                }
                else status.textContent = 'Không tải được ảnh';
                resolve();
            };
            image.src = this.src;
        });
        return this.sync;
    }

    move(direction, animate = true) {
        this.$frame.classList.toggle('ptswpf-move-animation', animate);
        this.$frame.classList.toggle('ptswpf-frame-left', direction < 0);
        this.$frame.classList.toggle('ptswpf-frame-right', direction > 0);
        this.$frame.setAttribute('aria-hidden', direction !== 0);
    }

    autoSize() {
        this.snap = 'auto';
        this.updateSize();
    }

    fixSize() {
        this.snap = this.parent.SNAP_FIX_SIZE;
        this.updateSize();
    }

    originSize() {
        this.snap = this.parent.SNAP_ORIGIN_SIZE;
        this.updateSize();
    }

    updateSize() {
        if (!this.ready) return;
        var frame = this.$frame.getBoundingClientRect();
        this.width = frame.width;
        this.height = frame.height;
        if (!this.width || !this.height) return;
        var fit = Math.min(this.width / this.naturalWidth, this.height / this.naturalHeight);
        if (this.snap === 'auto') this.scale = Math.min(1, fit);
        else if (this.snap === this.parent.SNAP_FIX_SIZE) this.scale = fit;
        else if (this.snap === this.parent.SNAP_ORIGIN_SIZE) this.scale = 1;
        if (this.snap) this.position(0, 0);
        else this.position(this.x, this.y);
    }

    zoom(factor, event) {
        if (!this.ready || !this.width || !this.height) return;
        var scale = this.scale * factor;
        var longest = Math.max(this.naturalWidth, this.naturalHeight) * scale;
        if (!isFinite(scale) || scale <= 0 || (factor < 1 && scale < 1 && longest < 10)) return;

        // Coordinates are relative to the frame center. Keep the clicked pixel fixed.
        var frame = this.$frame.getBoundingClientRect();
        var x = event ? event.clientX - frame.left - frame.width / 2 : 0;
        var y = event ? event.clientY - frame.top - frame.height / 2 : 0;
        this.snap = null;
        this.scale = scale;
        this.position(x + (this.x - x) * factor, y + (this.y - y) * factor);
    }

    position(x, y) {
        var width = this.naturalWidth * this.scale;
        var height = this.naturalHeight * this.scale;
        var limitX = Math.max(0, (width - this.width) / 2);
        var limitY = Math.max(0, (height - this.height) / 2);
        this.translate(Math.min(limitX, Math.max(-limitX, x)), Math.min(limitY, Math.max(-limitY, y)));
    }

    translate(x, y) {
        this.x = x;
        this.y = y;
        this.$image.style.transform = 'translate(' + this.x + 'px,' + this.y + 'px) translate(-50%, -50%) scale(' + this.scale + ')';
    }
}

export default PhotoSwipeFrag;
