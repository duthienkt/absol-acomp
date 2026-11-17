import '../css/iconbutton.css';
import ACore from "../ACore";
import AElement from "absol/src/HTML5/AElement";
import { AbstractStyleExtended } from "./Abstraction";
import { mixClass } from "absol/src/HTML5/OOP";

var _ = ACore._;

/**
 * @extends AElement
 * @augments AbstractStyleExtended
 * @constructor
 */
function IconButton() {
    this._icon = null;
    AbstractStyleExtended.call(this);
}

mixClass(IconButton, AbstractStyleExtended);

IconButton.tag = 'iconbutton';
IconButton.prototype.extendStyle.variant = 'v0';

IconButton.render = function () {
    return _({
        tag: 'button',
        class: 'as-icon-button',
        attr: { type: 'button' }
    });
};

IconButton.prototype.styleHandlers.fontSize = {
    set: function (value) {
        if (value) {
            this.style.fontSize = typeof value === 'number' ? value + 'px' : value;
            this.extendStyle.size = 'text';
        }
        else {
            this.style.fontSize = '';
        }
    }
};

IconButton.prototype.styleHandlers.size = {
    set: function (value) {
        if (value === 'default') value = 'regular';
        if (['v0', 'small', 'regular', 'large', 'text'].indexOf(value) < 0) {
            value = 'regular';
        }
        this.attr('data-size', value);
        return value;
    }
};

IconButton.prototype.styleHandlers.variant = {
    set: function (value) {
        if (['v0', 'primary', 'tertiary', 'secondary', 'neutral', 'light', 'link', 'danger'].indexOf(value) < 0) {
            value = 'v0';
        }
        if (value !== 'v0' && this.extendStyle.size === 'v0') {
            this.extendStyle.size = 'regular';
        }
        this.attr('data-variant', value);
        return value;
    }
};

IconButton.property = {
    icon: {
        set: function (value) {
            value = value || null;
            var icon = value === null ? null : _(value);
            this.clearChild();
            if (icon) this.addChild(icon);
            this._icon = value;
        },
        get: function () {
            return this._icon;
        }
    }
};

ACore.install(IconButton);

export default IconButton;
