__d("PolarisDynamicExploreGridPositionUtils", ["PolarisDynamicExploreMediaHelpers", "PolarisDynamicExploreTypes"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        return e === o("PolarisDynamicExploreMediaHelpers").GRID_ITEM_POSITION.LEFT ? {
            column: 0,
            row: n
        } : t === o("PolarisDynamicExploreMediaHelpers").GRID_ITEM_SIZE.ONE_BY_TWO ? {
            column: 2,
            row: n
        } : {
            column: 1,
            row: n
        }
    }

    function s(e, t, n, r) {
        if (t === o("PolarisDynamicExploreMediaHelpers").GRID_ITEM_POSITION.NONE) return {
            column: e,
            row: r
        };
        var a = t === o("PolarisDynamicExploreMediaHelpers").GRID_ITEM_POSITION.LEFT;
        if (n === o("PolarisDynamicExploreMediaHelpers").GRID_ITEM_SIZE.ONE_BY_TWO) {
            var i = r + Math.floor(e / 2),
                l = (a ? 1 : 0) + e % 2;
            return {
                column: l,
                row: i
            }
        }
        return {
            column: a ? 2 : 0,
            row: r + e
        }
    }

    function u(e) {
        return e.layout_type !== o("PolarisDynamicExploreTypes").LAYOUT_TYPE.MEDIA_GRID ? 2 : 1
    }
    l.getPrimaryItemPosition = e, l.getFillItemPosition = s, l.getNumRowsInSection = u
}), 98)