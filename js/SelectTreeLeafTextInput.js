import '../css/selectmenu.css';
import ACore, { _, $ } from '../ACore';
import { getScreenSize, traceOutBoundingClientRect } from 'absol/src/HTML5/Dom';
import { copyEvent, hitElement } from 'absol/src/HTML5/EventEmitter';
import { drillProperty, mixClass } from 'absol/src/HTML5/OOP';
import { AbstractInput } from './Abstraction';
import SelectTextInput from './SelectTextInput';
import SelectTreeLeafBox from './SelectTreeLeafBox';
import { SearchMultiModeInput } from './Searcher';
import { copySelectionItemArray } from './utils';

// Keep the tree anchored to the editable input, including on mobile.
function LeafDropdown() {
    SelectTreeLeafBox.call(this);
    this.strictValue = false;
    this.initOpened = 3;
    this.leaves = [];
}

mixClass(LeafDropdown, SelectTreeLeafBox);
LeafDropdown.tag = 'selecttreeleaftextdropdown';
LeafDropdown.render = function () {
    return _({
        tag: 'follower',
        class: ['as-select-tree-leaf-box', 'as-select-list-box'],
        extendEvent: ['pressitem'],
        props: { anchor: [1, 6, 2, 5] },
        child: [
            { class: 'as-select-list-box-search-ctn', child: SearchMultiModeInput.tag },
            { class: ['as-bscroller', 'as-select-list-box-scroller', 'as-select-tree-leaf-box-content'] }
        ]
    });
};

function isSelectable(item) {
    return item && item.isLeaf && !item.noSelect;
}

LeafDropdown.prototype.findItemByValue = function (value) {
    var item = SelectTreeLeafBox.prototype.findItemByValue.call(this, value);
    return isSelectable(item) ? item : null;
};

// Adapt the single tree selection to the SelectTextInput property setters.
LeafDropdown.property.values = {
    set: function (values) {
        this.value = values[0];
    }
};

function SelectTreeLeafTextInput() {
    AbstractInput.call(this);
    this._items = [];
    this._selectedValue = undefined;
    this.$input = $('input', this);
    this.$dropdownBtn = $('button', this);
    this.$selectlistBox = _({ tag: LeafDropdown });
    this.$selectlistBox.sponsorElement = this;
    this.$selectlistBox.on('pressitem', this.eventHandler.pressItem);
    this.$selectlistBox.on('mousedown', function (event) {
        if (event.target.closest('.absol-exp-node')) event.preventDefault();
    }, true);
    this.dropdownCtrl = new LeafDropdownController(this);
    this.$dropdownBtn.on('click', this.eventHandler.toggleDropdown);
    this.$input.on('input', () => {
        this.eventHandler.syncSelection();
        this.eventHandler.searchWhileTyping();
    });

    drillProperty(this, this.$input, 'placeholder');
    drillProperty(this, this.$selectlistBox, ['enableSearch', 'initOpened']);
    ['input', 'change', 'focus', 'blur'].forEach(name => {
        this.$input.on(name, event => {
            this.emit(name, copyEvent(event, { target: this, originalEvent: event, value: this.value }), this);
        });
    });
}

mixClass(SelectTreeLeafTextInput, SelectTextInput);
SelectTreeLeafTextInput.tag = 'selecttreeleaftextinput';
SelectTreeLeafTextInput.render = function () {
    return SelectTextInput.render().addClass('as-select-tree-leaf-text-input');
};

SelectTreeLeafTextInput.prototype.init = function (props) {
    if (props && props.initOpened !== undefined) this.initOpened = props.initOpened;
    this.super(props);
};

SelectTreeLeafTextInput.property.items = {
    set: function (items) {
        this._items = Array.isArray(items) ? items.slice() : [];
        var tree = copySelectionItemArray(this._items, { removeNoView: true });
        var leaves = [];
        tree.forEach(function visit(item) {
            if (item.items && item.items.length) {
                item.isLeaf = false;
                item.items.forEach(visit);
            }
            else {
                if (item.isLeaf === undefined) item.isLeaf = !item.items;
                if (isSelectable(item)) leaves.push(item);
            }
        });
        var box = this.$selectlistBox;
        box.leaves = leaves;
        box.items = tree;
        box._searchCache = Object.create(null);
        this.classList.toggle('as-empty', !tree.length);
        this.$dropdownBtn.hidden = !tree.length;
        this.updateDropdownButton();
        if (this._selectedValue === undefined) this.eventHandler.syncSelection();
        else this.selectedValue = this._selectedValue;
        if (this.dropdownCtrl.isTyping) this.eventHandler.searchWhileTyping();
    },
    get: SelectTextInput.property.items.get
};

SelectTreeLeafTextInput.eventHandler.syncSelection = function () {
    var text = this.value;
    var box = this.$selectlistBox;
    var item = this._selectedValue === undefined ? null : box.findItemByValue(this._selectedValue);
    if (!item || String(item.text) !== text) {
        item = box.leaves.find(leaf => String(leaf.text) === text);
    }
    this.eventHandler.applySelection(item);
};

SelectTreeLeafTextInput.eventHandler.pressItem = function (event) {
    event.data = event.item;
    SelectTextInput.eventHandler.pressItem.call(this, event);
};

function LeafDropdownController(input) {
    this.input = input;
    this.button = input.$dropdownBtn;
    this.dropdown = input.$selectlistBox;
    this.isOpen = false;
    this.isTyping = false;
    this.onPointerDown = this.onPointerDown.bind(this);
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onFocusIn = event => {
        if (!hitElement(input, event)) this.blur();
    };
    this.observer = new MutationObserver(() => {
        if (!input.isConnected) this.blur();
    });

    this.dropdown.on('preupdateposition', () => this.updatePosition());
    this.dropdown.cancelWaiting();
    this.dropdown.followTarget = input;
    this.dropdown.unfollow();
}

LeafDropdownController.prototype.search = function (value) {
    var searchInput = this.dropdown.$searchInput;
    if (!value.trim()) {
        this.dropdown.resetSearchState();
        this.dropdown.queryState = 'none';
        this.dropdown.updatePosition();
        return;
    }
    searchInput.value = value;
    searchInput.emit('stoptyping', { type: 'stoptyping', target: searchInput }, searchInput);
};

LeafDropdownController.prototype.open = function (isTyping) {
    if (this.isOpen || !this.input.isConnected || this.button.disabled || this.button.hidden) return;

    this.isTyping = isTyping;
    this.isOpen = true;
    this.input.addClass('as-focus');
    this.button.attr('aria-expanded', 'true');
    this.observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('pointerdown', this.onPointerDown, true);
    document.addEventListener('keydown', this.onKeyDown);
    document.addEventListener('focusin', this.onFocusIn);

    this.dropdown.addTo(document.body);
    this.dropdown.addStyle('min-width', this.input.getBoundingClientRect().width + 'px');
    this.dropdown.refollow();
    this.dropdown.updatePosition();
    if (this.isOpen && !isTyping) {
        this.dropdown.viewToSelected();
    }
};

LeafDropdownController.prototype.blur = function () {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.input.removeClass('as-focus');
    this.button.attr('aria-expanded', 'false');
    this.observer.disconnect();
    document.removeEventListener('pointerdown', this.onPointerDown, true);
    document.removeEventListener('keydown', this.onKeyDown);
    document.removeEventListener('focusin', this.onFocusIn);
    this.dropdown.selfRemove();
    this.dropdown.unfollow();
    this.dropdown.resetSearchState();
    this.dropdown.queryState = 'none';
    this.isTyping = false;
};

LeafDropdownController.prototype.onPointerDown = function (event) {
    if (hitElement(this.button, event)) return;
    if (hitElement(this.input.$input, event)) return;
    if (!hitElement(this.dropdown, event)) this.blur();
};

LeafDropdownController.prototype.onKeyDown = function (event) {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    event.preventDefault();
    var target = this.isTyping ? this.input.$input : this.button;
    this.blur();
    target.focus();
};

LeafDropdownController.prototype.updatePosition = function () {
    var bound = this.input.getBoundingClientRect();
    var screen = getScreenSize();
    var maxHeight = Math.max(bound.top - 5, screen.height - bound.bottom - 5);
    this.dropdown.addStyle('--max-height', maxHeight + 'px');
    var outer = traceOutBoundingClientRect(this.input.parentElement);
    if (bound.bottom < outer.top || bound.top > outer.bottom || bound.right < outer.left || bound.left > outer.right) {
        this.blur();
    }
};

ACore.install(SelectTreeLeafTextInput);

export default SelectTreeLeafTextInput;
