__d("useMatchMedia", ["ExecutionEnvironment", "FBLogger", "gkx", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = u.useLayoutEffect,
        d = u.useState;

    function m(t) {
        if (r("gkx")("20941") && !(e || (e = r("ExecutionEnvironment"))).canUseDOM) throw r("FBLogger")("useMatchMedia").mustfixThrow("useMatchMedia is not safe to use in server-side rendering. It always returns false on the server but sometimes returns true on the client. If you want to measure the viewport, please see useMatchViewport, which is safe to use in SSR.");
        var n = d(function() {
                return !!window.matchMedia && window.matchMedia(t).matches
            }),
            o = n[0],
            a = n[1];
        return c(function() {
            if (window.matchMedia) {
                var e = window.matchMedia(t),
                    n = function(t) {
                        return a(t.matches)
                    };
                return e.addListener(n),
                    function() {
                        return e.removeListener(n)
                    }
            }
        }, [t]), o
    }
    l.default = m
}), 98)