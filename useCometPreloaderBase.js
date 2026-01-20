__d("useCometPreloaderBase", ["JSScheduler", "clearTimeout", "react", "setTimeout", "setTimeoutCometInternals"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = u.useCallback,
        d = u.useEffect,
        m = u.useRef,
        p = "onfocusin",
        _ = "onhoverin",
        f = "onpressin",
        g = "onhighintent",
        h = 50;

    function y(t, n, a, i, l) {
        var s = m(null),
            u = m(null),
            y = m(null),
            C = m(null),
            b = m(null),
            v = function(n) {
                u.current = o("setTimeoutCometInternals").setTimeoutAtPriority_DO_NOT_USE((e || (e = r("JSScheduler"))).priorities.unstable_UserBlocking, n, h)
            },
            S = function(n) {
                s.current = o("setTimeoutCometInternals").setTimeoutAtPriority_DO_NOT_USE((e || (e = r("JSScheduler"))).priorities.unstable_UserBlocking, n, h)
            },
            R = function(t) {
                y.current = r("setTimeout")(t, h)
            },
            L = l != null ? l : {},
            E = L.highSignalPreloaderCallback,
            k = L.lowSignalPreloaderCallback,
            I = c(function(e) {
                if (t === "tooltip" || (t === "button" || t === "button_aggressive") && n != null) {
                    var r = function() {
                        t === "tooltip" ? (a == null || a(), E == null || E(_), n == null || n()) : (t === "button" || t === "button_aggressive") && (n == null || n()), k == null || k(_)
                    };
                    v(r)
                }
                if (t === "button_aggressive") {
                    var o = function() {
                        a == null || a(), E == null || E(_)
                    };
                    R(o)
                }
            }, [a, E, n, k, t]),
            T = c(function() {
                r("clearTimeout")(u.current), r("clearTimeout")(y.current), u.current = null, y.current = null, i && i(), C.current != null && C.current(), b.current != null && b.current()
            }, [i]),
            D = c(function(e) {
                if (t === "tooltip" || (t === "button" || t === "button_aggressive") && n != null) {
                    var r = function() {
                        t === "tooltip" || t === "button_aggressive" ? (a == null || a(), E == null || E(p), n == null || n()) : t === "button" && (n == null || n()), k == null || k(p)
                    };
                    S(r)
                }
            }, [a, E, n, k, t]),
            x = c(function() {
                r("clearTimeout")(s.current), s.current = null, C.current != null && C.current(), b.current != null && b.current(), i && i()
            }, [i]),
            $ = c(function() {
                (t === "button" || t === "button_aggressive") && (a == null || a(), E == null || E(f))
            }, [E, a, t]),
            P = c(function(t) {
                (e || (e = r("JSScheduler"))).scheduleSpeculativeCallback(function() {
                    t === !0 && (a == null || a(), n == null || n(), k == null || k(g), E == null || E(g))
                })
            }, [a, E, n, k]),
            N = c(function() {
                if (t === "button_aggressive") {
                    var e = function() {
                        a == null || a(), E == null || E(_)
                    };
                    r("clearTimeout")(y.current), R(e)
                }
            }, [a, E, t]);
        return d(function() {
            return function() {
                C.current != null && C.current(), b.current != null && b.current(), r("clearTimeout")(u.current), r("clearTimeout")(s.current), r("clearTimeout")(y.current), u.current = null, y.current = null, s.current = null
            }
        }, []), {
            onFocusInPreloader: D,
            onFocusOutPreloader: x,
            onHighIntentPreloader: P,
            onHoverInPreloader: I,
            onHoverMovePreloader: N,
            onHoverOutPreloader: T,
            onPressInPreloader: $
        }
    }
    l.default = y
}), 98)