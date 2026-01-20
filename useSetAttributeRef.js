__d("useSetAttributeRef", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e, t) {
        return s(function(n) {
            n != null && n.setAttribute(e, t)
        }, [e, t])
    }
    l.default = u
}), 98)