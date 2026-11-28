import '../css/iconbutton.css';
import ACore from "../ACore";
import QuickMenu from "./QuickMenu";
import { cleanMenuItemProperty } from "./utils";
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
    this._menuHolder = null;
    AbstractStyleExtended.call(this);
    /**
     * @type {Array || "auto"}
     * @name menuAnchor
     * @memberOf IconButton#
     */
}

mixClass(IconButton, AbstractStyleExtended);

IconButton.tag = 'iconbutton';
IconButton.prototype.extendStyle.variant = 'v0';

IconButton.render = function () {
    return _({
        tag: 'button',
        extendEvent: ['select'],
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

/**
 * Menu items, or a function returning the items each time the menu opens.
 */
IconButton.property.items = {
    set: function (items) {
        var thisB = this;
        this._items = items || [];
        if (typeof this._items === 'function' || this._items.length > 0) {
            if (!this._menuHolder) {
                this._menuHolder = QuickMenu.toggleWhenClick(this, {
                    getMenuProps: function () {
                        return {
                            extendStyle: {
                                'min-width': thisB.getBoundingClientRect().width + 'px'
                            },
                            items: typeof thisB._items === 'function' ? thisB._items() : thisB._items
                        };
                    },
                    getFlowedElement: function () {
                        return thisB;
                    },
                    getAnchor: () => {
                        return thisB.menuAnchor || [1, 2, 6, 5];
                    },
                    onSelect: function (item) {
                        thisB.emit('select', {
                            item: cleanMenuItemProperty(item),
                            type: 'select',
                            target: thisB
                        });
                    }
                });
            }
        }
        else if (this._menuHolder) {
            this._menuHolder.remove();
            this._menuHolder = null;
        }
    },
    get: function () {
        return this._items;
    }
};

ACore.install(IconButton);

export default IconButton;
