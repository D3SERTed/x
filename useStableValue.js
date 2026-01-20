__d("useStableValue", ["I64", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (e || (e = o("react"))).useRef;

    function c(e) {
        return d(e, (s || (s = o("I64"))).equal)
    }

    function d(e, t) {
        var n = u(e);
        return t(n.current, e) || (n.current = e), n.current
    }
    l.useStableI64 = c, l.useStableValue = d
}), 98)