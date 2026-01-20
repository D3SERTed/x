__d("useCometPrerenderer", ["ServerJsRuntimeEnvironment", "emptyFunction", "react", "useCometPreloader"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useMemo,
        d = s.useState;

    function m(e) {
        e && (typeof e == "function" ? e() : e.preload())
    }

    function p(e, t, n, o, a) {
        var i;
        return [{
            isVisible: t,
            shouldPrerender: !1
        }, i = r("emptyFunction"), i, i, i, i]
    }

    function _(e, t, n, o, a) {
        var i = d(!1),
            l = i[0],
            s = i[1],
            p = d(!1),
            _ = p[0],
            f = p[1],
            g = u(function() {
                return m(n)
            }, [n]),
            h = u(function() {
                return m(o)
            }, [o]),
            y = u(function(t) {
                t === "onhoverin" && e === "tooltip" && s(!0)
            }, [e]),
            C = u(function(t) {
                (t === "onhoverin" && e === "button_aggressive" || t === "onpressin" && (e === "button" || e === "button_aggressive")) && s(!0)
            }, [e]),
            b = c(function() {
                return {
                    highSignalPreloaderCallback: C,
                    lowSignalPreloaderCallback: y
                }
            }, [C, y]),
            v = r("useCometPreloader")(e, g, h, a, b),
            S = v.onHighIntentPreloader,
            R = v.onHoverInPreloader,
            L = v.onHoverMovePreloader,
            E = v.onHoverOutPreloader,
            k = v.onPressInPreloader,
            I = u(function(e) {
                R(e)
            }, [R]),
            T = u(function(e) {
                L(e)
            }, [L]),
            D = u(function() {
                E(), s(!1)
            }, [E]),
            x = u(function(e) {
                k(e)
            }, [k]),
            $ = u(function(e) {
                S(e), f(e)
            }, [S]);
        if (e == null) {
            var P;
            return [{
                isVisible: t,
                shouldPrerender: !1
            }, P = r("emptyFunction"), P, P, P, P]
        }
        var N = {
            isVisible: t,
            shouldPrerender: l || _
        };
        return [N, I, D, x, $, T]
    }
    var f = o("ServerJsRuntimeEnvironment").isRunningServerJsRuntime() ? p : _;
    l.default = f
}), 98)