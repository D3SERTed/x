__d("useWebBloksCollectionChildSizes", ["WebBloksCollectionChildSizesLayoutReady", "WebBloksCollectionHelpers", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    var e, s, u, c = u || (u = o("react")),
        d = c.useEffect,
        m = c.useMemo,
        p = c.useState,
        _ = (e = (s = window.CSS) == null || s.supports == null ? void 0 : s.supports("width", "100cqw")) != null ? e : !1;

    function f(e) {
        var t, n, r, a, i, l = e.node,
            s = e.collectionNode,
            u = e.scrollerRef,
            c = s.getValues(),
            f = c.direction,
            h = (t = (n = (r = l.getStyle("collection")) == null ? void 0 : r.getValues()) != null ? n : (a = l.getStyle("flex")) == null ? void 0 : a.getValues()) != null ? t : {},
            y = o("WebBloksCollectionHelpers").getDirectionPropNames(f),
            C = y.crossAxisSize,
            b = y.mainAxisSize,
            v = m(function() {
                return g({
                    width: h.width,
                    height: h.height,
                    direction: f,
                    node: l
                })
            }, [f, l, h.height, h.width]),
            S = p(null),
            R = S[0],
            L = S[1];
        return d(function() {
            var e;
            if (!_ && v.__MainAxisCqUnitBasis != null) {
                var t = (e = u.current) == null ? void 0 : e.getBoundingClientRect()[b],
                    n = v.__MainAxisCqUnitBasis;
                t != null && n != null && L(t * n)
            }
        }, [v, b, u]), d(function() {
            if (R != null) {
                var e;
                (e = u.current) == null || e.dispatchEvent(o("WebBloksCollectionChildSizesLayoutReady").LAYOUT_READY_EVENT)
            }
        }, void 0), i = {}, i[C] = v[C], i[b] = R != null ? R : v[b], i
    }
    var g = function(t) {
        var e, n, r = t.width,
            a = t.height,
            i = t.direction,
            l = t.node,
            s = o("WebBloksCollectionHelpers").getDirectionPropNames(i),
            u = s.crossAxisSize,
            c = s.mainAxisSize,
            d = (e = {}, e[c] = "auto", e[u] = "auto", e),
            m = c === "width" ? r : a,
            p = u === "width" ? r : a;
        if (p != null && (d[u] = o("WebBloksUtils").toPx(p)), m == null) return d;
        if (!o("WebBloksCollectionHelpers").hasCollectionDimensionInPct(l, c)) return m != null && (d[c] = o("WebBloksUtils").toPx(m)), d;
        var _ = (n = o("WebBloksUtils").toPercentageValue(m)) != null ? n : 1,
            f = c === "width" ? "cqw" : "cqh";
        return d[c] = "" + _ * 100 + f, d.__MainAxisCqUnitBasis = _, d
    };
    l.default = f
}), 98)