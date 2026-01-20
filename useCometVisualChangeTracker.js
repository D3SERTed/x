__d("useCometVisualChangeTracker", ["CometVisualCompletion", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useEffect,
        d = s.useRef;

    function m() {
        var e = d(null),
            t = d(null);
        return c(function() {
            return function() {
                t.current && t.current(), t.current = null, e.current = null
            }
        }, []), u(function(n) {
            if (e.current !== n && (t.current && (t.current(), t.current = null), e.current = n, n)) {
                var o = r("CometVisualCompletion").getCurrentNavigationTrace();
                o && (t.current = o.addMutationRoot(n))
            }
        }, [])
    }
    l.default = m
}), 98)