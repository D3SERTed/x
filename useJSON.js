__d("useJSON", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useMemo;

    function u(e, t) {
        return s(function() {
            return JSON.parse(e, t)
        }, [e, t])
    }
    l.default = u
}), 98)