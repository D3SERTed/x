__d("useDebouncedValue", ["clearTimeout", "react", "setTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useState;

    function d(e, t) {
        var n = c(e),
            o = n[0],
            a = n[1];
        return u(function() {
            var n = r("setTimeout")(function() {
                return a(e)
            }, t);
            return function() {
                return r("clearTimeout")(n)
            }
        }, [e, t]), o
    }
    l.default = d
}), 98)