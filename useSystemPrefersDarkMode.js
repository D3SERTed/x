__d("useSystemPrefersDarkMode", ["CometDarkModeSetting", "ExecutionEnvironment", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = u.useLayoutEffect,
        d = u.useState,
        m = "(prefers-color-scheme: dark)",
        p = new Set;
    if (window.matchMedia) {
        var _ = function(t) {
                p.forEach(function(e) {
                    return e(t)
                })
            },
            f = window.matchMedia(m);
        f.addListener(_)
    }

    function g(t) {
        if (!(e || (e = r("ExecutionEnvironment"))).canUseDOM) {
            var n = t();
            return n === "ENABLED" || n === "USE_SYSTEM" && o("CometDarkModeSetting").initialGuessForDarkModeOnClient
        }
        return window.matchMedia != null && window.matchMedia(m).matches
    }

    function h(e) {
        var t = d(function() {
                return g(e)
            }),
            n = t[0],
            r = t[1];
        return c(function() {
            var e = function(t) {
                r(t.matches)
            };
            return p.add(e),
                function() {
                    p.delete(e)
                }
        }, []), n
    }
    l.getSystemPrefersDarkMode = g, l.useSystemPrefersDarkMode = h
}), 98)