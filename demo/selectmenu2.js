var items = require("./sampledata/select_list_items.js");
var $ = absol.$;
var _ = absol._;
items.forEach((it, i) => {
    it.value = i;
    // it.desc = absol.string.randomPhrase(56);
    it.lastInGroup = Math.random() < 1 / 10;
    it.disabled = Math.random() < 0.2;
});
_({
    style: {
        height: '500px',
    }
}).addTo(document.body);
_({
    tag: 'selectmenu',
    props: {
        items: items,
        enableSearch: true
    }
}).addTo(document.body);
var item2 = items.map((it, i) => {
    it = Object.assign({}, it);
    it.value = i;
    it.desc = absol.string.randomPhrase(56);
    return it;
});
_({
    tag: 'selectmenu',
    props: {
        items: item2,
        enableSearch: true
    }
}).addTo(document.body);
_({
    tag: 'selectmenu',
    props: {
        items: [],
        enableSearch: true
    }
}).addTo(document.body);
_({
    style: {
        height: '500px',
    }
}).addTo(document.body);