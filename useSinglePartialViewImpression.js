__d("useSinglePartialViewImpression", ["react", "usePartialViewImpression"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useRef;

    function d(e) {
        var t = e.onImpressionEnd,
            n = e.onImpressionStart,
            o = c(!1),
            a = c(!1),
            i = u(function(e) {
                a.current !== !0 && (t && t(e), a.current = !0)
            }, [t]),
            l = u(function(e) {
                o.current !== !0 && (n && n(e), o.current = !0)
            }, [n]);
        return r("usePartialViewImpression")({
            onImpressionEnd: i,
            onImpressionStart: l
        })
    }
    l.default = d
}), 98)