__d("useInterval", ["clearInterval", "react", "setIntervalAcrossTransitions"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d(e, t, n) {
        n === void 0 && (n = []);
        var o = c(e);
        u(function() {
            o.current = e
        }, [e]);
        var a = e != null;
        u(function() {
            if (!(!a || t <= 0)) {
                var e = r("setIntervalAcrossTransitions")(function() {
                    var e = o.current;
                    e != null && e()
                }, t);
                return function() {
                    return r("clearInterval")(e)
                }
            }
        }, [a, t].concat(n))
    }
    l.default = d
}), 98)