import '../css/radioinput.css';
import ACore from "../ACore";
import Dom from "absol/src/HTML5/Dom";
import { drillProperty, mixClass } from "absol/src/HTML5/OOP";
import { AbstractStyleExtended } from "./Abstraction";
import { ShareSerializer } from "absol/src/Print/printer";
import Rectangle from "absol/src/Math/Rectangle";

//new tech, not working version

var _ = ACore._;
var $ = ACore.$;

/***
 * @extends AElement
 * @constructor
 */
function RadioInput() {
    AbstractStyleExtended.call(this);
    this.$input = $('input', this)
        .on('change', this.notifyChange.bind(this));
    drillProperty(this, this.$input, 'value');
    this.checked = false;
    this.disabled = false;
    this.on('click', this.eventHandler.click);
    this.onchange = null;
}

mixClass(RadioInput, AbstractStyleExtended);

RadioInput.tag = "RadioInput".toLowerCase();

RadioInput.prototype.extendStyle.variant = 'primary';

RadioInput.prototype.styleHandlers.variant = {
    set: function (value) {
        if (value !== 'primary') value = 'v0';
        this.attr('data-variant', value);
        return value;
    }
};

RadioInput.render = function (data) {
    return _({
            tag: 'label',
            extendEvent: 'change',
            class: 'as-radio-input',
            child: [
                {
                    elt: data && data.$input,
                    tag: 'input',
                    class: 'as-radio-input-value',
                    attr: {
                        type: 'radio'
                    }
                },
                {
                    class: ['as-radio-input-check-mark']
                }
            ]
        }
    )
};

/***
 * as normal, change event will be fired when radio change by system
 */
RadioInput.prototype.notifyChange = function () {
    this._updateCheckedClass();
    var event = { checked: this.checked };
    this.emit('change', event, this);
};

RadioInput.prototype._updateCheckedClass = function () {
    if (this.checked) {
        this.addClass('as-checked');
    }
    else {
        this.removeClass('as-checked');
    }
};


RadioInput.property = {};

RadioInput.property.disabled = {
    set: function (value) {
        if (value) {
            this.addClass('as-disabled');
        }
        else {
            this.removeClass('as-disabled');
        }
        this.$input.disabled = !!value;
    },
    get: function () {
        this.$input.disabled;
    }
};

/***
 *
 * @type {RadioInput}
 */
RadioInput.property.checked = {
    set: function (value) {
        this.$input.checked = !!value;
        this._updateCheckedClass();
    },
    get: function () {
        return this.$input.checked;
    }
};

RadioInput.property.readOnly = {
    set: function (value) {
        this.$input.readOnly = !!value;
        this.classList.toggle('as-readonly', !!value);
    },
    get: function () {
        return this.$input.readOnly;
    }
};

RadioInput.property.name = {
    set: function (value) {
        this.$input.name = value;
    },
    get: function () {
        return this.$input.name;
    }
};

RadioInput.attribute = {
    checked: {
        set: function (value) {
            if (value === 'false' || value === null) {
                this.checked = false;
            }
            else {
                this.checked = true;
            }
        },
        get: function () {
            return this.checked ? 'true' : 'false'
        },
        remove: function () {
            this.checked = false;
        }
    },
    disabled: {
        set: function (value) {
            if (value === 'false' || value === null) {
                this.disabled = false;
            }
            else {
                this.disabled = true;
            }
        },
        get: function () {
            return this.disabled ? 'true' : 'false'
        },
        remove: function () {
            this.disabled = false;
        }
    }
};

RadioInput.attribute.name = {
    set: function (value) {
        this.name = value;
    }
}

/***
 *
 * @type {RadioInput}
 */
RadioInput.eventHandler = {};

RadioInput.eventHandler.click = function (event) {
    if (this.readOnly) {
        event.preventDefault();
        return;
    }
    this._updateCheckedClass();
};


ACore.install(RadioInput);


RadioInput.autoReplace = function () {
    var placeHolders = Array.prototype.slice.call(document.getElementsByTagName(this.tag));
    var ph;
    var attOfPH;
    var attrs;
    var style;
    var classList;
    var attNode;
    var attrName, attrValue;
    var props;
    for (var i = 0; i < placeHolders.length; ++i) {
        ph = placeHolders[i];
        attOfPH = ph.attributes;
        classList = [];
        style = {};
        attrs = {};
        props = {};
        for (var j = 0; j < attOfPH.length; ++j) {
            attNode = attOfPH[j];
            attrName = attNode.nodeName;
            attrValue = attNode.nodeValue;
            if (attrName == 'style') {
                attrValue.trim().split(';').reduce(function (style, prop) {
                    var p = prop.split(':');
                    if (p.length == 2) {
                        style[p[0].trim()] = p[1].trim();
                    }
                    return style;
                }, style);
            }
            else if (attrName == 'class') {
                classList = attrValue.trim().split(/\s+/);
            }
            else if (attrName == 'onchange') {
                props.onchange = new Function('event', 'sender', attrValue);
            }
            else {
                attrs[attrName] = attrValue;
            }
        }
        var newElt = _({
            tag: this.tag,
            attr: attrs,
            class: classList,
            style: style,
            props: props
        });
        $(ph).selfReplace(newElt);
    }
};

RadioInput.initAfterLoad = function () {
    Dom.documentReady.then(function () {
        RadioInput.autoReplace();
    })
};


export default RadioInput;


ShareSerializer.addHandlerBefore({
    match: (elt, scope, stack) => {
        return elt.hasClass && elt.hasClass('as-radio-input');
    },
    exec: (printer, elt, scope, stack, accept) => {
        var bound = Rectangle.fromClientRect(elt.getBoundingClientRect());
        bound.x -= printer.O.x;
        bound.y -= printer.O.y;
        printer.circle({
            r: bound.width / 2,
            x: bound.x + bound.width / 2,
            y: bound.y + bound.height / 2
        }, {
            stroke: elt.getComputedStyleValue('border-color'),
            strokeWidth: 1
        });
        var inner;
        if (elt.classList.contains('as-checked')) {
            inner = elt.querySelector('.as-radio-input-check-mark');
            if (inner)
                accept(inner)
        }
    }
}, 'Border');


ShareSerializer.addHandlerBefore({
    match: (elt, scope, stack) => {
        return elt.hasClass && elt.hasClass('as-radio-input-check-mark');
    },
    exec: (printer, elt, scope, stack, accept) => {
        var bound = Rectangle.fromClientRect(elt.getBoundingClientRect());
        bound.x -= printer.O.x;
        bound.y -= printer.O.y;
        printer.circle({
            r: bound.width / 2,
            x: bound.x + bound.width / 2,
            y: bound.y + bound.height / 2
        }, {
            fill: elt.getComputedStyleValue('background-color'),
        });
        return false;
    }
}, '*')