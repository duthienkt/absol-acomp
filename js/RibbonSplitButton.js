import '../css/ribbonsplitbutton.css';
import ACore from "../ACore";
import QuickMenu from "./QuickMenu";
import { cleanMenuItemProperty } from "./utils";
import AElement from "absol/src/HTML5/AElement";
import { AbstractStyleExtended } from "./Abstraction";
import { mixClass } from "absol/src/HTML5/OOP";

var _ = ACore._;
var $ = ACore.$;


/**
 * @extends AElement
 * @augments AbstractStyleExtended
 * @constructor
 */
function RibbonSplitButton() {
    AbstractStyleExtended.call(this);
    this.$icon = null;
    this._icon = null;
    this.$text = $('.as-ribbon-split-button-text', this);
    this.$primaryBtn = $('.as-ribbon-split-button-primary', this)
        .on('click', this.eventHandler.clickPrimaryBtn);
    this.$extendBtn = $('.as-ribbon-split-button-extend', this);
    this.$extendText = $('.as-ribbon-split-button-text', this.$extendBtn);//for big style
    this._menuHolder = null;
}

mixClass(RibbonSplitButton, AbstractStyleExtended);

RibbonSplitButton.tag = 'RibbonSplitButton'.toLowerCase();

RibbonSplitButton.render = function () {
    return _({
        extendEvent: ['press', 'select'],
        attr: {
            'tabindex': '0'
        },
        class: ['as-ribbon-split-button', 'as-no-dropdown'],
        child: {
            class: 'as-ribbon-split-button-content',
            child: [
                {
                    tag: 'button',
                    attr: {
                        'tabindex': '-1'
                    },
                    class: 'as-ribbon-split-button-primary',
                    child: { tag: 'span', class: 'as-ribbon-split-button-text' }
                },
                {
                    tag: 'button',
                    attr: {
                        'tabindex': '-1'
                    },
                    class: 'as-ribbon-split-button-extend',
                    child: ['span.as-ribbon-split-button-text', 'span.mdi.mdi-chevron-down.as-ribbon-dropdown-icon']
                }
            ]
        }
    });
};

RibbonSplitButton.prototype.extendStyle.size = 'v0';

RibbonSplitButton.prototype.styleHandlers.size = {
    set: function (value) {
        if (value !== 'v0' && value !== 'regular') {
            value = 'v0';
        }
        this.attr('data-size', value);
        return value;
    }
};

RibbonSplitButton.prototype.extendStyle.variant = 'v0';

RibbonSplitButton.prototype.styleHandlers.variant = {
    set: function (value) {
        if (['v0', 'primary', 'tertiary', 'secondary', 'light', 'link', 'danger'].indexOf(value) < 0) {
            value = 'v0';
        }
        if (value !== 'v0' && this.extendStyle.size === 'v0') {
            this.extendStyle.size = 'regular';//auto set new style
        }
        this.attr('data-variant', value);
        return value;
    }
};


RibbonSplitButton.property = {};

RibbonSplitButton.property.items = {
    set: function (items) {
        var thisB = this;
        this._items = items || [];
        if ((this._items && this._items.length > 0) ||(typeof  this._items === "function")) {
            if (!this._menuHolder) {
                this.removeClass('as-no-dropdown');
                this._menuHolder = QuickMenu.toggleWhenClick(this.$extendBtn || this, {
                    getMenuProps: function () {
                        var items;
                        if (typeof thisB._items === "function") {
                            items = thisB._items();
                        } else {
                            items = thisB._items;
                        }
                        return {
                            extendStyle: {
                                'min-width': thisB.getBoundingClientRect().width + 'px'
                            },
                            items: items
                        }
                    },
                    getFlowedElement: function () {
                        return thisB;
                    },
                    anchor: [1, 2, 6, 5],
                    onSelect: function (item) {
                        thisB.emit('select', { item: cleanMenuItemProperty(item), type: 'select', target: thisB });
                    }
                });
            }
        }
        else {
            if (this._menuHolder) {
                this.addClass('as-no-dropdown');
                this._menuHolder.remove();
                this._menuHolder = null;
            }
        }
    },
    get: function () {
        return this._items;
    }
};

RibbonSplitButton.property.text = {
    set: function (value) {
        value = value || '';
        this.$text.attr('data-text', value);
        if (this.$extendText) this.$extendText.attr('data-text', value);
        this.classList.toggle('as-has-text', !!value);
    },
    get: function () {
        return this.$text.attr('data-text') | '';
    }
};


RibbonSplitButton.property.icon = {
    set: function (icon) {
        icon = icon || null;
        this._icon = icon;
        if (this.$icon) this.$primaryBtn.removeChild(this.$icon);
        if (icon) {
            this.addClass('as-has-icon');
            this.$icon = _(icon);
            this.$primaryBtn.addChildBefore(this.$icon, this.$text);
            if (this.$icon.addClass) this.$icon.addClass('as-ribbon-split-button-icon');
        }
        else {
            this.removeClass('as-has-icon');
            this.$icon = null;
        }
    },
    get: function () {
        return this._icon;
    }
};


RibbonSplitButton.eventHandler = {};

RibbonSplitButton.eventHandler.clickPrimaryBtn = function () {
    this.emit('press', { type: 'press', target: this, item: cleanMenuItemProperty(this) })
}

ACore.install(RibbonSplitButton);

export default RibbonSplitButton;