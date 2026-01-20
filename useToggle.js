__d("useToggle", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useState;

    function d(e) {
        e === void 0 && (e = !1);
        var t = c(e),
            n = t[0],
            r = t[1],
            o = u(function(e) {
                r(e == null ? function(e) {
                    return !e
                } : e)
            }, []);
        return [n, o]
    }
    l.default = d
}), 98)