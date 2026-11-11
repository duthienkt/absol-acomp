var exampeTreeParam = {
    tag: 'exptree',
    props: {
        level: 0,
        name: 'HTML5',
        desc: 'node_modules/absol',
        extSrc: 'https://absol.cf/exticons/extra/' + 'folder' + '.svg',
        title: 'node_modules/absol/src',
        status: 'open'
    },
    child: [
        {
            tag: 'exptree',
            props: {
                name: 'Dom.js',
                // extSrc: 'https://absol.cf/exticons/vivid/' + 'js' + '.svg'
                icon: {
                    tag: 'img',
                    attr: {
                        src: '//absol.cf/exticons/other/events.svg'
                    }
                }
            }
        },
        {
            tag: 'exptree',
            props: {
                name: 'EventEmitter.js',
                extSrc: 'https://absol.cf/exticons/vivid/' + 'js' + '.svg',
            }
        },
        {
            tag: 'exptree',

            props: {
                name: 'Color',
                extSrc: 'https://absol.cf/exticons/extra/' + 'folder' + '.svg',
                status: 'open'
            },
            child: [{
                tag: 'exptree',
                props: {
                    name: 'RGB.js',
                    extSrc: 'https://absol.cf/exticons/vivid/' + 'js' + '.svg',
                    status: 'modified'
                }
            },
                {
                    tag: 'exptree',
                    props: {
                        name: 'HSL.js',
                        status: 'removable',
                        icon: 'span.mdi.mdi-function'
                    }
                }]
        }
    ]
};

var exampeTreeParam1 = {
    tag: 'cxexptree',
    on:{
      checkboxchange: function (){
          console.log(this);
      }
    },
    props: {
        level: 0,
        name: 'HTML5',
        desc: 'node_modules/absol',
        extSrc: 'https://absol.cf/exticons/extra/' + 'folder' + '.svg',
        title: 'node_modules/absol/src',
        status: 'open'
    },
    child: [
        {
            tag: 'cxexptree',
            props: {
                name: 'Dom.js',
                // extSrc: 'https://absol.cf/exticons/vivid/' + 'js' + '.svg'
                icon: {
                    tag: 'img',
                    attr: {
                        src: '//absol.cf/exticons/other/events.svg'
                    }
                }
            }
        },
        {
            tag: 'cxexptree',
            props: {
                name: 'EventEmitter.js',
                extSrc: 'https://absol.cf/exticons/vivid/' + 'js' + '.svg',
            }
        },
        {
            tag: 'cxexptree',

            props: {
                name: 'Color',
                extSrc: 'https://absol.cf/exticons/extra/' + 'folder' + '.svg',
                status: 'open'
            },
            child: [{
                tag: 'cxexptree',
                props: {
                    name: 'RGB.js',
                    extSrc: 'https://absol.cf/exticons/vivid/' + 'js' + '.svg',
                    status: 'modified'
                }
            },
                {
                    tag: 'cxexptree',
                    props: {
                        name: 'HSL.js',
                        status: 'removable',
                        icon: 'span.mdi.mdi-function'
                    }
                }]
        }
    ]
};
var x = absol._(exampeTreeParam).addTo(absol.$('#exp-node-demo-light'));


var y = x.accessByPath(['Dom.js']);
if (y) y.active = true;
absol._(exampeTreeParam).addClass('dark').addTo(absol.$('#exp-node-demo-dark'));
var lastActive = absol.$('expnode.as-active');
if (lastActive) lastActive.parentElement;
absol.$('exptree', false, function (expElt) {
    expElt.on('press', function (event) {
        if (lastActive) lastActive.active = false;
        lastActive = this;
        this.active = true;
        absol.require('snackbar').show(this.getPath().join('/'));
    })
        .on('pressremove', function (event) {
            absol.require('snackbar').show("press remove " + this.getPath().join('/'));
        })
        .on('statuschange', function () {
            absol.require('snackbar').show(this.getPath().join('/') + ' ' + this.status);
            console.log();
        })
});

var group = absol._({
    tag: 'expgroup',
    style: {
        fontSize: '14px'
    },
    child: [
        exampeTreeParam
    ]
}).addTo(document.body);

var zInput = absol._('searchtextinput').addTo(document.body);
var group2 = absol._({
    tag: 'expgroup',
    style: {
        fontSize: '14px'
    },
    child: [
        exampeTreeParam1
    ]
}).addTo(document.body);

var sc = new absol.ExpSearcher(group2, {inputElt: zInput});
