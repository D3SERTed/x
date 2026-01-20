__d("useMatchViewport", ["CometSSRViewportHints", "ExecutionEnvironment", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = u.useLayoutEffect,
        d = u.useState;

    function m(t, n, a, i) {
        i === void 0 && (i = !1);
        var l = d(function() {
                if (!(e || (e = r("ExecutionEnvironment"))).canUseDOM) {
                    var i = o("CometSSRViewportHints").getDimension(n);
                    return i != null ? o("CometSSRViewportHints").check[t](i, a) : !1
                }
                return !!window.matchMedia && window.matchMedia(p(t, n, a)).matches
            }),
            s = l[0],
            u = l[1];
        return (e || (e = r("ExecutionEnvironment"))).canUseDOM || o("CometSSRViewportHints").addUseMatchViewportResult(n, a, t, s), c(function() {
            if (window.matchMedia) {
                var e = p(t, n, a),
                    r = window.matchMedia(e),
                    o = function(t) {
                        return u(t.matches)
                    };
                return r.addListener(o), i && u(r.matches),
                    function() {
                        return r.removeListener(o)
                    }
            }
        }, [t, n, a, i]), s
    }

    function p(e, t, n) {
        return "(" + e + "-" + t + ": " + n + "px)"
    }
    l.default = m
}), 98)