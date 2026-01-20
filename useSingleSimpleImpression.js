__d("useSingleSimpleImpression", ["react", "useSimpleImpression"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useRef;

    function d(e) {
        var t = c(!1),
            n = u(function() {
                t.current || (e(), t.current = !0)
            }, [e]);
        return r("useSimpleImpression")(n)
    }
    l.default = d
}), 98)