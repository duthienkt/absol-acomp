var _ = absol._;
var page = _({
    class: 'demo-page',
    child: [
        { tag: 'h1', child: { text: 'SelectTreeLeafMenu' } },
        {
            tag: 'p', class: 'demo-intro',
            child: { text: 'Chọn nhân sự trong cây tổ chức. Mở danh sách hoặc tìm kiếm để chọn; các nhánh phòng ban chỉ dùng để điều hướng.' }
        }
    ]
}).addTo(document.body);
var loading = _({ tag: 'p', child: { text: 'Đang tải dữ liệu ví dụ…' } }).addTo(page);

fetch('./demo_tree_list_with_icon.js').then(function (response) {
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response.text();
}).then(function (text) {
    var module = { exports: {} };
    return new Function('module', 'exports', text + '\nreturn module.exports;')(module, module.exports);
}).then(function (items) {
    var selectedValue;
    items.forEach(function visit(item) {
        var classes = item.icon && item.icon.class || [];
        item.isLeaf = classes.indexOf('mdi-account') >= 0;
        if (item.isLeaf && selectedValue === undefined) selectedValue = item.value;
        if (item.items) item.items.forEach(visit);
    });
    items.unshift({ text: '— Chọn nhân sự —', value: null, isLeaf: true });
    if (selectedValue === undefined) selectedValue = null;
    loading.selfRemove();

    function createSection(title) {
        var section = _({ tag: 'section', child: { tag: 'h2', child: { text: title } } }).addTo(page);
        return _({ class: 'demo-grid' }).addTo(section);
    }

    function createExample(grid, title, description, size, state) {
        var card = _({
            class: 'demo-card',
            child: [
                { tag: 'h3', child: { text: title } },
                { tag: 'p', class: 'demo-description', child: { text: description } },
                {
                    tag: 'code', class: 'demo-code',
                    child: { text: state ? 'props: { ' + state + ': true }' : "style: { size: '" + size + "' }" }
                }
            ]
        }).addTo(grid);
        var control = _({ class: 'demo-control' }).addTo(card);
        var output = _({ tag: 'p', class: 'demo-value' });
        var props = {
            // Each menu gets its own data because tree components may annotate items.
            items: JSON.parse(JSON.stringify(items)),
            enableSearch: true,
            nullValue: null,
            value: selectedValue,
            openValue: 19,
            readOnly: state === 'readOnly',
            disabled: state === 'disabled'
        };
        var menu = _({
            tag: 'selecttreeleafmenu',
            style: { size: size },
            props: props,
            on: {
                change: function () {
                    output.textContent = 'value: ' + this.value;
                }
            }
        }).addTo(control);
        output.textContent = 'value: ' + menu.value;
        output.addTo(card);
    }

    var sizeGrid = createSection('1. Kích thước — style.size');
    ['v0', 'regular', 'small', 'large'].forEach(function (size) {
        createExample(sizeGrid, size, 'Chọn một nhân sự để kiểm tra kích thước và danh sách thả xuống.', size);
    });

    var stateGrid = createSection('2. Trạng thái');
    createExample(stateGrid, 'Bình thường', 'Cho phép mở danh sách, tìm kiếm và thay đổi lựa chọn.', 'regular');
    createExample(stateGrid, 'readOnly', 'Hiển thị lựa chọn hiện tại ở chế độ chỉ đọc.', 'regular', 'readOnly');
    createExample(stateGrid, 'disabled', 'Hiển thị lựa chọn hiện tại khi component bị vô hiệu hóa.', 'regular', 'disabled');
}).catch(function (error) {
    loading.textContent = 'Không tải được ví dụ: ' + error.message;
    console.error(error);
});
