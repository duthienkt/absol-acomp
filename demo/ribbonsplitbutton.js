var $ = absol.$;
var _ = absol._;
var menuItems = [
    {
        style: {
            fontWeight: 'bold',
            paddingLeft: '10px'
        },
        child: { tag: 'span', child: { text: 'Upload Picture From' } }
    },
    { text: "Dropbox", icon: 'span.mdi.mdi-dropbox' },
    { text: "Microsoft Onedrive", icon: 'span.mdi.mdi-microsoft-onedrive' },
    { text: "Google Drive", icon: 'span.mdi.mdi-google-drive' },
    '-------',
    {
        icon: 'span.mdi.mdi-desktop-classic',
        text: 'Your computer'
    }
];
var button0 = _({
    tag: 'ribbonbutton',
    style: {
        marginLeft: '20px'
    },
    props: {
        text: 'Upload Picture',
        icon: 'span.mdi.mdi-file-image-outline',
        items: menuItems
    },
    on: {
        select: function (event) {
            //select a item in menu
            console.log(event.item);
        }
    }
}).addTo($('#demo0'));

var button9 = _({
    tag: 'ribbonbutton',
    class: 'as-big',
    style: {
        marginLeft: '20px',
    },
    props: {
        text: 'Dictate Text',
        icon: 'span.mdi.mdi-microphone-outline',
        items: [
            { text: "Dicate Text", icon: 'span.mdi.mdi-microphone-outline' },
            '-------',
            {
                icon: 'span.mdi.mdi-google-translate',
                text: 'Google Translator'
            },
            {
                icon: 'span.mdi.mdi-translate',
                text: 'Bing Translator'
            }
        ]
    },
    on: {
        select: function (event) {
            //select a item in menu
            console.log(event.item);
            var item = event.item;
            this.text = item.text;
            this.icon = item.icon;
        },
        press: function (event) {
            //click on primary button
            console.log(event.item);
        }
    }
}).addTo($('#demo0'));


var button01 = _({
    tag: 'ribbonbutton',
    style: {
        marginLeft: '20px'
    },
    props: {
        text: 'Upload Picture',
        items: menuItems
    },
    on: {
        select: function (event) {
            //select a item in menu
            console.log(event.item);
        }
    }
}).addTo($('#demo0'));

var button02 = _({
    tag: 'ribbonbutton',
    class: 'as-big',
    style: {
        marginLeft: '20px'
    },
    props: {
        text: 'Upload Picture',
        icon: '<img src="https://absol.cf/vivid_exticons/flac.svg">',
        items: menuItems
    },
    on: {
        select: function (event) {
            //select a item in menu
            console.log(event.item);
        }
    }
}).addTo($('#demo0'));
var button03 = _({
    tag: 'ribbonbutton',
    class: 'as-big',
    style: {
        marginLeft: '20px'
    },
    props: {
        text: 'Upload Picture',
        icon: '<img src="https://absol.cf/vivid_exticons/flac.svg">',
    },
    on: {
        select: function (event) {
            //select a item in menu
            console.log(event.item);
        }
    }
}).addTo($('#demo0'));

var button04 = _({
    tag: 'ribbonbutton',
    class: ['as-appearance-button'],
    style: {
        marginLeft: '20px'
    },
    props: {
        text: 'Upload Picture',
        icon: 'span.mdi.mdi-file-image-outline',
        items: menuItems
    },
    on: {
        select: function (event) {
            //select a item in menu
            console.log(event.item);
        }
    }
}).addTo($('#demo0'));

var button05 = _({
    tag: 'ribbonbutton',
    class: ['as-appearance-button'],
    style: {
        marginLeft: '20px'
    },
    props: {
        text: 'Upload Picture',
        items: menuItems
    },
    on: {
        select: function (event) {
            //select a item in menu
            console.log(event.item);
        }
    }
}).addTo($('#demo0'));

var button1 = _({
    tag: 'ribbonsplitbutton',
    props: {
        text: 'Dictate',
        icon: 'span.mdi.mdi-microphone-outline'
    }
});

var button2 = _({
    tag: 'ribbonsplitbutton',
    style: {
        marginLeft: '20px'
    },
    props: {
        text: 'Upload Picture',
        icon: 'span.mdi.mdi-file-image-outline',
        items: [
            {
                style: {
                    fontWeight: 'bold',
                    paddingLeft: '10px'
                },
                child: { tag: 'span', child: { text: 'Upload Picture From' } }
            },
            { text: "Dropbox", icon: 'span.mdi.mdi-dropbox' },
            { text: "Microsoft Onedrive", icon: 'span.mdi.mdi-microsoft-onedrive' },
            { text: "Google Drive", icon: 'span.mdi.mdi-google-drive' },
            '-------',
            {
                icon: 'span.mdi.mdi-desktop-classic',
                text: 'Your computer'
            }
        ]
    },
    on: {
        select: function (event) {
            //select a item in menu
            console.log(event.item);
        },
        press: function (event) {
            //click on primary button
            console.log(event.item);
        }
    }
});
var button3 = _({
    tag: 'ribbonsplitbutton',
    style: {
        marginLeft: '20px',
        width: '200px'
    },
    props: {
        text: 'Dictate',
        icon: 'span.mdi.mdi-microphone-outline',
        items: [
            { text: "Dicate", icon: 'span.mdi.mdi-microphone-outline' },
            '-------',
            {
                icon: 'span.mdi.mdi-google-translate',
                text: 'Google Translator'
            },
            {
                icon: 'span.mdi.mdi-translate',
                text: 'Bing Translator'
            }
        ]
    },
    on: {
        select: function (event) {
            //select a item in menu
            console.log(event.item);
            var item = event.item;
            this.text = item.text;
            this.icon = item.icon;
        },
        press: function (event) {
            //click on primary button
            console.log(event.item);
        }
    }
});

var button4 = _({
    tag: 'ribbonsplitbutton',
    class: 'as-big',
    style: {
        marginLeft: '20px',
    },
    props: {
        text: 'Dictate Text',
        icon: 'span.mdi.mdi-microphone-outline',
        items: [
            { text: "Dicate Text", icon: 'span.mdi.mdi-microphone-outline' },
            '-------',
            {
                icon: 'span.mdi.mdi-google-translate',
                text: 'Google Translator'
            },
            {
                icon: 'span.mdi.mdi-translate',
                text: 'Bing Translator'
            }
        ]
    },
    on: {
        select: function (event) {
            //select a item in menu
            console.log(event.item);
            var item = event.item;
            this.text = item.text;
            this.icon = item.icon;
        },
        press: function (event) {
            //click on primary button
            console.log(event.item);
        }
    }
});
var button5 = _({
    tag: 'ribbonsplitbutton',
    class: 'as-big',
    style: {
        marginLeft: '20px',
    },
    props: {
        text: 'Dictate Text',
        icon: '<img src="https://absol.cf/vivid_exticons/flac.svg">',
        items: [
            { text: "Dicate Text", icon: 'span.mdi.mdi-microphone-outline' },
            '-------',
            {
                icon: 'span.mdi.mdi-google-translate',
                text: 'Google Translator'
            },
            {
                icon: 'span.mdi.mdi-translate',
                text: 'Bing Translator'
            }
        ]
    },
    on: {
        select: function (event) {
            //select a item in menu
            console.log(event.item);
            var item = event.item;
            this.text = item.text;
            this.icon = item.icon;
        },
        press: function (event) {
            //click on primary button
            console.log(event.item);
        }
    }
});



var demo1Div = $('#demo1');
demo1Div.addChild(button1)
    .addChild(button2)
    .addChild(button3)
    .addChild(button4)
    .addChild(button5);

// Icon-only buttons in normal and big layouts.
['ribbonbutton', 'ribbonsplitbutton'].forEach(function (tag) {
    var container = $(tag === 'ribbonbutton' ? '#demo0' : '#demo1');
    _({ tag: 'h3', child: { text: 'Icon only (normal / big)' } }).addTo(container);
    [false, true].forEach(function (big) {
        _({
            tag: tag,
            class: big ? ['as-big'] : [],
            style: { marginLeft: '20px' },
            attr: { 'aria-label': 'Upload Picture', title: 'Upload Picture' },
            props: {
                text: '',
                icon: 'span.mdi.mdi-file-image-outline',
                items: menuItems
            },
            on: {
                select: function (event) {
                    console.log(event.item);
                },
                press: function (event) {
                    console.log('Upload Picture', event);
                }
            }
        }).addTo(container);
    });
});

_({ tag: 'h3', child: { text: 'RibbonSplitButton variants' } }).addTo(demo1Div);
var variantDemo = _({
    style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
        alignItems: 'flex-start'
    }
}).addTo(demo1Div);

['v0', 'primary', 'secondary', 'tertiary', 'danger', 'light', 'link'].forEach(function (variant) {
    var group = _({
        style: { display: 'grid', gap: '10px', justifyItems: 'start' },
        child: { tag: 'strong', child: { text: variant } }
    }).addTo(variantDemo);

    [false, true].forEach(function (big) {
        _({
            tag: 'ribbonsplitbutton',
            class: big ? ['as-big'] : [],
            style: { variant: variant },
            props: {
                text: 'Upload Picture',
                icon: 'span.mdi.mdi-file-image-outline',
                items: menuItems
            },
            on: {
                press: function (event) {
                    console.log(variant, 'press', event.item);
                },
                select: function (event) {
                    console.log(variant, 'select', event.item);
                }
            }
        }).addTo(group);
    });
});

_('<h2>SelectRibbonMenu</h2>').addTo(document.body);

var menu_5 = _({
    tag:'selectribbonmenu',
    props:{
        items:[
            {text:'item 1', value: 1},
            {text: 'item 2', value: 2}
        ]
    },
    on:{
        change: function (){
            console.log(this.value);
        }
    }
}).addTo(document.body);
