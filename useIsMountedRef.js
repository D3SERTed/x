__d("useIsMountedRef", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useLayoutEffect,
        c = s.useRef;

    function d() {
        var e = c(!1);
        return u(function() {
            return e.current = !0,
                function() {
                    e.current = !1
                }
        }, []), e
    }
    l.default = d
}), 98)