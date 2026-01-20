__d("useDynamicCallbackDANGEROUS", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useLayoutEffect,
        d = s.useRef;

    function m(e) {
        var t = d(e);
        return c(function() {
            t.current = e
        }, [e]), u(function() {
            return t.current.apply(t, arguments)
        }, [])
    }
    l.default = m
}), 98)