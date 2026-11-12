import '../css/radioinput.css';
import ACore, { _ } from '../ACore';
import './Radio';
import { randomIdent } from 'absol/src/String/stringGenerate';
import { mixClass, quickAssign } from "absol/src/HTML5/OOP";
import { AbstractInput, AbstractStyleExtended } from "./Abstraction";

/**
 * A single selection displayed as a group of radios.
 * @extends AElement
 * @constructor
 */
function SelectRadio() {
    AbstractInput.call(this);
    this._items = [];
    this._value = undefined;
    this._disabled = false;
    this._radioName = 'selectradio_' + randomIdent(16);
    this.$radios = [];
    this.addStyle('size', 'regular');
}

SelectRadio.tag = 'selectradio';

mixClass(SelectRadio, AbstractInput);

SelectRadio.render = function () {
    return _({
        class: ['as-select-radio', 'as-strict-value'],
        attr: { role: 'radiogroup' },
        extendEvent: ['change']
    });
};

SelectRadio.prototype.init = function (props) {
    props = Object.assign({}, props);
    var hasValue = props.value !== undefined;
    var value = props.value;
    delete props.value;
    quickAssign(this, props);
    if (hasValue) this.value = value;
};

SelectRadio.prototype._itemValue = function (item) {
    return typeof item === 'string' ? item : item.value;
};

SelectRadio.prototype._updateChecked = function () {
    var selected = false;
    this.$radios.forEach(function (radio, index) {
        radio.checked = !selected && this._itemValue(this._items[index]) === this._value;
        if (radio.checked) selected = true;
    }, this);
};

SelectRadio.prototype._updateDisabled = function () {
    this.$radios.forEach(function (radio, index) {
        radio.disabled = this._disabled || !!this._items[index].disabled;
    }, this);
};

SelectRadio.prototype._updateReadOnly = function () {
    this.$radios.forEach(function (radio, index) {
        radio.readOnly = this._readOnly;
    }, this);
};


SelectRadio.property.items = {
    set: function (items) {//todo: not strict value
        this._items = items || [];
        this.clearChild();
        var size = this.extendStyle.size || 'regular';
        this.$radios = this._items.map(function (item, index) {
            return _({
                tag: 'radio',
                style:{
                    size: size
                },
                props: {
                    name: this._radioName,
                    text: typeof item === 'string' ? item : String(item.text == null ? '' : item.text),
                    value: this._itemValue(item)
                },
                on: {
                    change: function (event) {
                        if (event.stopPropagation) event.stopPropagation();
                        var radio = this.$radios[index];
                        if (!radio.checked || radio.disabled) return;
                        var lastValue = this.value;
                        this.value = this._itemValue(item);
                        if (lastValue === this.value) return;
                        this.emit('change', {
                            type: 'change', target: this,
                            value: this.value, lastValue: lastValue
                        }, this);
                    }.bind(this)
                }
            }).addTo(this);
        }, this);
        this.value = this._value;
        this._updateDisabled();
        this._updateReadOnly();
    },
    get: function () {
        return this._items;
    }
};

SelectRadio.property.value = {
    set: function (value) {
        var values = this._items.map(this._itemValue);
        this._value = values.indexOf(value) >= 0 ? value : values[0];
        this._updateChecked();
    },
    get: function () {
        return this._value;
    }
};

SelectRadio.property.disabled = {
    set: function (value) {
        this._disabled = !!value;
        this.setAttribute('aria-disabled', this._disabled ? 'true' : 'false');
        this._updateDisabled();
    },
    get: function () {
        return this._disabled;
    }
};



SelectRadio.property.strictValue = {
    set: function (value) {
        this.classList.toggle('as-strict-value', !!value);
    },
    get: function () {
        return this.hasClass('as-strict-value');
    }
};

SelectRadio.property.readOnly = {
    set: function (value) {
        value = !!value;
        this.classList.toggle('as-read-only', value);
        this._readOnly = value;
        this._updateReadOnly();
    },
    get: function () {
        return this._readOnly;
    }
};



ACore.install(SelectRadio);

export default SelectRadio;
