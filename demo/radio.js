var _ = absol._;
var printContent = _({ id: 'test_print' });
var groupIndex = 0;
var types = [
    { tag: 'radio', title: 'Radio' },
    { tag: 'radioinput', title: 'RadioInput' },
    { tag: 'selectradio', title: 'SelectRadio' },
    { tag: 'radiobutton', title: 'RadioButton' }
];

_({
    tag: 'flexiconbutton',
    props: { text: 'Print' },
    on: {
        click: function () {
            absol.printer.downloadAsPDF(printContent, 'radio.pdf');
        }
    }
}).addTo(document.body);
printContent.addTo(document.body);
_({ tag: 'h1', child: { text: 'Radio, RadioInput và SelectRadio' } }).addTo(printContent);

function createSection(title) {
    var section = _({
        tag: 'section',
        child: { tag: 'h2', child: { text: title } }
    }).addTo(printContent);
    return _({ class: 'radio-demo-grid' }).addTo(section);
}

function createExample(section, title) {
    return _({
        class: 'radio-demo-example',
        child: { tag: 'h3', child: { text: title } }
    }).addTo(section);
}

function createRadioGroup(container, type, options) {
    options = options || {};
    var name = 'radio_demo_' + groupIndex++;
    var output = _({ tag: 'p', child: { text: 'value: b' } });
    var style = { size: options.size || 'regular' };
    if (options.variant !== undefined) style.variant = options.variant;
    if (options.checkPosition !== undefined) style.checkPosition = options.checkPosition;
    _({ tag: 'h4', child: { text: type.title } }).addTo(container);

    if (type.tag === 'selectradio') {
        var props = {
            items: [
                { text: 'Lựa chọn A', value: 'a' },
                { text: 'Lựa chọn B', value: 'b' },
                { text: 'Lựa chọn C', value: 'c' }
            ],
            value: 'b',
            readOnly: !!options.readOnly,
            disabled: !!options.disabled
        };
        if (options.outputMode !== undefined) props.outputMode = options.outputMode;
        _({
            tag: 'selectradio',
            style: style,
            props: props,
            on: {
                change: function (event) {
                    output.textContent = 'value: ' + event.value + ' (trước đó: ' + event.lastValue + ')';
                }
            }
        }).addTo(container);
    }
    else {
        ['a', 'b', 'c'].forEach(function (value, index) {
            var text = 'Lựa chọn ' + value.toUpperCase();
            var row = _({ class: 'radio-demo-option' }).addTo(container);
            var props = {
                name: name,
                value: value,
                checked: index === 1,
                readOnly: !!options.readOnly,
                disabled: !!options.disabled
            };
            if (type.tag === 'radio') props.text = text;
            var radio = _({
                tag: type.tag,
                style: style,
                props: props,
                on: {
                    change: function () {
                        output.textContent = 'value: ' + value;
                    }
                }
            }).addTo(row);
            if (type.tag !== 'radio') {
                // Native inputs share a name only within this example.
                radio.$input.name = name;
                radio.$input.value = value;
                radio.$input.id = name + '_' + index;
                _({
                    tag: 'label', attr: { for: radio.$input.id },
                    child: { text: text }
                }).addTo(row);
            }
        });
    }
    output.addTo(container);
}

var stateSection = createSection('1. Trạng thái');
[
    { title: 'Bình thường' },
    { title: 'readOnly', readOnly: true },
    { title: 'disabled', disabled: true }
].forEach(function (state) {
    var example = createExample(stateSection, state.title);
    types.forEach(function (type) {
        createRadioGroup(example, type, state);
    });
});

var sizeSection = createSection('2. Kích thước — style.size');
['v0', 'regular', 'small', 'large'].forEach(function (size) {
    var example = createExample(sizeSection, size);
    types.forEach(function (type) {
        createRadioGroup(example, type, { size: size });
    });
});

var variantSection = createSection('3. Màu sắc — style.variant');
['primary', 'v0'].forEach(function (variant) {
    var example = createExample(variantSection, variant);
    types.filter(function (type) {
        return type.tag === 'radio' || type.tag === 'radioinput';
    }).forEach(function (type) {
        createRadioGroup(example, type, { variant: variant });
    });
});

var outputModeSection = createSection('4. SelectRadio — outputMode');
[true, false, 'borderless'].forEach(function (outputMode) {
    var example = createExample(outputModeSection, 'outputMode: ' + JSON.stringify(outputMode));
    createRadioGroup(example, types[2], { outputMode: outputMode });
});

var labelSection = createSection('5. Radio — vị trí dấu chọn');
[
    { title: 'Dấu chọn bên trái', checkPosition: 'left' },
    { title: 'Dấu chọn bên phải', checkPosition: 'right' }
].forEach(function (position) {
    var example = createExample(labelSection, position.title);
    createRadioGroup(example, types[0], position);
});
