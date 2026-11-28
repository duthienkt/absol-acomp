import ACore, { $, _ } from "../ACore";
import TimeInput from "./TimeInput";
import Time24Input from "./Time24Input";
import '../css/timerange24input.css';
import { isRealNumber, millisToClock, normalizeMinuteOfMillis } from "./utils";
import {
    beginOfDay, compareDate,
    formatDateTime, formatTimeRange24, isTimeRange24Null,
    MILLIS_PER_DAY,
    MILLIS_PER_HOUR,
    MILLIS_PER_MINUTE
} from "absol/src/Time/datetime";
import LangSys from "absol/src/HTML5/LanguageSystem";
import { AbstractInput } from "./Abstraction";
import { mixClass } from "absol/src/HTML5/OOP";

/***
 * @augments AbstractInput
 * @extends AElement
 * @constructor
 */
function TimeRange24Input() {
    var t = LangSys.getText('txt_next_day');
    if (t) {
        t = '(' + t + ')';
        this.nextDateText = t;
    }

    this.strictValue = false;//accept second as default
    this.rawDayOffset = null;
    this.rawDuration = null;
    this.$dataText = $('.as-time-range-24-input-data-text', this);
    /***
     *
     * @type {TimeInput}
     */
    this.$offset = $(TimeInput.tag, this);
    this.$offset.on('change', this.eventHandler.offsetChange);
    /***
     *
     * @type {Time24Input}
     */
    this.$duration = $(Time24Input.tag, this);
    this.$duration.on('change', this.eventHandler.durationChange);
    AbstractInput.call(this);

    /***
     * @type {number}
     * @name dayOffset
     * @memberOf TimeRange24Input#
     */
    /***
     * @type {number}
     * @name duration
     * @memberOf TimeRange24Input#
     */
    /***
     * @type {string}
     * @name format
     * @memberOf TimeRange24Input#
     */

    /***
     * @type {boolean}
     * @name notNull
     * @default false
     * @memberOf TimeRange24Input#
     */

    /***
     * @type {boolean}
     * @name strictValue
     * @default false
     * @memberOf TimeRange24Input#
     */
}

mixClass(TimeRange24Input, AbstractInput);

TimeRange24Input.tag = 'TimeRange24Input'.toLowerCase();


TimeRange24Input.render = function () {
    return _({
        extendEvent: ['change'],
        class: 'as-time-range-24-input',
        child: [{
            tag:
            TimeInput.tag,
            props: {
                format: 'HH:mm'
            }
        },
            Time24Input.tag,
            {
                tag:'span',
                class:'as-time-range-24-input-data-text',
                child:{text:""}
            }
        ]
    });
};

/**
 * @this TimeRange24Input
 * @param value
 * @returns {string}
 */
TimeRange24Input.prototype.styleHandlers.size.set = function (value) {
    if (value === 'default') value = 'regular';
    if (['v0', 'small', 'regular', 'large'].indexOf(value) < 0) {
        value = 'regular';
    }
    this.attr('data-size', value);
    this.$offset.extendStyle.size = value;
    this.$duration.extendStyle.size = value;
    return value;
};

TimeRange24Input.prototype.styleHandlers.width = {
    set: function (value) {
        if (!value) value = '';
        this.style.width = value;
        if (value) {
            this.$offset.style.width = `calc(50% - 10px)`;
            this.$duration.style.width = `50%`;

        }
        else {
            this.$offset.style.width = '';
            this.$duration.style.width = '';
        }
        return value;
    }
}

TimeRange24Input.prototype.nextDateText = '(Next day)'


TimeRange24Input.prototype.init = function (props) {
    props = props || {};
    var cpProps = Object.assign(props);
    if ('gmt' in props) {
        this.gmt = props.gmt;
        delete cpProps.gmt;
    }
    if ('notNull' in props) {
        this.notNull = props.notNull;
        delete cpProps.notNull;
    }
    if ('dayOffset' in props) {
        this.dayOffset = props.dayOffset;
        delete cpProps.dayOffset;
    }
    Object.assign(this, cpProps);
};

TimeRange24Input.prototype._updateTextData = function () {
    var dayOffset = this.dayOffset;
    var duration = this.duration;
    var text = formatTimeRange24({ dayOffset: dayOffset, duration: duration }, { gmt: this.gmt });
    if (!isRealNumber(dayOffset) && !isRealNumber(duration)) {
        text = '';
    }
    this.$dataText.firstChild.data = text ||'';
};


TimeRange24Input.property.notNull = {
    /***
     * @this TimeRange24Input
     * @param value
     */
    set: function (value) {
        this.classList.toggle('as-not-null', !!value);
        value = !!value;
        this.$offset.notNull = value;
        this.$duration.notNull = value;
        this._updateTextData();
    },
    get: function () {
        return this.$offset.notNull;
    }
};

TimeRange24Input.property.disabled = {
    set: function (value) {
        value = !!value;
        if (value) {
            this.addClass('as-disabled');
        }
        else {
            this.removeClass('as-disabled');
        }
        this.$offset.disabled = value;
        this.$duration.disabled = value;
    },
    get: function () {
        return this.hasClass('as-disabled');
    }
};


TimeRange24Input.property.dayOffset = {
    /**
     * @this TimeRange24Input
     * @param value
     */
    set: function (value) {
        if (isRealNumber(value)) {
            value = Math.round(value);//is integer
        }
        else {
            value = null;
        }
        if (this.gmt && isRealNumber(value)) {
            value -= new Date().getTimezoneOffset() * MILLIS_PER_MINUTE;
        }

        this.rawDayOffset = value;
        var valueFI = normalizeValueForSubInput(this.rawDayOffset, this.rawDuration, this.gmt);

        this.$offset.dayOffset = valueFI.dayOffset;
        this.$duration.dayOffset = valueFI.dayOffset;
        this._updateTextData();
    },
    get: function () {
        var value = this.strictValue?this.$offset.dayOffset: this.rawDayOffset;
        //todo: strictValue
        if (this.gmt) {
            if (isRealNumber(value))
                value += new Date().getTimezoneOffset() * MILLIS_PER_MINUTE;
        }
        return value;
    }
};


TimeRange24Input.property.gmt = {
    set: function (value) {
        value = !!value;
        var prev = this.hasClass('as-gmt');
        if (prev === value) return;
        this.classList.toggle('as-gmt', !!value);
        if (isRealNumber(this.rawDayOffset)) {
            if (value){
                this.rawDayOffset += new Date().getTimezoneOffset() * MILLIS_PER_MINUTE;//set after dayOffset

            }
            else {
                this.rawDayOffset -= new Date().getTimezoneOffset() * MILLIS_PER_MINUTE;//set after dayOffset
            }
        }


        var valueFI = normalizeValueForSubInput(this.rawDayOffset, this.rawDuration, !!value);
        this.$offset.dayOffset = valueFI.dayOffset;
        this.$duration.dayOffset = valueFI.dayOffset;
        this.$duration.value = valueFI.duration;
        this._updateTextData();
    },
    get: function () {
        return this.hasClass('as-gmt');
    }
};

TimeRange24Input.property.duration = {
    /***
     * @this TimeRange24Input
     * @param value
     */
    set: function (value) {
        if (isRealNumber(value)) {
            value = Math.round(value);
        }
        else {
            value = null;
        }
        this.rawDuration = value;
        var valueFI = normalizeValueForSubInput(this.rawDayOffset, this.rawDuration, this.gmt);
        this.$duration.value = valueFI.duration;
        this._updateTextData();
    },
    get: function () {
        if (this.strictValue){
            return this.$duration.value;
        }
        else {
            return this.rawDuration;//updated in change event
        }
    }
};


TimeRange24Input.property.readOnly = {
    set: function (value) {
        if (value) {
            this.addClass('as-read-only');
            this.$offset.readOnly = true;
            this.$duration.readOnly = true;

        }
        else {
            this.removeClass('as-read-only');
            this.$offset.readOnly = false;
            this.$duration.readOnly = false;
        }
    },
    get: function () {
        return this.containsClass('as-read-only');
    }
};

TimeRange24Input.property.outputMode = {
    set: function (value) {
        this.$offset.outputMode = value;
        this.$duration.outputMode = value;
        value = this.$offset.outputMode;
        if (value === 'borderless') {
            this.addClass('as-border-none');
            this.removeClass('as-background-none');

        }
        else if (value === "true" || value === true) {
            this.removeClass('as-border-none');
            this.addClass('as-background-none');
        }
        else {
            this.removeClass('as-background-none');
            this.removeClass('as-border-none');
        }

        this.readOnly = !!value;
        this.$offset.outputMode = value;
        this.$duration.outputMode = value;
    },
    get: function () {
        return this.$offset.outputMode;
    }
};

TimeRange24Input.property.strictValue = {
    set: function (value) {
        this.classList.toggle('as-strict-value', !!value);
    },
    get: function () {
        return this.hasClass('as-strict-value');
    }
};


TimeRange24Input.property.value = {
    set: function (value) {
        if (isTimeRange24Null(value)) value = null;
        var rangeValue = null;
        if (isRealNumber(value)) rangeValue = { dayOffset: value, duration: 0 };
        else if (!value) {
        }
        else if (typeof rangeValue === "object") {
            if (isRealNumber(value.dayOffset)) {
                rangeValue = { dayOffset: value.dayOffset, duration: 0 };
            }
            else {
                rangeValue = { dayOffset: 0, duration: 0 };
            }
            if (isRealNumber(value.duration)) {
                rangeValue.duration = value.duration;
            }
        }
        if (rangeValue) {
            this.dayOffset = rangeValue.dayOffset;
            this.duration = rangeValue.duration;
        }
        else {
            this.dayOffset = null;
            this.duration = null;
        }
        return rangeValue;
    },
    get: function () {
        var res;
        var notNull = this.notNull;
        var gmt = this.gmt;
        if (!isRealNumber(this.dayOffset) && !isRealNumber(this.duration))
            res =  null;
        else
            res =  { dayOffset: this.dayOffset || 0, duration: this.duration || 0 };
        if (!res && notNull) {
            if (gmt) {
                res = { dayOffset:  - new Date().getTimezoneOffset() * MILLIS_PER_MINUTE, duration: 0 };
            }
            else {
                res = { dayOffset: 0, duration: 0 };
            }

        };
        return res;
    }
};


TimeRange24Input.eventHandler = {};

TimeRange24Input.eventHandler.offsetChange = function (event) {
    var prevOffset = this.$duration.dayOffset;
    var preDuration = this.$duration.value;
    var prevEnd = prevOffset + preDuration;
    var newEnd;
    var newStart = this.$offset.dayOffset;
    if (isRealNumber(newStart)) {
        if (isRealNumber(prevEnd)) {
            newEnd = Math.max(newStart, Math.min(newStart + MILLIS_PER_DAY - MILLIS_PER_MINUTE, prevEnd));
        }
        else {
            newEnd = newStart;
        }
        this.$duration.dayOffset = newStart;
        this.$duration.value = newEnd - newStart;
    }
    else {
        this.$duration.dayOffset = 0;
        this.$duration.value = null;
        // this.$duration.value = isRealNumber(prevEnd) ? Math.min(prevEnd, MILLIS_PER_DAY - MILLIS_PER_MINUTE) : null;
    }
    this.rawDayOffset = this.$duration.dayOffset;
    this.rawDuration =  this.$duration.value;
    this._updateTextData();
    this.emit('change', {
        type: 'change',
        property: 'dayOffset',
        originalEvent: event.originalEvent || event.originEvent || event
    });
};

TimeRange24Input.eventHandler.durationChange = function (event) {
    if (!isRealNumber(this.$offset.dayOffset) && isRealNumber(this.$duration.value)) {
        this.$offset.dayOffset = this.$duration.dayOffset;
    }
    this.rawDayOffset = this.$duration.dayOffset;
    this.rawDuration =  this.$duration.value;
    this._updateTextData();

    this.emit('change', {
        type: 'change',
        property: 'duration',
        originalEvent: event.originalEvent || event.originEvent || event
    });
};


ACore.install(TimeRange24Input);

export default TimeRange24Input;


/**
 *
 * @param {number} dayOffset
 * @param duration
 */
function normalizeValueForSubInput(dayOffset, duration) {
    // console.log('in', dayOffset, duration, 'dura' ,duration/MILLIS_PER_HOUR);
    var res = {};
    var startTime;
    var endTime;
    var moreThanDay = false;
    if (isRealNumber(dayOffset)) {
        startTime = dayOffset;
        if (isRealNumber(duration)) {
            endTime = startTime + duration;
            if (endTime >= MILLIS_PER_DAY) {
                moreThanDay = true;
            }
        }
        else {
            endTime = null;
        }
    }
    else {
        startTime = null;
    }

    // console.log("*",endTime/MILLIS_PER_HOUR, normalizeMinuteOfMillis(endTime)/MILLIS_PER_HOUR)
    if (isRealNumber(startTime)) startTime = normalizeMinuteOfMillis(startTime);
    if (isRealNumber(endTime)) endTime = normalizeMinuteOfMillis(endTime);
    if (moreThanDay && endTime < MILLIS_PER_DAY) endTime += MILLIS_PER_DAY;
    // console.log(startTime/MILLIS_PER_HOUR, endTime/MILLIS_PER_HOUR, (endTime - startTime)/MILLIS_PER_HOUR)
    res.dayOffset = startTime;
    if (isRealNumber(startTime) && isRealNumber(endTime)) {
        res.duration = endTime - startTime;
    }
    // console.log(res);
    return res;
}