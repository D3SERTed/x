__d("useWindowEvent", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u(e, t, n) {
        n === void 0 && (n = window), s(function() {
            return n.addEventListener(e, t),
                function() {
                    n.removeEventListener(e, t)
                }
        }, [e, t, n])
    }
    l.default = u
}), 98)