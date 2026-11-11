function render(o) {
    return absol._(o).addTo(document.body);
}

function delay(ms){
    return new Promise(resolve => setTimeout(resolve, ms));
}

var __ = render;
var cnctitem = require('./sample_data/sample_22_10.js');
console.log(cnctitem);

var mn = __({
    tag:'multichecktreemenu',
    props:{
        items:cnctitem,
        leafOnly: true
    },
    on:{
        change: function () {
            console.log('change', this.values);
        }
    }
});

return;



var items = require('https://absol.cf/libs/absol-acomp/demo/sample_data/multichecktreemenuitems1.js');

var dict = {};

function visit(it) {
    if (it.isLeaf && it.value <= 0) console.log(it)
    if (dict[it.value]) {
        console.log('duplicate value: ' + it.value, it);
    }
    else {
        dict[it.value] = it;
    }
    if (it.items) it.items.forEach(visit);
}

items.forEach(visit);

console.log(dict)

async function testIsSelectableWidthNoSelect() {
    __('<h2>Test isSelectable with noSelect</h2>');

    var div = __({ tag: 'div', style: { display: 'block', height: '300px' } });
    var _ = o=> absol._(o).addTo(div);

    function step(){
        var testItems = absol.copyJSVariable(items);
        div.clearChild();
        var noSelectValues = [];

        function visit(it) {
            if (it.isLeaf) {
                if (Math.random() < 0.05) {
                    it.noSelect = true;
                    noSelectValues.push(it.value);
                }
            }
            else if (it.items) {
                it.items.forEach(visit);
            }
        }


        testItems.forEach(visit);

        var menu = _({
            tag: 'multichecktreemenu',
            style: {
                size: 'regular'
            },
            props: {
                items: testItems,
                enableSearch: true,
                values: noSelectValues.slice(),
                leafOnly: true
            }
        });
        _('br');
        _({
            tag: 'span',
            child: { text: 'NoSelect:[ ' + noSelectValues.join(', ') + ' ]' }
        });
        _('br');
        _({
            tag: 'span',
            child: { text: 'ListValue: [ ' + menu.$checkTreeBox.values.join(', ') + ' ]' }
        });
        _('br');
        _({
            tag: 'span',
            child: { text: 'Values: [ ' + menu.values.join(', ') + ' ]' }
        });
        var passed = absol.array.arrayCompare(menu.values, noSelectValues);
        _('br');
        _('<span>Test: </span>');
        _({
            tag: 'strong',
            style: {
                color: passed ? 'green' : 'red'
            },
            child: { text:  (passed ? 'PASSED' : 'FAILED') }
        });
        var data = {
            items: testItems,
            values: noSelectValues
        };
        if (!passed) {
            localStorage.setItem('FAIL_test', JSON.stringify(data));
        }
        return passed;
    }

    for (var i =0; i < 1000; i++) {
        if (!step()) break;
        await delay(50);
    }



}

testIsSelectableWidthNoSelect();

/*********** check invalid value in a bug, but not detected the reason  ******************/
__("<h2>Check bug</h2>");
var mn = render({
    tag: 'multichecktreemenu',
    props: {
        leafOnly: true,
        values: [-100072, -100073, -100074, -100075, -100085, -10,
            -100086, -100087, -100088, -100089, -100090, -55, -100091,
            -100092, -100093, -100094, -46, -100095, -100096, -41,
            -100097, -100098, -39, -100099, -100037, -100034, -100000],
        items: items, enableSearch: true
    },
    on: {
        change: function () {
            var values = mn.values;
            if (values.some(x => x < 0)) {
                console.log('has negative value');
            }
            console.log(values);
        }
    }
});


// return;

render('<h2>Basic (auto: desktop/mobile)</h2>');

var menuE = render({
    tag: 'multichecktreemenu',
    style: { width: '350px', size: 'regular' },
    props: {
        values: [],
        enableSearch: true
    },
    on: {
        change: function () {
            absol.require('snackbar').show(JSON.stringify(this.values))
        }
    }
});

var menu = render({
    tag: 'multichecktreemenu',
    style: { width: '250px', height: '100px' },
    class: 'as-border-none',
    props: {
        values: [-100072, -100073, -100074, -100075, -100085, -10,
            -100086, -100087, -100088, -100089, -100090, -55, -100091,
            -100092, -100093, -100094, -46, -100095, -100096, -41,
            -100097, -100098, -39, -100099, -100037, -100034, -100000],
        readOnly: true,
        enableSearch: true
    },
    on: {
        change: function () {
            absol.require('snackbar').show(JSON.stringify(this.values))
        }
    }
});
render('br');
var menu1 = render({
    tag: 'multicheckmenu',
    props: {
        values: [-100037, -100034, -100000],
        enableSearch: true
    },
    on: {
        change: function () {
            absol.require('snackbar').show(JSON.stringify(this.values))
        }
    }
});
render('br');
var testBtn = render({
    tag: 'flexiconbutton',
    props: {
        text: 'Test change value',
        enableSearch: true

    },
    on: {
        click: function () {
            menu.values = [-100072, -100073, -100074];
        }
    }
});
absol.remoteNodeRequireAsync('./sampledata/com_tree.js').then((items) => {
    menu.items = items;
    menu1.items = items;
});

render({
    tag: 'a',
    props: { href: './sampledata/com_tree.js', target: '__blank' },
    child: { text: 'view items' }
});
render('.break-page');


(function () {
    // return;
    render('<h2>leafOnly = true</h2>');
    var menu = render({
        tag: 'multichecktreemenu',
        props: {
            values: ['duthien1', -100010],
            leafOnly: true,
            initOpened: 3,
            enableSearch: true

        },
        on: {
            change: function () {
                absol.require('snackbar').show(JSON.stringify(this.values))
            }
        }
    });
    var testBtn = render({
        tag: 'flexiconbutton',
        props: {
            text: 'Test change value',
            enableSearch: true

        },
        on: {
            click: function () {
                menu.values = [-100072, -100073, -100074];
            }
        }
    });
    absol.remoteNodeRequireAsync('./sampledata/com_tree.js').then((items) => {
        items.forEach(function visit(item) {
            if (item.icon.class.indexOf("mdi-account") >= 0) {
                item.isLeaf = true;
            }
            if (item.items) item.items.forEach(visit);
        });
        items.push({
            icon: 'span.mdi.mdi-folder',
            text: 'Bộ phận kế toán',
            value: 'bpkt',
            items: [
                {
                    icon: 'span.mdi.mdi-folder',
                    text: 'Phòng kế toán 1',
                    value: 'pkt1'
                },
                {
                    icon: 'span.mdi.mdi-folder',
                    text: 'Phòng kế toán 2',
                    value: 'pkt2',
                    items: [{
                        text: 'admin',
                        value: 'adm',
                        isLeaf: true,
                        noSelect: true
                    }]
                },
                {
                    icon: 'span.mdi.mdi-folder',
                    text: 'Phòng kế toán 3',
                    value: 'pkt3',
                    items: [{
                        text: 'Nguyễn Văn B',
                        value: 'nvb',
                        isLeaf: true
                    },
                        {
                            text: 'admin1',
                            value: 'adm1',
                            isLeaf: true,
                            noSelect: true
                        }]
                }
            ]
        });
        menu.items = items;


        items_url.href = URL.createObjectURL(new Blob(['var items = ' + absol.generateJSVariable(items)], { type: 'text/plain;charset=utf-8;' }))
    });

    var items_url = render({
        tag: 'a',
        props: { target: '__blank' },
        child: { text: 'view items' }
    });
    render('.break-page');

})();

(function () {
    // return;
    render('<h2>noSelect</h2>');
    var menu = render({
        tag: 'multichecktreemenu',
        props: {
            values: [-100037, -100034, -100000],
            enableSearch: true
        },
        on: {
            change: function () {
                absol.require('snackbar').show(JSON.stringify(this.values))
            }
        }
    });
    absol.remoteNodeRequireAsync('./sampledata/com_tree_no_select.js').then((items) => {
        menu.items = items;
    });

    render({
        tag: 'a',
        props: { href: './sampledata/com_tree_no_select.js', target: '__blank' },
        child: { text: 'view items' }
    });
    render('.break-page');
})();

// return;
render('<h2>leafOnly = true, noSelect</h2>');
var menu = render({
    tag: 'multichecktreemenu',
    props: {
        values: ['duthien1', -100010],
        leafOnly: true,
        enableSearch: true
    },
    on: {
        change: function () {
            absol.require('snackbar').show(JSON.stringify(this.values))
        }
    }
});
absol.remoteNodeRequireAsync('./sampledata/com_tree_no_select.js').then((items) => {
    items.forEach(function visit(item) {
        if (item.icon.class.indexOf("mdi-account") >= 0) {
            item.isLeaf = true;
        }
        if (item.items) item.items.forEach(visit);
        if (item.value === 29) item.noSelect = true;
    });
    menu.items = items;

    items_url.href = URL.createObjectURL(new Blob(['var items = ' + absol.generateJSVariable(items)], { type: 'text/plain;charset=utf-8;' }))
});

var items_url = render({
    tag: 'a',
    props: { target: '__blank' },
    child: { text: 'view items' }
});
render('.break-page');
