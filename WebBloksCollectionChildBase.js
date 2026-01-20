__d("WebBloksCollectionChildBase", ["WebBloksComponentContext", "useWebBloksCollectionChildSizes", "useWebBloksCollectionStickyChildStyle"], (function(t, n, r, o, a, i, l) {
    function e(e) {
        var t = e.collectionNode,
            n = e.extraStyles,
            a = e.node,
            i = e.scrollerRef,
            l = o("WebBloksComponentContext").useWebBloksContext(),
            s = l.renderNode,
            u = t.getValues(),
            c = u.snap,
            d = u.snap_style,
            m = u.direction,
            p = babelHelpers.extends({
                display: "inline-flex",
                width: "auto",
                height: "auto",
                overflow: "hidden"
            }, r("useWebBloksCollectionStickyChildStyle")({
                node: a,
                direction: m
            }), r("useWebBloksCollectionChildSizes")({
                node: a,
                collectionNode: t,
                scrollerRef: i
            }), n),
            _;
        return d == null || d === "pager" ? _ = "always" : _ = "normal", s(a, babelHelpers.extends({}, p, {
            scrollSnapAlign: c,
            scrollSnapStop: _
        }))
    }
    l.default = e
}), 98)