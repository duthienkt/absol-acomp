import { _, $ } from "../ACore";

import '../css/photoswipeviewer.css';
import Dom from "absol/src/HTML5/Dom";
import { saveAs } from "absol/src/Network/FileSaver";


function PhotoSwipeViewer() {
    this.photoList = [];
    this.currentPhotoItem = null;
    this.STATE_END = 9;
    this.STATE_PICKED = 1;
    this.state = 0;
    this.tool = -1;
    this.TOOL_ZOOM_IN = 1;
    this.TOOL_ZOOM_OUT = 2;
    this.TOOL_PAN = 3;
    this.FIXED = "FIXED";
    this.ORIGIN = "ORIGIN";
}



PhotoSwipeViewer.prototype.close = function () {
    if (this.state == this.STATE_END) return;
    this.state = this.STATE_END;
    this.disableTool();
    if (this.gallery) {
        this.$view.removeClass('full');
        if (this.onClose) this.onClose();
        return;
    }
    if (this.$viewingImg) {
        var photoItem = this.currentPhotoItem;
        this.$viewingImg.addClass('transition-all');
        setTimeout(function () {
            this.$viewingImg.addStyle(photoItem.initStyle);
        }.bind(this), 1);

        setTimeout(function () {
            this.$viewingImg.removeClass('transition-all');
            this.$view.removeClass('full').removeClass('prepare-hide');
            this.$viewingImg.selfRemove();
            this.$viewingImg = null;
        }.bind(this), 305);
    }
    this.$view.addClass('prepare-hide');
    this.$view.blur();
};

PhotoSwipeViewer.prototype.disableTool = function () {
    this.panTool.stop();
    this.tool = -1;
    this.$frame
        .removeClass('ptswpv-tool-mode-zoom-in')
        .removeClass('ptswpv-tool-mode-zoom-out')
        .removeClass('ptswpv-tool-mode-pan');
}


PhotoSwipeViewer.prototype.activePanTool = function () {
    this.tool = this.TOOL_PAN;
    this.$frame
        .removeClass('ptswpv-tool-mode-zoom-in')
        .removeClass('ptswpv-tool-mode-zoom-out')
        .addClass('ptswpv-tool-mode-pan');
};

PhotoSwipeViewer.prototype.activeZoomInTool = function () {
    this.panTool.stop();
    this.tool = this.TOOL_ZOOM_IN;
    this.$frame
        .removeClass('ptswpv-tool-mode-pan')
        .removeClass('ptswpv-tool-mode-zoom-out')
        .addClass('ptswpv-tool-mode-zoom-in');
};


PhotoSwipeViewer.prototype.activeZoomOutTool = function () {
    this.panTool.stop();
    this.tool = this.TOOL_ZOOM_OUT;
    this.$frame
        .removeClass('ptswpv-tool-mode-pan')
        .removeClass('ptswpv-tool-mode-zoom-in')
        .addClass('ptswpv-tool-mode-zoom-out');
};


PhotoSwipeViewer.prototype.zoom = function (hs, event) {
    if (!this.currentPhotoItem || !this.currentPhotoItem.originSize) return;
    this.panTool.stop();
    var imgBound = this.$viewingImg.getBoundingClientRect();
    var frameSize = this.$frame.getBoundingClientRect();
    var ox = 0.5, oy = 0.5, dx = 0, dy = 0;
    if (event) {
        ox = (event.clientX - imgBound.left) / (imgBound.right - imgBound.left);
        oy = (event.clientY - imgBound.top) / (imgBound.bottom - imgBound.top);
        dx = event.clientX - (frameSize.left + frameSize.right) / 2;
        dy = event.clientY - (frameSize.top + frameSize.bottom) / 2;
    }


    var photoItem = this.currentPhotoItem;
    if (hs == this.FIXED) {
        photoItem.scale = Math.min(frameSize.width / photoItem.originSize.width, frameSize.height / photoItem.originSize.height);
    }
    else if (hs == this.ORIGIN) {
        photoItem.scale = 1;
    }
    else {
        photoItem.scale *= hs;
    }
    var viewImg = this.$viewingImg;

    var nWidth = photoItem.originSize.width * photoItem.scale;
    var nHeight = photoItem.originSize.height * photoItem.scale;


    var nLeft = frameSize.width / 2 + dx - nWidth * ox;
    var nTop = frameSize.height / 2 + dy - nHeight * oy;

    nLeft = clampPosition(nLeft, nWidth, frameSize.width);
    nTop = clampPosition(nTop, nHeight, frameSize.height);

    if (hs < 1 && nWidth < photoItem.originSize.width && Math.max(nWidth, nHeight) < 10) return;

    viewImg.addClass('transition-all');

    setTimeout(function () {
        if (viewImg !== this.$viewingImg) return;
        viewImg.addStyle({
            width: nWidth + 'px',
            height: nHeight + 'px',
            left: nLeft + 'px',
            top: nTop + 'px'
        });

        if (photoItem._transitionTimeout) {
            clearTimeout(photoItem._transitionTimeout);
        }
        photoItem._transitionTimeout = setTimeout(function () {
            viewImg.removeClass('transition-all');
            photoItem._transitionTimeout = -1;
        }, 300);

    }.bind(this), 1);
}

PhotoSwipeViewer.prototype.zoomFixedSize = function () {
    // aspect_ratio
    this.zoom(this.FIXED);
}
PhotoSwipeViewer.prototype.zoomOriginSize = function () {
    // aspect_ratio
    this.zoom(this.ORIGIN);
}


function imageFileName(name, url, type) {
    if (!name && url && /^https?:$/.test(url.protocol)) {
        name = url.pathname.split('/').pop();
        try {
            name = decodeURIComponent(name);
        }
        catch (error) {
            // Keep the encoded name if the URL contains malformed escapes.
        }
    }
    name = (name || 'image').replace(/[\\/]/g, '_');
    if (/\.[a-z0-9]+$/i.test(name)) return name;

    var mime = (type || '').split(';')[0].toLowerCase();
    var extensions = { 'image/jpeg': 'jpg', 'image/svg+xml': 'svg', 'image/x-icon': 'ico' };
    var extension = extensions[mime] || (/^image\/[a-z0-9]+$/.test(mime) && mime.slice(6));
    return extension ? name + '.' + extension : name;
}


PhotoSwipeViewer.prototype.download = function () {
    var item = this.currentPhotoItem;
    if (!item) return;
    if (item.originBlob) {
        saveAs(item.originBlob, imageFileName(item.originFileName, null, item.originBlob.type));
        return;
    }

    var image = item.originImg || this.$viewingImg;
    var src = image && (image.currentSrc || image.src);
    if (!src) return;
    var url = new URL(src, document.baseURI);
    if (!/^(https?|blob|data):$/.test(url.protocol)) return;

    return fetch(url.href).then(response => {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.blob();
    }, () => {
        // A cross-origin image can be displayed even when CORS blocks fetch.
        this.$downloadA.attr({
            href: url.href,
            download: imageFileName(item.originFileName, url),
            target: '_blank',
            rel: 'noopener'
        }).click();
    }).then(blob => {
        if (!blob) return;
        if (!blob.size || /^text\/html\b/i.test(blob.type)) throw new Error('Invalid image response');
        saveAs(blob, imageFileName(item.originFileName, url, blob.type));
    }).catch(error => {
        console.error('Không tải được ảnh', error);
    });
};


PhotoSwipeViewer.prototype.clickHandler = function (event) {
    event.preventDefault();
    if (this.tool == this.TOOL_ZOOM_IN) this.zoom(1.3, event);
    if (this.tool == this.TOOL_ZOOM_OUT) this.zoom(1 / 1.3, event);

};

function clampPosition(value, size, frameSize) {
    if (size <= frameSize) return (frameSize - size) / 2;
    return Math.min(0, Math.max(frameSize - size, value));
}


function PanTool(viewer) {
    this.viewer = viewer;
    this.container = viewer.$viewingContainder;
    this.drag = null;
    this.returnAnimation = null;
    this.container.addEventListener('pointerdown', event => this.start(event));
    this.container.addEventListener('pointermove', event => this.move(event));
    this.container.addEventListener('pointerup', event => this.finish(event));
    this.container.addEventListener('pointercancel', event => this.finish(event));
    this.container.addEventListener('lostpointercapture', event => this.finish(event));
    this.container.addEventListener('contextmenu', event => {
        if (this.drag) event.preventDefault();
    });
}


PanTool.prototype.start = function (event) {
    var viewer = this.viewer;
    if (viewer.tool !== viewer.TOOL_PAN || this.drag || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    var image = viewer.$viewingImg;
    if (!image || image !== viewer.currentPhotoItem.originImg) return;

    // Finish any zoom transition before measuring the starting position.
    image.removeClass('transition-all');
    var frame = this.container.getBoundingClientRect();
    var rect = image.getBoundingClientRect();
    // Resume from the visible position if the user catches the returning image.
    if (this.returnAnimation) {
        this.stop();
        image.addStyle({ left: (rect.left - frame.left) + 'px', top: (rect.top - frame.top) + 'px' });
    }
    this.container.setPointerCapture(event.pointerId);
    this.container.addClass('ptswpv-panning');
    this.drag = {
        id: event.pointerId,
        image, frame, rect,
        x: event.clientX,
        y: event.clientY,
        dx: 0,
        dy: 0
    };
};


PanTool.prototype.move = function (event) {
    var drag = this.drag;
    if (!drag || event.pointerId !== drag.id) return;

    drag.dx = event.clientX - drag.x;
    drag.dy = event.clientY - drag.y;
    if (drag.request) return;
    drag.request = requestAnimationFrame(() => {
        drag.request = null;
        drag.image.style.transform = 'translate3d(' + drag.dx + 'px,' + drag.dy + 'px,0)';
    });
};


PanTool.prototype.finish = function (event) {
    if (!this.drag || event.pointerId !== this.drag.id) return;
    if (event.type === 'pointerup') this.move(event);
    this.stop(true);
};


PanTool.prototype.stop = function (animate) {
    if (this.returnAnimation) {
        this.returnAnimation.cancel();
        this.returnAnimation = null;
    }
    var drag = this.drag;
    if (!drag) return;
    this.drag = null;
    if (drag.request) cancelAnimationFrame(drag.request);
    if (this.container.hasPointerCapture(drag.id)) this.container.releasePointerCapture(drag.id);
    this.container.removeClass('ptswpv-panning');

    var left = drag.rect.left - drag.frame.left + drag.dx;
    var top = drag.rect.top - drag.frame.top + drag.dy;
    var frame = this.container.getBoundingClientRect();
    var targetLeft = clampPosition(left, drag.rect.width, frame.width);
    var targetTop = clampPosition(top, drag.rect.height, frame.height);
    drag.image.style.transform = '';
    drag.image.addStyle({ left: targetLeft + 'px', top: targetTop + 'px' });

    // Only animate the overshoot. Keep the final layout ready for zoom and close.
    if (animate && (left !== targetLeft || top !== targetTop)) {
        this.returnAnimation = drag.image.animate([
            { transform: 'translate3d(' + (left - targetLeft) + 'px,' + (top - targetTop) + 'px,0)' },
            { transform: 'translate3d(0,0,0)' }
        ], { duration: 300, easing: 'ease-out' });
        this.returnAnimation.onfinish = () => this.returnAnimation = null;
    }
};


PhotoSwipeViewer.prototype.getView = function () {
    if (this.$view) return this.$view;
    this.topbarBtnNames = ['file_download', 'fullscreen', 'fullscreen_exit', 'pan_tool', 'zoom_in', 'zoom_out', 'close',];
    this.$view = _(
        {
            class: 'ptswpv',
            attr: {
                tabindex: '1'
            },
            child: [
                'a.ptswpv-download',
                {
                    class: 'ptswpv-frame',
                    attr: {
                        tabindex: '1'
                    },
                    child: [
                        { class: 'ptswpv-viewing-container' },
                        '.ptswpv-renderer',
                        {
                            class: 'ptswpv-top-bar',
                            child: this.topbarBtnNames.map(function (name) { return `<button class="ptswpv-transp-btn ptswpv-btn-${name}"> <i class="material-icons">${name}</i></button>` })
                        }
                    ]
                },
            ],
            on: {
                keydown: function (event) {
                    if (event.key == "Escape") {
                        event.preventDefault();
                        this.close();
                    }

                }.bind(this)
            }
        }
    );


    this.$viewingContainder = $('.ptswpv-viewing-container', this.$view);
    this.$renderer = $('.ptswpv-renderer', this.$view);
    this.$frame = $('.ptswpv-frame', this.$view);
    this.$closeBtn = $('.ptswpv-btn-close', this.$view).on('click', this.close.bind(this));
    this.$panToolBtn = $('.ptswpv-btn-pan_tool', this.$view).on('click', this.activePanTool.bind(this));
    this.$zoomInToolBtn = $('.ptswpv-btn-zoom_in', this.$view).on('click', this.activeZoomInTool.bind(this));
    this.$zoomOutToolBtn = $('.ptswpv-btn-zoom_out', this.$view).on('click', this.activeZoomOutTool.bind(this));
    this.$fixedBtn = $('.ptswpv-btn-fullscreen', this.$view).on('click', this.zoomFixedSize.bind(this));
    this.$originSizeBtn = $('.ptswpv-btn-fullscreen_exit', this.$view).on('click', this.zoomOriginSize.bind(this));
    this.$downloadBtn = $('.ptswpv-btn-file_download', this.$view).on('click', this.download.bind(this));

    this.panTool = new PanTool(this);
    this.$viewingContainder.addEventListener('dragstart', event => event.preventDefault());
    this.$viewingContainder.on('click', this.clickHandler.bind(this));
    this.$downloadA = $('a.ptswpv-download', this.$view);
    return this.$view;
}


// Open files directly when there is no thumbnail to animate from.
PhotoSwipeViewer.prototype.openGallery = function (photos, index) {
    this.getView().addClass('full');
    this.state = this.STATE_PICKED;
    this.activePanTool();
    this.$caption = _('.ptswpv-caption').addTo(this.$frame);
    this.$status = _('.ptswpv-status').addTo(this.$frame);
    this.$status.setAttribute('role', 'status');
    var arrow = (direction, title, icon) => _({
        tag: 'button',
        class: ['ptswpv-transp-btn', 'ptswpv-arrow', direction < 0 ? 'ptswpv-prev' : 'ptswpv-next'],
        attr: { type: 'button', 'aria-label': title },
        child: { tag: 'i', class: 'material-icons', child: { text: icon } },
        on: { click: () => this.navigate(direction) }
    }).addTo(this.$frame);
    arrow(-1, 'Ảnh trước', 'keyboard_arrow_left');
    arrow(1, 'Ảnh sau', 'keyboard_arrow_right');
    this.$view.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        event.stopPropagation();
        this.navigate(event.key === 'ArrowLeft' ? -1 : 1);
    });
    this.setGallery(photos, index);
    this.showPhoto();
};


PhotoSwipeViewer.prototype.setGallery = function (photos, index) {
    this.gallery = photos;
    this.photoIndex = index;
    this.$frame.classList.toggle('ptswpv-multiple', photos.length > 1);
    var photo = photos[index];
    var prefix = photos.length > 1 ? (index + 1) + ' / ' + photos.length + ' · ' : '';
    this.$caption.textContent = prefix + (photo.title || photo.name || '');
};


PhotoSwipeViewer.prototype.navigate = function (direction) {
    var count = this.gallery.length;
    if (count < 2) return;
    this.setGallery(this.gallery, (this.photoIndex + direction + count) % count);
    this.showPhoto();
};


PhotoSwipeViewer.prototype.showPhoto = function () {
    this.panTool.stop();
    if (this.$viewingImg) this.$viewingImg.remove();
    var photo = this.gallery[this.photoIndex];
    var image = this.$viewingImg = _('img.ptswpv-viewing-img').addTo(this.$viewingContainder);
    var item = this.currentPhotoItem = { originImg: image, originFileName: photo.name };
    image.draggable = false;
    image.alt = photo.title || photo.name || '';
    image.style.visibility = 'hidden';
    this.$status.textContent = 'Đang tải ảnh…';
    image.onload = () => {
        if (this.currentPhotoItem !== item || this.state === this.STATE_END) return;
        var frame = this.$frame.getBoundingClientRect();
        var width = image.naturalWidth;
        var height = image.naturalHeight;
        item.originSize = { width, height };
        item.scale = Math.min(1, frame.width / width, frame.height / height);
        width *= item.scale;
        height *= item.scale;
        image.addStyle({
            width: width + 'px', height: height + 'px',
            left: (frame.width - width) / 2 + 'px', top: (frame.height - height) / 2 + 'px',
            visibility: 'visible'
        });
        this.$status.textContent = '';
    };
    image.onerror = () => {
        if (this.currentPhotoItem === item) this.$status.textContent = 'Không tải được ảnh';
    };
    image.src = photo.url;
};


PhotoSwipeViewer.prototype.pickImageElement = function (element, originLink, originFileName) {
    if (typeof element == "string") {
        element = $(element);
    }
    if (!element) return false;
    this.$view.addClass('prepare-show');
    setTimeout(function () {
        this.$view.removeClass('prepare-show');
    }.bind(this), 200)
    this.state = this.STATE_PICKED;



    this.activeZoomInTool();
    var photoItem = {};
    this.photoList.push(photoItem);
    this.currentPhotoItem = photoItem;


    var eBound = element.getBoundingClientRect();
    var initStyle = {
        top: eBound.top + 'px',
        left: eBound.left + 'px',
        width: eBound.right - eBound.left + 'px',
        height: eBound.bottom - eBound.top + 'px'
    };

    photoItem.initStyle = initStyle;

    this.$view.addClass('full');
    if (originLink instanceof Blob) {
        photoItem.originBlob = originLink;
        originFileName = originFileName || originLink.name;
        originLink = URL.createObjectURL(originLink);
    }
    var src = originLink || element.currentSrc || element.src;
    var originImg = (src ? _('img').attr('src', src) : $(element.cloneNode()))
        .attr('style', null)
        .attr('class', null).addTo(this.$renderer);
    originImg.draggable = false;
    if (photoItem.originBlob) {
        var releaseUrl = () => URL.revokeObjectURL(originLink);
        originImg.addEventListener('load', releaseUrl, { once: true });
        originImg.addEventListener('error', releaseUrl, { once: true });
    }
    var sizeRequest = Dom.waitImageLoaded(originImg).then(function () {
        return originImg.getBoundingClientRect();
    });

    photoItem.originImg = originImg;

    photoItem.originFileName = originFileName || '';


    this.$viewingImg = $(element.cloneNode())
        .attr('style', null)
        .attr('class', 'ptswpv-viewing-img')
        .addTo(this.$viewingContainder)
        .addStyle(initStyle);
    this.$viewingImg.draggable = false;
    setTimeout(function () {
        sizeRequest.then(function (originSize) {
            var frameSize = this.$frame.getBoundingClientRect();
            var scale = Math.min(frameSize.width / originSize.width, frameSize.height / originSize.height, 1);
            photoItem.scale = scale;
            photoItem.originSize = originSize;
            var imgViewSize = { width: originSize.width * scale, height: originSize.height * scale };
            var imageViewStyle = {
                width: imgViewSize.width + 'px',
                height: imgViewSize.height + 'px',
                left: (frameSize.width - imgViewSize.width) / 2 + 'px',
                top: (frameSize.height - imgViewSize.height) / 2 + 'px',
            }
            this.$viewingImg.addClass('transition-all')
                .addStyle(imageViewStyle);
            setTimeout(function () {
                originImg.addClass('ptswpv-viewing-img').addStyle(imageViewStyle);
                this.$viewingImg.selfReplace(originImg);
                this.$viewingImg = originImg;
                this.$view.focus();

            }.bind(this), 305);
        }.bind(this))

    }.bind(this), 1)


}

PhotoSwipeViewer.prototype.remove = function () {
    if (this.panTool) this.panTool.stop();
    this.$view.selfRemove();
};

PhotoSwipeViewer.newInstance = function () {
    var instance = new PhotoSwipeViewer();
    instance.getView().addTo(document.body);
    return instance;
};


export default PhotoSwipeViewer;