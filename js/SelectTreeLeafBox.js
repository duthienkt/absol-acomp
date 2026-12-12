import ACore, { _, $ } from '../ACore';
import Follower from "./Follower";
import ExpTree from "./ExpTree";
import '../css/selecttreeleafmenu.css';
import SelectListBox from "./SelectListBox";
import prepareSearchForItem, { calcItemMatchScore, prepareSearchForList } from "./list/search";
import { estimateWidth14, keyStringOf } from "./utils";
import TextMeasure from "./TextMeasure";
import SearchTextInput, { SearchMultiModeInput } from "./Searcher";
import { nonAccentVietnamese } from "absol/src/String/stringFormat";
import { quickAssign } from "absol/src/HTML5/OOP";
import BrowserDetector from "absol/src/Detector/BrowserDetector";

function isBranchStatus(status) {
    return status === 'open' || status === 'close';
}

function invertStatus(status) {
    return { open: 'close', close: 'open' }[status] || 'none';
}


/***
 * @extends Follower
 * @constructor
 */
function SelectTreeLeafBox() {
    this._initControl();
    this._searchCache = {};
    this._value = null;
    this._items = [];
    this.strictValue = true;

    this.$items = [];
    this.$itemByValue = {};
    this.$selectedItem = null;

    this.$dislayItems = this.$items;
    this.$dislayItemByValue = this.$itemByValue;

    this.queryState = 'none';//none, searching, highlight
    this.hightlightedItems = [];
    this.activeHighlightedIdx = -1;

    this.$content = $('.as-select-tree-leaf-box-content', this);
    this._savedStatus = {};
    this.estimateSize = { width: 0, height: 0, lv0Width: 0 };
    if (this.cancelWaiting) this.cancelWaiting();


    /**
     * @name items
     * @memberof MSelectTreeLeafBox#
     * @type {Array}
     */


    /**
     * @name value
     * @memberof MSelectTreeLeafBox#
     */

    /**
     * @name strictMode
     * @type {boolean}
     * @memberof MSelectTreeLeafBox#
     */

    /**
     * @name selectedItem
     * @memberof MSelectTreeLeafBox#
     */

    /**
     * @type {boolean|number}
     * @name initOpened
     * @memberof MSelectTreeLeafBox#
     */
}


SelectTreeLeafBox.tag = 'SelectTreeLeafBox'.toLowerCase();

SelectTreeLeafBox.render = function () {
    var isMobile = BrowserDetector.isMobile;// && false;
    var dropdown;

    var content = {
        class: ['as-bscroller', 'as-select-list-box-scroller', 'as-select-tree-leaf-box-content'], child: []
    };
    var searchInput = SearchMultiModeInput.tag;

    if (isMobile) {
        dropdown = {
            class: ['am-modal', 'am-dropdown-box-modal'],
            child: [
                {
                    class: ['am-select-tree-leaf-box', 'am-dropdown-box', 'as-dropdown-box-common-style'],
                    child: [
                        {
                            class: 'am-dropdown-box-header',
                            child: [
                                searchInput,
                                {
                                    tag: 'button',
                                    class: 'am-dropdown-box-close-btn',
                                    child: 'span.mdi.mdi-close',
                                }
                            ]
                        },
                        content
                    ]
                }
            ],
            props: {
                isMobile: true,
                updatePosition: function () {
                    //todo:
                }
            }
        };
    }
    else {
        dropdown = {
            tag: Follower,
            class: ['as-select-tree-leaf-box', 'as-select-list-box'],
            child: [
                {
                    class: 'as-select-list-box-search-ctn',
                    child: searchInput
                },
                content
            ],
            props: {
                isMobile: false,
                anchor: [1, 6, 2, 5]
            }
        };
    }

    dropdown.attr = { tabIndex: 0 };
    dropdown.child.push('attachhook.as-dom-signal');
    dropdown.extendEvent = ['pressitem', 'close'];


    return _(dropdown);
};


SelectTreeLeafBox.prototype._initControl = function () {
    this.$closeBtn = $('.am-dropdown-box-close-btn', this);
    if (this.$closeBtn){
        this.$closeBtn.on('click', ()=> {
            this.emit('close', {target: this, type: 'close'});
        });
    }
    this.$searchInput = ($(SearchMultiModeInput.tag, this) || $(SearchTextInput.tag, this))
        .on('stoptyping', this.eventHandler.searchModify)
        .on('previous', this.eventHandler.highlightPrevious)
        .on('next', this.eventHandler.highlightNext);
};


SelectTreeLeafBox.prototype.resetSearchState = function () {
    var value = this.$searchInput.value;
    if (value.length > 0) {
        this._clearHighlight();
        this._recoverStatus();
        this.$searchInput.value = '';
        if (value.trim().length) {
            this.$content.clearChild();
            this.$content.addChild(this.$items);
            this.$dislayItems = this.$items;
            this.$dislayItemByValue = this.$itemByValue;
            this._updateSelectedItem();
        }
    }
};


SelectTreeLeafBox.prototype._findFirstLeaf = function () {
    var found = false;

    function visit(item) {
        if (item.isLeaf) {
            found = item;
            return true;
        }
        if (item.items && item.items.length > 0) {
            item.items.some(visit);
        }
        return !!found;
    }

    this._items.some(visit);
    return found;
};

SelectTreeLeafBox.prototype._makeTree = function (item, dict, savedStatus, level) {
    level = level || 0;
    var self = this;
    var status = 'none';
    var isLeaf = item.isLeaf;
    if (item.items && item.items.length > 0) {
        status = 'close';
    }
    if (isBranchStatus(status) && isBranchStatus(savedStatus[keyStringOf(item.value)])) {
        status = savedStatus[keyStringOf(item.value)];
    }
    if (status === 'close' && ((level < this.initOpened) || (this.initOpened === true))) {
        status = 'open';
    }
    var nodeElt = _({
        tag: ExpTree.tag,
        class: 'as-select-tree-leaf-item',
        on: {
            statuschange: function () {
                if (this.onStatusChange)
                    this.onStatusChange.apply(this, arguments);
            }
        }
    });
    quickAssign(nodeElt, {
        name: item.text,
        desc: item.desc,
        icon: item.icon,
        status: status,
        itemData: item,
        onStatusChange: this.updatePosition.bind(this)
    });


    if (item.noSelect) {
        nodeElt.addClass('as-no-select');
    }
    nodeElt.getNode().on({
        press: function (event) {
            if (isBranchStatus(nodeElt.status)) {
                nodeElt.status = invertStatus(nodeElt.status)
                savedStatus[keyStringOf(item.value)] = nodeElt.status;
                self.updatePosition();
            }
            else if (isLeaf && !item.noSelect) {
                self.emit('pressitem', { item: item, target: self, itemElt: nodeElt, originalEvent: event }, self);
            }
        }
    });
    if (dict) {
        if (dict[keyStringOf(item.value)] && !this.warned) {
            this.warned = true;
            console.warn(this, 'has duplicated value, element will not work correctly!', item);
        }
        dict[keyStringOf(item.value)] = nodeElt;
    }
    if (item.isLeaf) {
        nodeElt.addClass('as-is-leaf');
    }

    if (item.items && item.items.length > 0) {
        item.items.forEach(function (item1) {
            nodeElt.addChild(self._makeTree(item1, dict, savedStatus, level + 1));
        });
    }

    return nodeElt;
};

SelectTreeLeafBox.prototype._estimateItemWidth = function (item, level) {
    var width = 12;//padding
    width += 24 * level;
    width += 14.7 + 5;//toggle icon
    if (item.icon) width += 21;//icon
    width += 7 + TextMeasure.measureWidth(item.text, TextMeasure.FONT_ROBOTO, 14) + 5 + 7;//margin-text
    if (item.desc) width += 6 + TextMeasure.measureWidth(item.desc, TextMeasure.FONT_ROBOTO, 14) * 0.85;
    return Math.ceil(width);
};

SelectTreeLeafBox.prototype._estimateRawItemWidth = function (item) {
    var width = 6;//padding
    width += 21;//icon
    width += 7 + TextMeasure.measureWidth(item.text, TextMeasure.FONT_ROBOTO, 14) + 7;//margin-text
    if (item.desc) width += 6 + TextMeasure.measureWidth(item.desc, TextMeasure.FONT_ROBOTO, 14) * 0.85;
    return Math.ceil(width);
};

SelectTreeLeafBox.prototype.viewToSelected = function () {
    var selectedNode = this.$selectedItem;
    if (!selectedNode) return;
    selectedNode.scrollIntoView();
    var parent = selectedNode.getParent();
    while (parent && parent.getParent) {
        if (parent.status === 'close') {
            parent.getNode().emit('press');
        }
        parent = parent.getParent();
    }

};

SelectTreeLeafBox.prototype.viewToValue = function (value) {
    var viewNode = this.$itemByValue[keyStringOf(value)];
    if (!viewNode) return;
    viewNode.scrollIntoView();

    while (viewNode && viewNode.getParent) {
        if (viewNode.status === 'close') {
            viewNode.getNode().emit('press');
        }
        viewNode = viewNode.getParent();
    }
};

SelectTreeLeafBox.prototype._calcEstimateSize = function (items) {
    var self = this;
    var width = 0;
    var height = 0;
    var lv0Width = 0;

    function visit(item, level) {
        var itemWidth;
        itemWidth = self._estimateItemWidth(item, level);
        width = Math.max(width, itemWidth);
        if (item.isLeaf) {
            lv0Width = Math.max(lv0Width, self._estimateRawItemWidth(item));
        }
        height += 28;
        if (item.items && item.items.length) {
            item.items.forEach(function (item) {
                visit(item, level + 1);
            });
        }
    }

    items.forEach(function (item) {
        visit(item, 0);
    });

    return {
        width: width,
        height: height,
        lv0Width: lv0Width
    };
};

SelectTreeLeafBox.prototype._updateSelectedItem = function () {
    if (this.$selectedItem) {
        this.$selectedItem.removeClass('as-selected');
        this.$selectedItem = null;
    }
    this.$selectedItem = this.$dislayItemByValue[keyStringOf(this.value)];
    if (this.$selectedItem) {
        this.$selectedItem.addClass('as-selected');
    }
};

SelectTreeLeafBox.prototype.findItemByValue = function (value) {
    var holder = this.$itemByValue[keyStringOf(value)];
    if (holder) return holder.itemData;
    return null;
};

SelectTreeLeafBox.prototype.focus = SelectListBox.prototype.focus;

SelectTreeLeafBox.property = {};

SelectTreeLeafBox.eventHandler = {};


SelectTreeLeafBox.property.items = {
    /***
     * @this SelectTreeLeafBox
     * @param items
     */
    set: function (items) {
        var self = this;
        this._savedStatus = {};
        this._searchCache = {};
        items = items || [];
        this._items = items;
        this.$content.clearChild();
        this.$itemByValue = {};
        this.$dislayItemByValue = this.$itemByValue;

        this.$items = items.map(function (item) {
            return self._makeTree(item, self.$itemByValue, self._savedStatus, 0);
        });
        this.$dislayItems = this.$items;
        this.$content.addChild(this.$items);
        this.estimateSize = this._calcEstimateSize(items);
        this.addStyle('--select-list-estimate-width', this.estimateSize.width + 'px');

        this._updateSelectedItem();
        self.updatePosition();
    }, get: function () {
        return this._items;
    }
};

SelectTreeLeafBox.property.value = {
    set: function (value) {
        this._value = value;
        this._updateSelectedItem();
    }, get: function () {
        var firstLeaf;
        if (!this.strictValue || this.$itemByValue[keyStringOf(this._value)]) {
            return this._value;
        }
        else {
            firstLeaf = this._findFirstLeaf();
            if (firstLeaf) return firstLeaf.value;
            else return this._value;
        }
    }
};

SelectTreeLeafBox.property.selectedItem = {
    get: function () {
        var key = keyStringOf(this._value);
        var firstLeaf;
        if (this.$itemByValue[key]) {
            return this.$itemByValue[key].itemData;
        }
        else if (!this.strictValue) {
            return null;
        }
        else {
            firstLeaf = this._findFirstLeaf();
            if (firstLeaf) return firstLeaf;
            else return null;
        }
    }
};

SelectTreeLeafBox.property.enableSearch = SelectListBox.property.enableSearch;

SelectTreeLeafBox.prototype._search = function (query) {
    var self = this;
    var queryItem = prepareSearchForItem({ text: query });
    var minScore = Infinity;
    var maxScore = -Infinity;

    function makeScoreTree(item) {
        var holder = {
            item: item, score: calcItemMatchScore(queryItem, item), childrenScore: 0, children: []
        };
        minScore = Math.min(minScore, holder.score);
        maxScore = Math.max(maxScore, holder.score);

        var children;
        if (item.items && item.items.length > 0) {
            children = item.items.map(makeScoreTree);
            holder.children = children;
            holder.childrenScore = holder.children.reduce(function (ac, cr) {
                return Math.max(ac, cr.score, cr.childrenScore);
            }, 0);
        }
        return holder;
    }

    prepareSearchForList(this._items);
    var treeScores = this._items.map(makeScoreTree);
    var midScore = (maxScore + minScore) / 2;
    var savedStatus = {};

    function filterTree(scoredTrees, ignore) {
        return scoredTrees.filter(function (holder) {
            return ignore || holder.score >= midScore || holder.childrenScore >= midScore;
        }).map(function makeTree(holder) {
            var item = Object.assign({}, holder.item);
            if (!ignore && holder.children && holder.children.length > 0) {
                if (holder.childrenScore >= midScore) {
                    savedStatus[keyStringOf(item.value)] = 'open';
                    item.items = filterTree(holder.children, false);
                }
                else {
                    savedStatus[keyStringOf(item.value)] = 'close';
                    item.items = filterTree(holder.children, true);
                }
            }
            return item;
        });
    }

    var resultItems = filterTree(treeScores, false);
    var dict = {};
    var $items = resultItems.map(function (item) {
        return self._makeTree(item, dict, savedStatus);
    });
    return {
        $items: $items,
        items: resultItems,
        savedStatus: Object.assign({}, savedStatus),
        originSavedStatus: savedStatus,
        dict: dict
    };
}

SelectTreeLeafBox.prototype._highlight = function (text) {
    this._clearHighlight();
    var query = text.trim();
    if (query.length === 0) return;
    query = query.toLowerCase();
    query = nonAccentVietnamese(query);
    var nd = null;
    var itemData, itemText;
    for (var val in this.$itemByValue) {
        nd = this.$itemByValue[val];
        itemData = nd.itemData;
        itemText = itemData.text + '';
        if (itemData.txtLCNVN) {
            itemText = nd.txtLCNVN;
        }
        else {
            itemText = nonAccentVietnamese(itemText.toLowerCase());
            nd.txtLCNVN = itemText;
        }

        if (itemText.indexOf(query) >= 0) {
            nd.highlightedText = query;
            this.hightlightedItems.push(nd);
        }
        if (nd.status === 'close') {
            nd.status = 'open';
        }
    }
    if (this.hightlightedItems.length > 0) {
        this.activeHighlightedIdx = 0;
        this.$searchInput.countText = (this.activeHighlightedIdx + 1) + '/' + this.hightlightedItems.length;
        this.$searchInput.canNext = this.hightlightedItems.length > 1;
        this.$searchInput.canPrevious = false;
        this.hightlightedItems[this.activeHighlightedIdx].addClass('as-active-marked');
        this.viewToValue(this.hightlightedItems[this.activeHighlightedIdx].itemData.value);
    }
    else {
        this.$searchInput.countText = '0/0';
    }


}

SelectTreeLeafBox.prototype._clearHighlight = function () {
    this.hightlightedItems.forEach(function (item) {
        item.highlightedText = '';
        item.removeClass('as-active-marked');
    });
    this.hightlightedItems = [];
    this.activeHighlightedIdx = -1;
};

SelectTreeLeafBox.prototype._backupStatus = function () {
    var nd;
    for (var val in this.$itemByValue) {
        nd = this.$itemByValue[val];
        if (isBranchStatus(nd.status)) {
            this._savedStatus[val] = nd.status;
        }
    }
};


SelectTreeLeafBox.prototype._recoverStatus = function () {
    var nd;
    var savedStatus = this._savedStatus;
    for (var val in savedStatus) {
        nd = this.$itemByValue[val];
        if (!nd) continue;
        if (isBranchStatus(nd.status) && isBranchStatus(savedStatus[val])) {
            nd.status = savedStatus[val];
        }
    }
};


/***
 * @this SelectTreeLeafBox
 */
SelectTreeLeafBox.eventHandler.searchModify = function () {
    var mode = this.$searchInput.mode;
    var query = this.$searchInput.value.trim();
    var queryState = query.length === 0 ? 'none' : (mode === 'highlight' ? 'highlight' : 'searching');
    if (queryState === this.queryState && queryState === 'none') return;

    if (queryState !== 'searching') {
        this.$content.clearChild().addChild(this.$items);
        this.$dislayItemByValue = this.$itemByValue;
        this.$dislayItems = this.$items;

        if (queryState === 'highlight') {
            if (this.queryState === 'none') {
                this._backupStatus();
            }
            this._highlight(query);
        }
        else {
            this._clearHighlight();
            this._recoverStatus();
        }
        this._updateSelectedItem();
        this.updatePosition();
        this.queryState = queryState;
        return;
    }
    if (!this._searchCache[query]) {
        this._searchCache[query] = this._search(query);
    }
    var searchData = this._searchCache[query];
    searchData.savedStatus = Object.assign(searchData.savedStatus, searchData.originSavedStatus);
    // console.log(searchData)
    for (var val in searchData.dict) {
        if (isBranchStatus(searchData.dict[val].status)) {
            if (searchData.savedStatus[val]) {
                searchData.dict[val].status = searchData.savedStatus[val]
            }
        }
    }
    this.$content.clearChild()
        .addChild(searchData.$items);
    this.$dislayItemByValue = searchData.dict;
    this.$dislayItems = searchData.$items;
    this._updateSelectedItem();
    this.updatePosition();
};


SelectTreeLeafBox.eventHandler.highlightPrevious = function () {
    var currentElt = this.hightlightedItems[this.activeHighlightedIdx];
    if (currentElt) {
        currentElt.removeClass('as-active-marked');
    }
    if (this.activeHighlightedIdx <= 0) return;
    this.activeHighlightedIdx--;
    currentElt = this.hightlightedItems[this.activeHighlightedIdx];
    if (currentElt) {
        currentElt.addClass('as-active-marked');
        this.viewToValue(currentElt.itemData.value);
    }
    this.$searchInput.countText = (this.activeHighlightedIdx + 1) + '/' + this.hightlightedItems.length;
    this.$searchInput.canNext = true;
    this.$searchInput.canPrevious = this.activeHighlightedIdx > 0;

};
SelectTreeLeafBox.eventHandler.highlightNext = function () {
    var currentElt = this.hightlightedItems[this.activeHighlightedIdx];
    if (currentElt) {
        currentElt.removeClass('as-active-marked');
    }
    if (this.activeHighlightedIdx >= this.hightlightedItems.length - 1) return;
    this.activeHighlightedIdx++;
    currentElt = this.hightlightedItems[this.activeHighlightedIdx];
    console.log('currentElt', currentElt)
    if (currentElt) {
        currentElt.addClass('as-active-marked');
        this.viewToValue(currentElt.itemData.value);
    }
    this.$searchInput.countText = (this.activeHighlightedIdx + 1) + '/' + this.hightlightedItems.length;
    this.$searchInput.canNext = this.activeHighlightedIdx < this.hightlightedItems.length - 1;
    this.$searchInput.canPrevious = true;
};


ACore.install(SelectTreeLeafBox);

export default SelectTreeLeafBox;