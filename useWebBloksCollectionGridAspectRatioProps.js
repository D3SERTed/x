__d("useWebBloksCollectionGridAspectRatioProps", ["WebBloksCollectionChildSizesLayoutReady", "WebBloksCollectionHelpers", "react"], (function(t, n, r, o, a, i, l) {
    var e, s, u, c = u || (u = o("react")),
        d = c.useEffect,
        m = c.useMemo,
        p = c.useState,
        _ = (e = (s = window.CSS) == null || s.supports == null ? void 0 : s.supports("width", "100cqw")) != null ? e : !1;

    function f(e, t, n) {
        var r, a = t.getValues(),
            i = a.direction,
            l = o("WebBloksCollectionHelpers").getDirectionPropNames(i),
            s = l.crossAxisSize,
            u = l.mainAxisSize,
            c = m(function() {
                var t = e.cell_aspect_ratio;
                return t == null ? null : i === "column" ? "1 / " + t : " " + t + " / 1"
            }, [i, e.cell_aspect_ratio]),
            f = p(null),
            g = f[0],
            h = f[1];
        return d(function() {
            var t, r, o;
            if (!_ && c != null) {
                var a = parseInt((t = n.current) == null ? void 0 : t.getBoundingClientRect()[s], 10) / ((r = e.span_count) != null ? r : 1);
                h(a * ((o = e.cell_aspect_ratio) != null ? o : 1))
            }
        }, [c, s, e.cell_aspect_ratio, e.span_count, u, n]), d(function() {
            if (g != null) {
                var e;
                (e = n.current) == null || e.dispatchEvent(o("WebBloksCollectionChildSizesLayoutReady").LAYOUT_READY_EVENT)
            }
        }, void 0), c == null ? {} : (r = {
            aspectRatio: g != null ? void 0 : c
        }, r[u] = g, r)
    }
    l.default = f
}), 98)