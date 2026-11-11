
var focusTime = 0;
window.onfocus = () => {
    focusTime = new Date().getTime();
};





function timeText() {
    var now = new Date();
    var res = '';
    if (now.getTime() - focusTime < 120) {
        res += 'FocusEvent - '
    }
    res +=  [absol.int.integerZeroPadding(now.getHours(), 2), absol.int.integerZeroPadding(now.getMinutes(), 2), absol.int.integerZeroPadding(now.getSeconds(), 2)].join(':');
    return res;
}

function initMap() {
    var _ = absol._;
    var $ = absol.$;
    var dict = {};
    var count = 0;
    var map = _({
        tag: 'locationpicker',
        class: "as-test-picker",
        on: {
            error: err => {
                var elt = dict[err.id];
                if (elt) {
                    elt.lastChild.data += '\n => ' + err.message;
                }
                else
                    _({
                        tag: 'div',
                        class: 'error-text',
                        child: { text: err.message }
                    }).addTo(document.body)
            },
            requestlocation: event => {
                console.log(event.id)
                var id = event.id;
                var idx = ++count;
                var elt = _({
                    tag: 'div',
                    class: 'info-text',
                    child: [
                        {
                            text: `[${timeText()}](${idx}) Lấy tọa độ `
                        },
                        {
                            text: ""
                        }
                    ]
                }).addTo(document.body);
                dict[id] = elt;
            },
            location: event => {
                var elt = dict[event.id];
                if (!elt) return;
                elt.lastChild.data += '\n =>[' + timeText() + '] (' + [event.location.latitude, event.location.longitude].join(', ') + ') sai số ' + event.location.accuracy.toFixed(1) + 'm';
            },
            location_now: event => {
                var now = new Date();
                var time = timeText();
                nowView.firstChild.data = 'Tọa độ(real-time):\n[' + time + ']\n (' + [event.location.latitude, event.location.longitude].join(', ') + ') sai số ' + event.location.accuracy.toFixed(1) + 'm';
            }
        }
    }).addTo(document.body);
    map.selectMyLocation();
    var info = absol.BrowserDetector;
    var infoText = '';
    if (info.device) infoText = `Thiết bị: ${info.device.type}\n`;
    if (info.browser) infoText += `Trình duyệt: ${info.browser.type} phiên bản ${info.browser.version || 'không rõ'}\n`;
    if (info.os) infoText += `OS: ${info.os.type} phiên bản ${info.os.version || 'không rõ'}\n`;
    var infoView = _({
        tag: 'pre',
        class: 'info-text',
        child: { text: infoText }
    });
    absol.$(document.body).addChildAfter(infoView, map);
    var nowView = _({
        tag: 'pre',
        class: 'info-text',
        child: { text: '' }
    });
    absol.$(document.body).addChildAfter(nowView, infoView);

    setTimeout(() => {
        map.selectMyLocation();
    }, 5000);

};
window.initMap = initMap;