var __ = o => absol._(o).addTo(document.body);
var _ = absol._;

__({
    tag: 'flexiconbutton',
    props: {
        text: "Render 20 tables",
    },
    style: {
        margin: '10px'
    },
    on: {
        click: () => {

            for (var i = 0; i < 20; ++i) {

                draw(null, i);
            }
        }
    }
});


__({
    tag: 'flexiconbutton',
    props: {
        text: "Remove All",
    },
    style: {
        margin: '10px'
    },
    on: {
        click: () => {
            absol.$$('.demo-ctn').forEach(ctn => {
                ctn.remove();
            });
        }
    }
});





function draw(ctn, idx) {
    if (!ctn) {
        ctn = __('div.demo-ctn');
    }
    else {
        ctn.clearChild();
    }
    _({
        tag: 'h3',
        child: { text: 'Table ' + (idx + 1) }
    }).addTo(ctn);
    var gotoButton = _({
        tag: 'flexiconbutton',
        props: {
            text: "Đi đến cột",
            icon: 'span.mdi.mdi-arrow-left-right'
        },
        style: {
            margin: '10px'
        }
    });

    var redrawButton = _({
        tag: 'flexiconbutton',
        props: {
            text: "Redraw",
            icon: 'span.mdi.mdi-refresh'
        },
        style: {
            margin: '10px'
        },
        on: {
            click: () => {
                draw(ctn);
            }
        }
    });

    var blinkBtn = _({
        tag:'flexiconbutton',
        props: {
            text: "Blink",
            icon: 'span.mdi.mdi-brightness-4'
        },
        style: {
            margin: '10px'
        },
        on:{
            click: function () {
                table.addStyle({display: 'none'});
                setTimeout(()=>{
                    table.removeStyle('display');
                }, 400);
            }
        }
    });

    var searchInput = _({
        tag: 'searchtextinput',
        style: {
            margin: '10px'
        }
    });

    var cellText = (txt, attr) => ({innerText: txt, attr: attr || {}, child: { tag: 'span', child: { text: txt } } });
    var data = {
        head: {
            rows: [
                {
                    cells: [
                        cellText('STT', { rowspan: 3 }),
                        cellText("Ten", { rowspan: 3, colspan: 2 }),
                        cellText("Tieu chi da cham", { rowspan: 3 }),
                        cellText('Hoc van 1', { colspan: 2 }),
                        cellText('Hoc van 2', { colspan: 2 }),
                        cellText('Kinh nghiem', { colspan: 2 }),
                        cellText('Kinh nghiem', { colspan: 2 }),
                        cellText('Kinh nghiem', { colspan: 2 }),
                        cellText('Kinh nghiem', { colspan: 2 }),
                        cellText('Kinh nghiem', { colspan: 2 }),
                        cellText('Kinh nghiem', { colspan: 2 }),
                        cellText('Kinh nghiem', { colspan: 2 }),
                        cellText('Kinh nghiem', { colspan: 2 }),
                        cellText('Kinh nghiem', { colspan: 2 })
                    ]
                },
                {
                    cells: [
                        cellText("Do kho"),
                        cellText('Trong so'),
                        cellText("Do kho"),
                        cellText('Trong so'),
                        cellText("Do kho"),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so'),
                        cellText('Trong so')
                    ]
                },
                {
                    cells: [
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),
                        cellText("edit"),

                    ]
                }
            ]
        },
        body: {
            rows: Array(1000).fill().map(() => ({
                cells: [
                    cellText(1),
                    cellText('Bao ve'),
                    cellText('edit'),
                    cellText(Math.random()+''),
                    cellText('0-0'),
                    cellText('0'),
                    cellText('0-0'),
                    cellText('0'), cellText('0-0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                    cellText('0'),
                ]
            }))
        }
    }

    var table = _({
        tag: 'dynamictable',
        style: {
            maxHeight: '80vh'
        },
        props: {
            adapter: {
                fixedCol: 4,
                data: data
            },
            gotoButton: gotoButton
        }
    });
    table.attachSearchInput(searchInput);
    ctn.addStyle('display', 'none');
    setTimeout(() => {
        ctn.addChild([gotoButton, blinkBtn, redrawButton,searchInput, table]);
        setTimeout(()=>{
            ctn.removeStyle('display');

        }, 250);
    }, 100 * Math.random())
}

