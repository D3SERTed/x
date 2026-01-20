__d("useBaseRowA11yWrap", ["react", "useResizeObserver"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useState;

    function d(e) {
        var t = c(!1),
            n = t[0],
            o = t[1],
            a = u(function(t, n) {
                if (e) {
                    var r = n.children;
                    if (!(r.length < 2)) {
                        for (var a = null, i = !1, l = 0; l < r.length; l++) {
                            var s = r[l],
                                u = s.getBoundingClientRect();
                            if (a != null && Math.abs(u.top - a.top) >= Math.min(u.height, a.height) - 5) {
                                i = !0;
                                break
                            }
                            a = u
                        }
                        o(i)
                    }
                }
            }, [e]),
            i = r("useResizeObserver")(a);
        return [n, i]
    }
    l.default = d
}), 98)