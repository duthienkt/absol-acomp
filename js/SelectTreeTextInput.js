import ACore, { _ } from '../ACore';
import { mixClass } from 'absol/src/HTML5/OOP';
import SelectTextInput from './SelectTextInput';
import './SelectTreeBox';
import { copySelectionItemArray } from './utils';

function SelectTreeTextInput() {
    SelectTextInput.call(this);
}

mixClass(SelectTreeTextInput, SelectTextInput);

SelectTreeTextInput.tag = 'selecttreetextinput';
SelectTreeTextInput.render = function () {
    return SelectTextInput.render().addClass('as-select-tree-text-input');
};

SelectTreeTextInput.prototype.createDropdownBox = function () {
    return _({
        tag: 'selecttreebox',
        props: {
            anchor: [1, 6, 2, 5]
        }
    });
};

SelectTreeTextInput.prototype.normalizeItems = function (items) {
    return copySelectionItemArray(Array.isArray(items) ? items : []);
};

SelectTreeTextInput.prototype.getDropdownItems = function (items) {
    return items;
};

SelectTreeTextInput.prototype.getItems = function () {
    return copySelectionItemArray(this._items);
};

SelectTreeTextInput.prototype.getItemsForSelection = function () {
    var items = [];
    function visit(item) {
        items.push(item);
        if (Array.isArray(item.items)) item.items.forEach(visit);
    }
    this.$selectlistBox.items.forEach(visit);
    return items;
};

ACore.install(SelectTreeTextInput);

export default SelectTreeTextInput;