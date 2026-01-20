__d("useWebBloksCollectionStickyChildStyle", ["WebBloksCollectionHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, r = e.node,
            a = e.direction,
            i = r.getStyle("collection"),
            l = i == null || (t = i.getValues().sticky_item_config) == null ? void 0 : t.getValues();
        if (l == null) return {};
        var s = l.is_sticky,
            u = l.position;
        if (s !== !0 || u == null) return {};
        var c = o("WebBloksCollectionHelpers").getDirectionPropNames(a);
        return n = {
            position: "sticky",
            zIndex: 1
        }, n[c[u]] = 0, n
    }
    l.default = e
}), 98)