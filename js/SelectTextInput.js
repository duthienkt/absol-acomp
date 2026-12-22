import '../css/selectmenu.css';

import ACore, { _, $ } from '../ACore';
import { getScreenSize, traceOutBoundingClientRect } from 'absol/src/HTML5/Dom';
import { copyEvent, hitElement } from 'absol/src/HTML5/EventEmitter';
import { drillProperty, mixClass } from 'absol/src/HTML5/OOP';
import { AbstractInput } from './Abstraction';
import { SMLifecycleController } from './SelectMenu2';
import './SelectListBox';

var inputEvents = ['input', 'change', 'focus', 'blur'];

/**
 * @augments {AbstractInput}
 * @constructor
 */
function SelectTextInput() {
    AbstractInput.call(this);
    this._items = [];
    this._selectedValue = undefined;
    this.$input = $('input', this);
    this.$dropdownBtn = $('button', this);

    this.$selectlistBox = this.createDropdownBox();
    this.$selectlistBox.sponsorElement = this;
    this.$selectlistBox.on('pressitem', this.eventHandler.pressItem);
    this.$selectlistBox.on('mousedown', function (event) {
        if (event.target.closest('.absol-selectlist-item')) event.preventDefault();
    }, true);
    this.dropdownCtrl = new SelectTextInputDropdownController(this);
    this.$dropdownBtn.on('click', this.eventHandler.toggleDropdown);
    this.$input.on('input', () => {
        this.eventHandler.syncSelection();
        this.eventHandler.searchWhileTyping();
    });
    this.lifecycleCtrl = new SMLifecycleController(this);

    drillProperty(this, this.$input, 'placeholder');
    drillProperty(this, this.$selectlistBox, 'enableSearch');
    inputEvents.forEach(name => {
        this.$input.on(name, event => {
            this.emit(name, copyEvent(event, { target: this, originalEvent: event, value: this.value }), this);
        });
    });
}

mixClass(SelectTextInput, AbstractInput);

SelectTextInput.tag = 'selecttextinput';
SelectTextInput.render = function () {
    return _({
        class: ['absol-selectmenu', 'as-select-text-input', 'as-empty'],
        extendEvent: inputEvents.concat(['select']),
        child: [
            {
                tag: 'input',
                attr: { type: 'text', spellcheck: 'false' }
            },
            {
                tag: 'button',
                class: 'absol-selectmenu-btn',
                attr: { type: 'button', 'aria-label': 'Open choices', 'aria-expanded': 'false' },
                props: { hidden: true },
                child: 'span.mdi.mdi-dots-horizontal[aria-hidden="true"]'
            }
        ]
    });
};

SelectTextInput.prototype.focus = function () {
    this.$input.focus();
};

SelectTextInput.prototype.focusAtEnd = function () {
    this.$input.focus();
    var end = this.$input.value.length;
    this.$input.setSelectionRange(end, end);
};

SelectTextInput.prototype.blur = function () {
    this.$input.blur();
};

SelectTextInput.prototype.updateDropdownButton = function () {
    this.$dropdownBtn.disabled = this.disabled || this.readOnly;
    if (this.$dropdownBtn.hidden || this.$dropdownBtn.disabled) this.dropdownCtrl.blur();
};

SelectTextInput.prototype.createDropdownBox = function () {
    return _({ tag: 'selectlistbox' });
};

SelectTextInput.prototype.normalizeItems = function (items) {
    return Array.isArray(items) ? items.slice() : [];
};

SelectTextInput.prototype.getDropdownItems = function (items) {
    return items.map(item => typeof item === 'string'
        ? { text: item, value: item }
        : Object.assign({}, item));
};

SelectTextInput.prototype.getItemsForSelection = function () {
    return this.$selectlistBox.items;
};

SelectTextInput.prototype.getItems = function () {
    return this._items.slice();
};

SelectTextInput.property.items = {
    set: function (items) {
        this._items = this.normalizeItems(items);
        this.$selectlistBox.items = this.getDropdownItems(this._items);
        var empty = this._items.length === 0;
        this.classList.toggle('as-empty', empty);
        this.$dropdownBtn.hidden = empty;
        this.updateDropdownButton();
        if (this._selectedValue === undefined) this.eventHandler.syncSelection();
        else this.selectedValue = this._selectedValue;
        if (this.dropdownCtrl.isTyping) this.eventHandler.searchWhileTyping();
    },
    get: function () {
        return this.getItems();
    }
};

SelectTextInput.property.value = {
    set: function (value) {
        this.$input.value = value;
        this.eventHandler.syncSelection();
    },
    get: function () {
        return this.$input.value;
    }
};

SelectTextInput.property.selectedValue = {
    set: function (value) {
        this._selectedValue = value;
        var item = value === undefined ? null : this.$selectlistBox.findItemByValue(value);
        if (item) this.$input.value = item.text;
        this.$selectlistBox.values = item ? [item.value] : [];
    },
    get: function () {
        var value = this._selectedValue;
        var item = value === undefined ? null : this.$selectlistBox.findItemByValue(value);
        return item ? item.value : null;
    }
};

SelectTextInput.property.disabled = {
    set: function (value) {
        this.$input.disabled = !!value;
        this.classList.toggle('as-disabled', this.$input.disabled);
        this.updateDropdownButton();
    },
    get: function () {
        return this.$input.disabled;
    }
};

SelectTextInput.property.readOnly = {
    set: function (value) {
        this.$input.readOnly = !!value;
        this.classList.toggle('as-read-only', this.$input.readOnly);
        this.updateDropdownButton();
    },
    get: function () {
        return this.$input.readOnly;
    }
};

SelectTextInput.eventHandler = {};

SelectTextInput.eventHandler.toggleDropdown = function () {
    if (this.dropdownCtrl.isOpen && !this.dropdownCtrl.isTyping) {
        this.dropdownCtrl.blur();
        return;
    }
    if (this.dropdownCtrl.isTyping) this.dropdownCtrl.blur();
    this.dropdownCtrl.open(false);
    if (this.dropdownCtrl.isOpen) this.focusAtEnd();
};

SelectTextInput.eventHandler.searchWhileTyping = function () {
    var controller = this.dropdownCtrl;
    if (controller.isOpen) controller.isTyping = true;
    else controller.open(true);
    if (controller.isOpen) controller.search(this.value);
};

SelectTextInput.eventHandler.syncSelection = function () {
    var text = this.value;
    var items = this.getItemsForSelection();
    var selected = this._selectedValue;
    var item = selected !== undefined && items.find(item => String(item.text) === text && item.value === selected);
    if (!item) item = items.find(item => String(item.text) === text);
    this.eventHandler.applySelection(item || null);
};

SelectTextInput.eventHandler.applySelection = function (item) {
    this._selectedValue = item ? item.value : undefined;
    this.$selectlistBox.values = item ? [item.value] : [];
};

SelectTextInput.eventHandler.pressItem = function (event) {
    var lastValue = this.value;
    var lastSelectedValue = this.selectedValue;
    this.$input.value = event.data.text;
    this.eventHandler.applySelection(event.data);
    var value = this.value;
    var selectedValue = this.selectedValue;
    this.dropdownCtrl.blur();
    this.focusAtEnd();
    if (value !== lastValue || selectedValue !== lastSelectedValue) {
        var detail = { target: this, value: value, lastValue: lastValue, selectedValue: selectedValue, lastSelectedValue: lastSelectedValue };
        this.emit('input', Object.assign({ type: 'input' }, detail), this);
        this.emit('change', Object.assign({ type: 'change' }, detail), this);
    }
    this.emit('select', { type: 'select', target: this, item: event.data, originalEvent: event }, this);
};

function SelectTextInputDropdownController(input) {
    this.input = input;
    this.button = input.$dropdownBtn;
    this.dropdown = input.$selectlistBox;
    this.isOpen = false;
    this.isTyping = false;
    this.onPointerDown = this.onPointerDown.bind(this);
    this.onKeyDown = this.onKeyDown.bind(this);
    this.observer = new MutationObserver(() => {
        if (!input.isConnected) this.blur();
    });

    this.dropdown.on('preupdateposition', () => this.updatePosition());
    this.dropdown.cancelWaiting();
    this.dropdown.followTarget = input;
    this.dropdown.unfollow();
}

SelectTextInputDropdownController.prototype.search = function (value) {
    var searchInput = this.dropdown.$searchInput;
    searchInput.value = value;
    searchInput.emit('stoptyping', { type: 'stoptyping', target: searchInput }, searchInput);
};

SelectTextInputDropdownController.prototype.open = function (isTyping) {
    if (this.isOpen || !this.input.isConnected || this.button.disabled || this.button.hidden) return;

    this.isTyping = isTyping;
    this.isOpen = true;
    this.input.addClass('as-focus');
    this.button.attr('aria-expanded', 'true');
    this.observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('pointerdown', this.onPointerDown, true);
    document.addEventListener('keydown', this.onKeyDown);

    this.dropdown.addTo(document.body);
    this.dropdown.addStyle('min-width', this.input.getBoundingClientRect().width + 'px');
    this.dropdown.refollow();
    this.dropdown.updatePosition();
    if (this.isOpen && !isTyping) {
        this.dropdown.viewListAtFirstSelected();
    }
};

SelectTextInputDropdownController.prototype.blur = function () {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.input.removeClass('as-focus');
    this.button.attr('aria-expanded', 'false');
    this.observer.disconnect();
    document.removeEventListener('pointerdown', this.onPointerDown, true);
    document.removeEventListener('keydown', this.onKeyDown);
    this.dropdown.selfRemove();
    this.dropdown.unfollow();
    this.dropdown.resetSearchState();
    // Start a new search session so pending results cannot restore the old filter.
    this.search('');
    this.isTyping = false;
};

SelectTextInputDropdownController.prototype.onPointerDown = function (event) {
    if (hitElement(this.button, event)) return;
    if (this.isTyping && hitElement(this.input.$input, event)) return;
    if (!hitElement(this.dropdown, event)) this.blur();
};

SelectTextInputDropdownController.prototype.onKeyDown = function (event) {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    event.preventDefault();
    var target = this.isTyping ? this.input.$input : this.button;
    this.blur();
    target.focus();
};

SelectTextInputDropdownController.prototype.updatePosition = function () {
    var bound = this.input.getBoundingClientRect();
    var screen = getScreenSize();
    var maxHeight = Math.max(bound.top - 5, screen.height - bound.bottom - 5);
    this.dropdown.addStyle('--max-height', maxHeight + 'px');
    var outer = traceOutBoundingClientRect(this.input.parentElement);
    if (bound.bottom < outer.top || bound.top > outer.bottom || bound.right < outer.left || bound.left > outer.right) {
        this.blur();
    }
};

ACore.install(SelectTextInput);

export default SelectTextInput;
