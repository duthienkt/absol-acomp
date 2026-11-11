var _ = absol._;
var states = [
    { title: 'Bình thường', readOnly: false, disabled: false },
    { title: 'readOnly', readOnly: true, disabled: false },
    { title: 'disabled', readOnly: false, disabled: true }
];

function createSection(title) {
    return _({
        tag: 'section',
        child: { tag: 'h2', child: { text: title } }
    }).addTo(document.body);
}

function createExample(section, state) {
    return _({
        class: 'radio-demo-example',
        child: { tag: 'h3', child: { text: state.title } }
    }).addTo(section);
}

var inputSection = createSection('1. RadioInput — radio đơn');
states.forEach(function (state, stateIndex) {
    var example = createExample(inputSection, state);
    var output = _({ tag: 'p', child: { text: 'Đã chọn: Lựa chọn B' } });
    ['Lựa chọn A', 'Lựa chọn B', 'Lựa chọn C'].forEach(function (text, index) {
        var row = _({ class: 'radio-demo-option' }).addTo(example);
        var radio = _({
            tag: 'radioinput',
            props: { checked: index === 1, readOnly: state.readOnly, disabled: state.disabled },
            on: {
                change: function () {
                    output.textContent = 'Đã chọn: ' + text;
                }
            }
        }).addTo(row);
        radio.$input.name = 'radioinput_demo_' + stateIndex;
        radio.$input.value = text;
        _({ tag: 'span', child: { text: text } }).addTo(row);
    });
    output.addTo(example);
});

var selectSection = createSection('2. SelectRadio — nhóm radio với items và value');
states.forEach(function (state) {
    var example = createExample(selectSection, state);
    var output = _({ tag: 'p', child: { text: 'value: b' } });
    _({
        tag: 'selectradio',
        props: {
            items: [
                { text: 'Lựa chọn A', value: 'a' },
                { text: 'Lựa chọn B', value: 'b' },
                { text: 'Lựa chọn C', value: 'c' }
            ],
            value: 'b',
            readOnly: state.readOnly,
            disabled: state.disabled
        },
        on: {
            change: function (event) {
                output.textContent = 'value: ' + event.value + ' (trước đó: ' + event.lastValue + ')';
            }
        }
    }).addTo(example);
    output.addTo(example);
});

var sizeSection = createSection('3. Kích thước — style.size');
['v0', 'regular', 'small', 'large'].forEach(function (size) {
    var example = createExample(sizeSection, { title: size });
    _({ tag: 'h4', child: { text: 'RadioInput' } }).addTo(example);
    ['Lựa chọn A', 'Lựa chọn B'].forEach(function (text, index) {
        var row = _({ class: 'radio-demo-option' }).addTo(example);
        var radio = _({
            tag: 'radioinput',
            style: { size: size },
            props: { checked: index === 0 }
        }).addTo(row);
        radio.$input.name = 'radioinput_size_' + size;
        radio.$input.value = text;
        _({ tag: 'span', child: { text: text } }).addTo(row);
    });
    _({ tag: 'h4', child: { text: 'SelectRadio' } }).addTo(example);
    _({
        tag: 'selectradio',
        style: { size: size },
        props: {
            items: [
                { text: 'Lựa chọn A', value: 'a' },
                { text: 'Lựa chọn B', value: 'b' }
            ],
            value: 'a'
        }
    }).addTo(example);
});
