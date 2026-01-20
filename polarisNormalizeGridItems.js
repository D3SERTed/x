__d("polarisNormalizeGridItems", ["PolarisDynamicExploreTypes"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n;
        if (((t = e[o("PolarisDynamicExploreTypes").ITEM_TYPE.CHANNEL]) == null ? void 0 : t.channel_id) != null) {
            var r;
            e[(r = o("PolarisDynamicExploreTypes")).ITEM_TYPE.CHANNEL].id = e[r.ITEM_TYPE.CHANNEL].channel_id, e[r.ITEM_TYPE.CHANNEL] = babelHelpers.extends({}, e[r.ITEM_TYPE.CHANNEL], e[r.ITEM_TYPE.CHANNEL].media)
        }((n = e[o("PolarisDynamicExploreTypes").ITEM_TYPE.CLIPS]) == null ? void 0 : n.items) != null && e[o("PolarisDynamicExploreTypes").ITEM_TYPE.CLIPS].items.length > 0 && (e[o("PolarisDynamicExploreTypes").ITEM_TYPE.CLIPS] = babelHelpers.extends({}, e[o("PolarisDynamicExploreTypes").ITEM_TYPE.CLIPS], e[o("PolarisDynamicExploreTypes").ITEM_TYPE.CLIPS].items[0].media));
        var a = Object.keys(e)[0];
        return babelHelpers.extends({}, e[a], {
            item_type: a
        })
    }
    l.getNormalizedGridItem = e
}), 98)