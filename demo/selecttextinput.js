var _ = absol._;
var $ = absol.$;
var container = $('#examples');

/////////////////////////////////////////////
var basicInput = _({
    tag: 'selecttextinput',
    style:{
      size:'regular'
    },
    props: {
        items: ['Hà Nội', 'Đà Nẵng', 'TP. Hồ Chí Minh'],
        value: 'Đà Nẵng',
        // readOnly: true,
        // outputMode: 'borderless',
        // disabled: true,
    }
});
/////////////////////////////////////////////

_({
    tag: 'label',
    attr: { for: 'select-text-input-basic' },
    child: { text: 'Basic example' }
}).addTo(container);

basicInput.addTo(container);
basicInput.$input.attr('id', 'select-text-input-basic');

var items = ['Hà Nội', 'Đà Nẵng', 'TP. Hồ Chí Minh'];
var examples = [
    { label: 'size: "v0"', style: { size: 'v0' } },
    { label: 'size: "tiny"', style: { size: 'tiny' } },
    { label: 'size: "small"', style: { size: 'small' } },
    { label: 'size: "regular"', style: { size: 'regular' } },
    { label: 'size: "large"', style: { size: 'large' } },
    { label: 'readOnly', props: { readOnly: true } },
    { label: 'disabled', props: { disabled: true } },
    { label: 'outputMode: true', props: { outputMode: true } },
    { label: "outputMode: 'borderless'", props: { outputMode: 'borderless' } }
];

examples.forEach(function (example, index) {
    var id = 'select-text-input-' + index;
    _({
        tag: 'label',
        attr: { for: id },
        child: { text: example.label }
    }).addTo(container);

    var input = _({
        tag: 'selecttextinput',
        style: example.style,
        props: Object.assign({
            items: items,
            value: 'Đà Nẵng',
            placeholder: 'Enter or select a city'
        }, example.props)
    }).addTo(container);
    input.$input.attr('id', id);
});
