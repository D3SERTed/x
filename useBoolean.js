__d("useBoolean", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useState;

    function d(e) {
        var t = c(e),
            n = t[0],
            r = t[1];
        return {
            value: n,
            set: r,
            toggle: u(function() {
                return r(function(e) {
                    return !e
                })
            }, []),
            setTrue: u(function() {
                return r(!0)
            }, []),
            setFalse: u(function() {
                return r(!1)
            }, [])
        }
    }
    l.default = d
}), 98)