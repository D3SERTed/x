__d("useDelayedState", ["clearTimeout", "emptyFunction", "react", "setTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useEffect,
        d = s.useRef,
        m = s.useState;

    function p(e) {
        var t = m(e),
            n = t[0],
            o = t[1],
            a = d(null);
        c(function() {
            return function() {
                return r("clearTimeout")(a.current)
            }
        }, []);
        var i = u(function(e, t, n) {
            t === void 0 && (t = 0), n === void 0 && (n = r("emptyFunction")), r("clearTimeout")(a.current), a.current = null, t === 0 ? (o(e), n(e)) : a.current = r("setTimeout")(function() {
                o(e), n(e), a.current = null
            }, t)
        }, []);
        return [n, i]
    }
    l.default = p
}), 98)