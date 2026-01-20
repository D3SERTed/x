__d("react-relay/relay-hooks/useIsMountedRef", ["react"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = e || (e = n("react")),
        s = l.useEffect,
        u = l.useRef;

    function c() {
        var e = u(!0);
        return s(function() {
            return e.current = !0,
                function() {
                    e.current = !1
                }
        }, []), e
    }
    a.exports = c
}), null)