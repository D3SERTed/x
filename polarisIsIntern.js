__d("polarisIsIntern", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e() {
        if (!window || !window.location) return !1;
        var e = window.location.pathname,
            t = "/intern";
        return e.substr(0, t.length) === t
    }
    i.default = e
}), 66)