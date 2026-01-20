__d("polarisNormalizeSectionalItems", ["PolarisDynamicExploreTypes", "normalizr", "polarisNormalizeGridItems"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return Object.keys(e).sort(function(e, t) {
            return Number(e) - Number(t)
        }).map(function(t) {
            return e[t]
        })
    }
    var s = new(o("normalizr")).schema.Entity("sectionalItems", {}, {
        processStrategy: function(t) {
            var e = t.layout_content,
                n = t.layout_type;
            return (n === o("PolarisDynamicExploreTypes").LAYOUT_TYPE.MEDIA_GRID || n === o("PolarisDynamicExploreTypes").LAYOUT_TYPE.DYNAMIC_GRID) && e.medias != null && !e.fill_items ? babelHelpers.extends({}, t, {
                layout_content: {
                    fill_items: e.medias.map(o("polarisNormalizeGridItems").getNormalizedGridItem)
                }
            }) : Object.values(o("PolarisDynamicExploreTypes").LAYOUT_TYPE).includes(n) && !e.medias && e.fill_items != null ? babelHelpers.extends({}, t, {
                layout_content: {
                    fill_items: e.fill_items.map(o("polarisNormalizeGridItems").getNormalizedGridItem),
                    primary_item: o("polarisNormalizeGridItems").getNormalizedGridItem(e.one_by_two_item || e.two_by_two_item)
                }
            }) : null
        }
    });

    function u(t) {
        var n = t.map(function(e, t) {
                return babelHelpers.extends({}, e, {
                    id: t
                })
            }),
            r = o("normalizr").normalize(n, [s]);
        return e(r.entities.sectionalItems).filter(function(e) {
            return e != null
        })
    }
    l.default = u
}), 98)