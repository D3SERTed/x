__d("useWebBloksAnalytics", ["react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d(e, t) {
        var n = c(null),
            r = e.analytics;
        return u(function() {
            var e = r == null ? void 0 : r.subscribe(t),
                n = r == null ? void 0 : r.subscribeFrameRate();
            return function() {
                n == null || n(), e == null || e()
            }
        }, [r, t, n]), n
    }
    l.default = d
}), 98)