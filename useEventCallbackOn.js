__d("useEventCallbackOn", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u(e, t, n) {
        s(function() {
            return e.addEventListener(t, n),
                function() {
                    e.removeEventListener(t, n)
                }
        }, [e, t, n])
    }
    l.default = u
}), 98)