import '../css/radio.css';
import ACore from "../ACore";
import OOP, { mixClass } from "absol/src/HTML5/OOP";
import RadioButton from "./RadioButton";
import Svg from "absol/src/HTML5/Svg";
import { ShareSerializer } from "absol/src/Print/printer";
import Rectangle from "absol/src/Math/Rectangle";
import RadioInput from "./RadioInput";
import { AbstractStyleExtended } from "./Abstraction";


var _ = ACore._;
var $ = ACore.$;
var $$ = ACore.$$;
var _svg = Svg.ShareInstance._;

/***
 * @extends AElement
 * @constructor
 */
function Radio() {
    this.defineEvent('change');
    this.$radioInput = $('radioinput', this);
    this.$input = $('input', this)
        .on('change', this.notifyChange.bind(this));
    this.$labels = $$('span', this);

    OOP.drillProperty(this, this.$radioInput, ['value', 'checked']);
    AbstractStyleExtended.call(this);

    //todo: add to hidden div to prevent lost value
}

mixClass(Radio, AbstractStyleExtended);

Radio.tag = 'radio';

Radio.render = function () {
    return _({
        tag: 'label',
        class: 'absol-radio',
        child: [
            { tag: 'span', class: 'absol-radio-left-label' },
            {
                tag: RadioInput
            },
            { tag: 'span', class: 'absol-radio-right-label' }
        ]
    });
};



Radio.prototype.extendStyle.variant = 'primary';
Radio.prototype.extendStyle.checkPosition = 'left';

Radio.prototype.styleHandlers.variant = {
    set: function (value) {
        this.$radioInput.extendStyle.variant = value;
        this.attr('data-variant', this.$radioInput.extendStyle.variant);
    },
    get: function () {
        return this.$radioInput.extendStyle.variant;
    }
};

Radio.prototype.styleHandlers.size = {
    set: function (value) {
        this.$radioInput.extendStyle.size = value;
        this.attr('data-size', this.$radioInput.extendStyle.size);
    },
    get: function () {
        return this.$radioInput.extendStyle.size;
    }
};

Radio.prototype.styleHandlers.checkPosition = {
    set: function (value) {
        value = value === 'right' || value === 'end' ? 'end' : 'start';
        this.classList.toggle('right', value === 'end');
        return value;
    }
};


Radio.prototype.notifyChange = function () {
    this.emit('change', { type: 'change', checked: this.checked, target: this }, this);
};


Radio.prototype.getAllFriend = function () {
    return Radio.getAllByName(this.name);
};


Radio.attribute = RadioButton.attribute;

Radio.property = {
    name: {
        set: function (name) {
            this.$input.setAttribute('name', name);

        },
        get: function () {
            return this.$input.getAttribute('name');
        }
    },
    text: {
        set: function (value) {
            value = (value || '').trim();
            this.$labels[0].clearChild();
            this.$labels[1].clearChild();

            if (value) {
                this.$labels[0].addChild(_({ text: value }));
                this.$labels[1].addChild(_({ text: value }));
            }

        },
        get: function () {
            return this.$labels[0].firstChild.data;
        }
    },
    disabled: {
        set: function (value) {
            this.$radioInput.disabled = !!value;
            if (value) {
                this.addClass('disabled');
            }
            else {
                this.removeClass('disabled');
            }
        },
        get: function () {
            return this.$input.disabled;
        }
    }
};

Radio.property.readOnly = {
    set: function (value) {
        this.classList.toggle('read-only', !!value);
        this.$radioInput.readOnly = !!value;
    },
    get: function () {
        return  this.$radioInput.readOnly;
    }
}

Radio.getAllByName = function (name) {
    return (Array.apply(null, document.getElementsByTagName('input')) || []).filter(function (elt) {
        return elt.getAttribute('type') == 'radio' && elt.getAttribute('name') == name;
    });
};

Radio.getValueByName = function (name) {
    var inputs = Radio.getAllByName(name);
    var res = null;
    var input;
    for (var i = 0; i < inputs.length; ++i) {
        input = inputs[i];
        if (input.checked) {
            res = input.value;
        }
    }
    return res;
};

Radio.setValueByName = function (name, value) {

};


ACore.install(Radio);

export default Radio;

var radioImageCache = {};
ShareSerializer.addHandlerBefore({
    match: (elt, scope, stack) => {
        if ((elt.hasClass('absol-radio-icon') || elt.hasClass('as-checkbox-input-check-icon'))
            && (elt.parentElement.hasClass('absol-radio')
                || elt.parentElement.hasClass('absol-radio-button')
                || elt.parentElement.hasClass('as-checkbox-input'))) {
            return true;
        }
        return false;
    },
    exec: (printer, elt, scope, stack, accept) => {
        var type = elt.hasClass('absol-radio-icon') ? 'radio' : 'check';
        var fontSize = elt.getFontSize();
        var checked = !!elt.parentElement.__origin__.checked;
        var disabled = !!elt.parentElement.__origin__.disabled;
        var bound = Rectangle.fromClientRect(elt.getBoundingClientRect());
        if (bound.width === 0) return;
        var rect = bound.clone();
        rect.x -= printer.O.x;
        rect.y -= printer.O.y;
        var key = type + fontSize + checked + disabled;
        var res;
        if (radioImageCache[key]) {
            res = radioImageCache[key];
        }
        else {
            res = Svg.svgToCanvas(elt.__origin__).catch(err => {
                console.error(err);
            });
            radioImageCache[key] = res;
        }

        res.elt = elt;
        printer.image(res, rect);
    },
    id: 'Radio'
}, 'SVG');