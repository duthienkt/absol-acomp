
var $ = absol.$;
var _ = absol._;
var __ = o=> _(o).addTo(document.body);

var demo1 = $('#demo-a');
var data = demo1.innerHTML;
demo1.addStyle('display', 'none');

var editor = __({
    tag:'ckplaceholder',
    props:{
        data: data,
        readOnly:true
    }
});

var btn = __({
    tag:'flexiconbutton',
    props:{
        text:'paste'
    },
on: {
        click: function(){
            var t = absol.$.parseAllTableInClipboard();
            t.then(result => {
                console.log(result);

                var text= absol.generateJSVariable(result);
                preview.textContent = text;
            });
        }
}
});


var preview = __({
    tag:'pre',
    style:{
        overflow: 'auto',
        width: '90vw',
    }
});



