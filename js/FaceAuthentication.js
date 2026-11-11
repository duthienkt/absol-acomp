import { _, $, $$ } from '../ACore';
import FaceIdInput, { readVectors } from "./FaceIdInput";
import Fragment from "absol/src/AppPattern/Fragment";
import BrowserDetector from "absol/src/Detector/BrowserDetector";
import { mixClass } from "absol/src/HTML5/OOP";
import Modal from "./Modal";
import MHeaderBar from "./mobile/MHeaderBar";
import MessageDialog from "./MessageDialog";
import FlexiconButton from "./FlexiconButton";
import noop from "absol/src/Code/noop";
import FaceIdEnrollment, { HeadSteadyDetector, SQCapture } from "./FaceIdEnrollment";
import Vec2 from "absol/src/Math/Vec2";
import StepIndicator from "./StepIndicator";
import TIHistory from "./tokenizeiput/TIHistory";
import { canvasToBlobAsync } from "absol/src/HTML5/Image";
import { blobToFile } from "absol/src/Converter/file";
import { randomIdent } from "absol/src/String/stringGenerate";


/**
 * @extends {FaceIdEnrollment}
 * @constructor
 */
function FaceAuthentication(options) {
    this.options = options || {};
    Fragment.call(this);
    this.isMobile = BrowserDetector.isMobile;
    this.options = options || {};
    this.count = 0;
    this.score = 0;
    this.resolve = noop;
    this.steadyDetector = new HeadSteadyDetector();
    this.steadyDetector.requireN = 1;
    this.steadyDetector.maxDistance = 1.5;
    this.ev_steady = this.ev_steady.bind(this);
    this.vectors = null;
    this.image = options.image || null;
    if (this.options.verification)
        this.sqCapture = new SQCapture2(this);

}


mixClass(FaceAuthentication, FaceIdEnrollment);

FaceAuthentication.prototype.headerTitle = "Xác thực Face ID";


FaceAuthentication.prototype.createView = function () {
    this.$main = _({
        class: 'as-face-id-enrollment',
        child: [
            {
                class: 'as-face-id-enrollment-command-ctn',
                child: {
                    class: 'as-face-id-enrollment-command',
                    style: {
                        display: 'none'
                    },
                    child: {
                        text: ''
                    }

                }
            },
            {
                tag: FaceIdInput,
                on: {
                    face: this.ev_face.bind(this)
                }
            },
            {
                class: 'as-face-id-enrollment-step-indicator-ctn',
                child: {
                    tag: StepIndicator,
                    props: {
                        length: 4,
                        idx: -1,
                        labels: [
                            'span.mdi.mdi-camera', 'span.mdi.mdi-cog-outline',
                            'span.mdi.mdi-face-recognition',
                            'span.mdi.mdi-check']
                    }
                }
            },
            {
                class: 'as-face-id-enrollment-description',
                child: {
                    text: ''
                }
            },
            {
                class: 'as-face-id-enrollment-footer'

            }
        ]
    });

    if (this.isMobile) {
        this.createMobileContainer();
    }
    else {
        this.createDesktopContainer();
    }
    this.$command = $('.as-face-id-enrollment-command', this.$main);
    this.$input = $(FaceIdInput.tag, this.$main);
    this.$input.on('cameraloaded', event => {
        if (!event.success) {
            setTimeout(() => {
                this.resolve({ success: false, error: event.error });
            }, 1000);
        }
        else {
            this.$stepIndicator.idx = 1;
            this.viewDescription("Khởi chạy hệ thống nhận diện khuôn mặt");
        }

    });

    this.$input.on('humanjsloaded', event => {
        if (!event.success) {
            setTimeout(() => {
                this.resolve({ success: false, error: event.error });
            }, 1000);
        }
    });

    this.$input.once('result', event => {
        this.$stepIndicator.idx = 2;
        this.viewDescription("Đang nhận dện khuôn mặt của bạn");
        this.viewCommand("Giữ khuôn mặt của bạn ổn định trong khung hình");
    });


    this.$view = this.$container;
    this.$stepIndicator = $('.as-face-id-enrollment-step-indicator-ctn stepindicator', this.$main);
    this.$description = $('.as-face-id-enrollment-description', this.$main);

};


FaceAuthentication.prototype.readVectorsFromOptions = function () {
    var vectors = this.options.vectors;
    if (Array.isArray(vectors)) {
        this.vectors = vectors;
    }
    else if ((typeof vectors === "string") || (vectors instanceof File) || (vectors instanceof Blob)) {
        readVectors(vectors).then(vectors => {
            if (Array.isArray(vectors)) {
                this.vectors = vectors;
            }
            else {
                setTimeout(() => {
                    this.resolve({ success: false, error: "Can not load face id." });
                }, 1000);
            }
        }).catch(e => {
            setTimeout(() => {
                this.resolve({ success: false, error: e });
            }, 1000);
        });
    }
}

FaceAuthentication.prototype.onStart = function () {
    this.readVectorsFromOptions();
    var view = this.getView();
    this.$stepIndicator.idx = 0;
    this.$input.onStart();
    document.body.appendChild(view);
    this.steadyDetector.on('steady', this.ev_steady);
    this.viewDescription("Khởi tạo camera");
};

FaceAuthentication.prototype.onStop = function () {
    FaceIdEnrollment.prototype.onStop.call(this);
    if (this.$canvas) {
        this.$canvas.remove();
        this.$canvas = null;
    }
}

FaceAuthentication.prototype.ev_face = function (event) {
    if (this.sqCapture && !this._takedFirstCam) {
        this._takedFirstCam = true;
        this.sqCapture.takePhoto();
    }

    if (this.sqCapture && (event.face.length > 0) && !this._takedFirstFace) {
        this._takedFirstFace = true;
        this.sqCapture.takePhoto();
    }


    if (event.face.length !== 1) return;

    var face = event.face[0];

    this.steadyDetector.feed(face);

};

FaceAuthentication.prototype.successThreshold = 0.7;
FaceAuthentication.prototype.cloudSuccessThreshold = 0.59;

FaceAuthentication.prototype.auByVectors = function (face) {
    if (!Array.isArray(this.vectors)) return;

    if (this.count > 25) return;
    this.count++;
    var newScore;
    newScore = this.vectors.reduce((ac, cr) => {
        var sc = human.match.similarity(face.embedding, cr);
        return Math.max(ac, sc);
    }, 0)
    if (newScore < 0.3) {
        this.score = 0;

    }
    this.score = Math.max(this.score, newScore);

    if (this.count === 1 && !this._takeMidFace) {
        this._takeMidFace = true;
        if (this.sqCapture) {
            this.sqCapture.takePhoto();
        }
    }
    var sync = [];
    if (this.count >= 20 || (this.score >= this.successThreshold && this.count >= 2)) {
        if (this.sqCapture && !this._takedEndFace) {
            this._takedEndFace = true;
            this.sqCapture.takePhoto();
        }
        this.count = 30;
        this.$input.stopCamera();
        this.$input.stopDetect();
        sync = [new Promise(resolve => setTimeout(resolve, 500))];
        if (this.sqCapture) {
            sync.push(this.sqCapture.exportFile())
        }

        if (this.score >= this.successThreshold) {
            Promise.all(sync).then((res) => {
                var resp = { success: true, score: this.score, by: 'local' };
                if (res[1]) resp.verificationImage = res[1];
                this.$stepIndicator.idx = 3;
                this.resolve(resp);
                this.stop();
            });
        }
        else {
            Promise.all(sync).then((res) => {
                var resp = { success: false, score: this.score };
                if (res[1]) resp.verificationImage = res[1];
                this.resolve(resp);
                this.stop();
            });
        }
    }
};

FaceAuthentication.prototype.auImagePending = 0;

FaceAuthentication.prototype.auByImage = function () {
    if (!this.image) return;
    var now = Date.now();
    if (now - this.auImagePending < 500) return;
    this.auImagePending = Infinity;//stop other process
    var video = this.$input && this.$input.$video;
    if (!video) return;
    var videoWidth = video.videoWidth;
    var videoHeight = video.videoHeight;
    var ratio = Math.min(1, 1024 / Math.max(videoWidth, videoHeight));
    var canvasWidth = Math.ceil(video.videoWidth * ratio);
    var canvasHeight = Math.ceil(video.videoHeight * ratio);
    if (!this.$canvas) {
        this.$canvas = _({
            tag: "canvas",
            style: {
                position: 'fixed',
                left: 0,
                top: 0,
                width: canvasWidth,
                height: canvasHeight,
                opacity: 0,
                visibility: 'hidden',
                zIndex: -100
            },
            props: {
                width: canvasWidth,
                height: canvasHeight
            }
        }).addTo(this.$view);
        this.canvasCtx = this.$canvas.getContext('2d');
    }

    this.canvasCtx.drawImage(video, 0, 0, canvasWidth, canvasHeight);


    canvasToBlobAsync(this.$canvas, 0.3, 'image/jpeg').then(blob => {
        var params;
        if (blob) {
            params = new FormData();
            params.append('verification_file', this.image);
            params.append('input_file', blobToFile(blob, randomIdent(8) + '.jpg'));
            return fetch(atob('aHR0cHM6Ly9hYnNvbGpzLmRldi9saWJzL2Fic29sLWZhY2UtaWQvZmFjZV9pZF92ZXJpZmljYXRpb24ucGhw'), {
                method: 'POST',
                body: params
            }).then(res => res.json()).then(res => {
                var sync;
                if (res && res.status === 'ok' && res.result > this.cloudSuccessThreshold) {
                    this.$input.stopCamera();
                    this.$input.stopDetect();
                    sync = [new Promise(resolve => setTimeout(resolve, 500))];
                    if (this.sqCapture) {
                        sync.push(this.sqCapture.exportFile())
                    }
                    return Promise.all(sync).then((res1) => {
                        var resp = { success: true, score: res.result, by: 'cloud' };
                        if (res1[1]) resp.verificationImage = res1[1];
                        this.$stepIndicator.idx = 3;
                        this.resolve(resp);
                        this.stop();
                    });

                }
            })
        }
        else {
            this.auImagePending = now;
        }

    }, err => {
        console.error(err);
    }).finally(() => {
        this.auImagePending = now
    });
}

FaceAuthentication.prototype.ev_steady = function (event) {
    var face = event.face;
    if (this.state === "RUNNING")
        this.auByImage();
    if (this.state === "RUNNING")
        this.auByVectors(face);

};


export function openFaceIdAuthenticationDialog(options) {
    //   {
    //     return Promise.resolve({success: true});//not support android
    // }
    var dialog = new FaceAuthentication(options);
    return dialog.startForResult();
}


export default FaceAuthentication;

/**
 * @extends {SQCapture}
 * @constructor
 */
function SQCapture2() {
    SQCapture.apply(this, arguments);
}

mixClass(SQCapture2, SQCapture);

SQCapture2.prototype.size = 256;
SQCapture2.prototype.row = 2;
SQCapture2.prototype.col = 2;
