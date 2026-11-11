
// Chuyển đổi các phần HTML sang dạng __(htmlcode)

var __ = o => absol._(o).addTo(document.body);
var _ = absol._;
var $ = absol.$;



__(`<h3>Time24Picker</h3>`);
__(
    {
        tag: 'chrometime24picker',
        props: {}
    }
);


__(`<h3>TimeInput</h3>`);
__(`<div class="input-demo"></div>`);

var isTouchDevice = 'ontouchstart' in window ||
    window.DocumentTouch && document instanceof window.DocumentTouch ||
    navigator.maxTouchPoints > 0 ||
    window.navigator.msMaxTouchPoints > 0;

var inputDemoDiv = $('.input-demo');
__({
    tag: 'timeinput',
    style: {
        // fontSize: isTouchDevice ? '4vw' : '14px'//default 14px, optional
    },
    props: {
        dayOffset: new Date(),//now, dayOffset can be Date or Number
        // dayOffset: 1000 * 60 * ( 5* 60 + 59) => 5h59
        // hour: 20, or set hour and minute
        // minute:59
        notNull: false
    },
    on: {
        change: function () {
            absol.require('snackbar').show(this.hour + ":" + this.minute + '=>' + this.dayOffset);
        }
    }
}).addTo(inputDemoDiv);
__({
    tag: 'timeinput',
    style: {
        width: '15em'
        // fontSize: isTouchDevice ? '4vw' : '14px'//default 14px, optional
    },
    props: {
        dayOffset: new Date(),//now, dayOffset can be Date or Number
        // dayOffset: 1000 * 60 * ( 5* 60 + 59) => 5h59
        // hour: 20, or set hour and minute
        // minute:59,
        format: 'HH giờ mm phút'
    },
    on: {
        change: function () {
            absol.require('snackbar').show(this.hour + ":" + this.minute + '=>' + this.dayOffset);
        }
    }
}).addTo(inputDemoDiv);
__({
    tag: 'timeinput',
    style: {
        width: '15em'
        // fontSize: isTouchDevice ? '4vw' : '14px'//default 14px, optional
    },
    props: {
        dayOffset: new Date(),//now, dayOffset can be Date or Number
        // dayOffset: 1000 * 60 * ( 5* 60 + 59) => 5h59
        // hour: 20, or set hour and minute
        // minute:59,
        format: 'HH giờ mm phút',
        notNull: true
    },
    on: {
        change: function () {
            absol.require('snackbar').show(this.hour + ":" + this.minute + '=>' + this.dayOffset);
        }
    }
}).addTo(inputDemoDiv);
__({
    tag: 'timeinput',
    style: {
        width: '15em'
        // fontSize: isTouchDevice ? '4vw' : '14px'//default 14px, optional
    },
    props: {
        dayOffset: new Date(),//now, dayOffset can be Date or Number
        // dayOffset: 1000 * 60 * ( 5* 60 + 59) => 5h59
        // hour: 20, or set hour and minute
        // minute:59,
        format: 'hh : mm a',
        notNull: true

    },
    on: {
        change: function () {
            absol.require('snackbar').show(this.hour + ":" + this.minute + '=>' + this.dayOffset);
        }
    }
}).addTo(inputDemoDiv);
__({
    tag: 'timeinput',
    style: {
        // fontSize: isTouchDevice ? '4vw' : '14px'//default 14px, optional
    },
    props: {
        // dayOffset: new Date(),//now, dayOffset can be Date or Number
        // dayOffset: 1000 * 60 * ( 5* 60 + 59) => 5h59
        // hour: 20, or set hour and minute
        // minute:59
        dayOffset: null,
        disabled: true
    },
    on: {
        change: function () {
            absol.require('snackbar').show(this.hour + ":" + this.minute + '=>' + this.dayOffset);

        }
    }
}).addTo(inputDemoDiv);


__(`<h3>TimeInput(min)</h3>`);
var start = {
    tag: 'timeinput',
    props: {
        format: 'HH:mm',
        value: new Date(2021, 8, 9, 11, 30, 0),
        min: 1000* (3600* 3 + 60 *8)
    },
    on: {
        change: function () {}
    }
};
__(start);


__(`<h3>Time24Input</h3>`);
__(`<div><label>Thời gian bắt đầu </label><input type="timeinput"/> <label> Thời gian kết thúc </label> <input type="time24input"/></div>`);
var startTimeInput =__( {
    tag: 'timeinput',
    props: {
        format: 'HH:mm',
        value: new Date(2021, 8, 9, 11, 30, 0),
        notNull: false
    },
    on: {
        change: function () {
            endTimeInput.dayOffset = this.dayOffset;
        }
    }
});
var endTimeInput = __({
    tag: 'time24input',
    props: {
        // format:'HH:mm',
        value: 0
    }
});
$('input[type="timeinput"]').selfReplace((startTimeInput));
$('input[type="time24input"]').selfReplace((endTimeInput));


__(`<h2>TimeRange24Input</h2>`);
function update(i, o) {
    o.innerHTML = ' dayOffset: ' + i.dayOffset + ' - duration:' + i.duration;
}

var i0 = __({
    tag: 'timerange24input',
    style:{ width: '100%' },
    props: {
        dayOffset: new Date().getTime(),
        duration: 3600 * 1000 * 2.5,
        disabled: true
    },
    on: {
        change: function () { update(i0, o0); }
    }
});
var o0 = __('<span></span>');

update(i0, o0);
__('br');
__('br');

var i1 = __({
    tag: 'timerange24input',
    props: {
        value: null,
        gmt: true,
        notNull: true
    },
    on: {
        change: function () { update(i1, o1); }
    }
});
var o1 = __('<span></span>');

update(i1, o1);
__('br');
__('br');
__('br');

var i2 = __({
    tag: 'timerange24input',
    props: {
        dayOffset: 0,
        duration: null,
        notNull: false
    },
    on: {
        change: function () { update(i2, o2); }
    }
});
var o2 = __('<span> 0 null</span>');

update(i2, o2);
__('br');
__('br');

var i3 = __({
    tag: 'timerange24input',
    props: {
        dayOffset: null,
        duration: 0,
        notNull: false
    },
    on: {
        change: function () { update(i3, o3); }
    }
});
var o3 = __('<span> null 0</span>');

update(i3, o3);
__('br');
__('br');

var i4 = __({
    tag: 'timerange24input',
    props: {
        dayOffset: null,
        duration: null,
        notNull: false
    },
    on: {
        change: function () { update(i4, o4); }
    }
});
var o4 = __('<span> null null</span>');
update(i4, o4);

__(`<h4>Test</h4>`);
var i5 = __({
    tag: 'timerange24input',
    props:{
        gmt: true,
        value: {dayOffset: 57705000, duration: 80750000}
    },
    on:{
        change: function () { update(i5, o5); }
    }
});

var o5 = __('<span></span>');
update(i5, o5);

var testTO = -1;
var testcase = 0;

function test(){
    testcase++;
    var dayOffset = Math.floor(Math.random()  * 3600 * 24)* 1000 - 7 * 3600 * 1000;
    var duration = Math.floor(Math.random()  * 3600 * 24)* 1000;
    var inValue = {dayOffset, duration};
    i5.value = inValue;
    testBtn.text = "TESTING :" + testcase;
    var inputs = absol.$$('input', i5);
    var text = inputs[0].value +' - ' + inputs[1].value;
    text = text.trim();
    var expText = absol.datetime.formatTimeRange24(inValue, {gmt: true, nextDayText: "Next day", paddingZeroHour: true}).trim();
    update(i5, o5);
    var outValue = i5.value;
    var ok = inValue.dayOffset === outValue.dayOffset && inValue.duration === outValue.duration;




    console.assert(ok,'in' , inValue , 'out', outValue);
    ok = ok  && (text === expText);
    console.assert(ok, inValue, 'expected: ' ,expText, 'view: ',text);
    if (!ok) return;
    if (testcase > 10000) return;
    testTO = setTimeout(()=>{
        test();
    }, 20)
}
__('br');
__('br');
var testBtn = __({
    tag:'flexiconbutton',
    style:{width: '200px'},
    props:{
        text:"START TEST"
    },
    on:{
        click: function () {
            testcase = 0;
            clearTimeout(testTO);
            test();
        }
    }
});