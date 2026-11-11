var _ = absol._;
var printContent = _({ id: 'test_print' });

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

var states = [
    { title: 'Bình thường', readOnly: false, disabled: false },
    { title: 'readOnly', readOnly: true, disabled: false },
    { title: 'disabled', readOnly: false, disabled: true }
];

function createSection(title) {
    return _({
        tag: 'section',
        child: { tag: 'h2', child: { text: title } }
    }).addTo(printContent);
}

function createExample(section, title) {
    return _({
        class: 'radio-demo-example',
        child: { tag: 'h3', child: { text: title } }
    }).addTo(section);
}

function createRadioGroup(container, tag, name, state, size, right) {
    var output = _({ tag: 'p', child: { text: 'Đã chọn: Lựa chọn B' } });
    ['Lựa chọn A', 'Lựa chọn B', 'Lựa chọn C'].forEach(function (text, index) {
        var row = _({ class: 'radio-demo-option' }).addTo(container);
        var props = {
            name: name,
            value: String(index),
            checked: index === 1,
            readOnly: !!state.readOnly,
            disabled: !!state.disabled
        };
        if (tag === 'radio') props.text = text;
        var radio = _({
            tag: tag,
            class: right ? 'right' : [],
            style: { size: size },
            props: props,
            on: {
                change: function () {
                    output.textContent = 'Đã chọn: ' + text;
                }
            }
        }).addTo(row);
        if (tag === 'radiobutton') {
            var inputId = name + '_' + index;
            radio.$input.id = inputId;
            _({ tag: 'label', attr: { for: inputId }, child: { text: text } }).addTo(row);
        }
    });
    output.addTo(container);
}

[
    { tag: 'radio', title: '1. Radio' },
    { tag: 'radiobutton', title: '2. RadioButton' }
].forEach(function (type) {
    var section = createSection(type.title);
    states.forEach(function (state, index) {
        var example = createExample(section, state.title);
        createRadioGroup(example, type.tag, type.tag + '_state_' + index, state, 'regular');
    });
});

var sizeSection = createSection('3. Kích thước — style.size');
['v0', 'regular', 'small', 'large'].forEach(function (size) {
    var example = createExample(sizeSection, size);
    ['radio', 'radiobutton'].forEach(function (tag) {
        _({ tag: 'h4', child: { text: tag === 'radio' ? 'Radio' : 'RadioButton' } }).addTo(example);
        createRadioGroup(example, tag, tag + '_size_' + size, {}, size);
    });
});

var labelSection = createSection('4. Vị trí nhãn của Radio');
var defaultLabel = createExample(labelSection, 'Nhãn bên phải');
createRadioGroup(defaultLabel, 'radio', 'radio_label_default', {}, 'regular');
var leftLabel = createExample(labelSection, 'Nhãn bên trái — class: right');
createRadioGroup(leftLabel, 'radio', 'radio_label_left', {}, 'regular', true);
