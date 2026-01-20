__d("useFadeEffect", ["clearTimeout", "react", "setTimeout", "useDoubleEffectHack_DO_NOT_USE_THIS_IS_TRACKED"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useLayoutEffect,
        d = s.useReducer,
        m = s.useRef,
        p = 1e3;

    function _(e, t) {
        switch (t.type) {
            case "start":
                return {
                    isTransitioning: !0, shouldBeVisible: t.shouldBeVisible
                };
            case "finish":
                return {
                    isTransitioning: !1, shouldBeVisible: e.shouldBeVisible
                };
            default:
                return e
        }
    }

    function f(e) {
        var t = m(null),
            n = d(_, {
                isTransitioning: !1,
                shouldBeVisible: !1
            }),
            o = n[0],
            a = o.isTransitioning,
            i = o.shouldBeVisible,
            l = n[1],
            s = m(null),
            f = m(null);
        r("useDoubleEffectHack_DO_NOT_USE_THIS_IS_TRACKED")(function() {
            return function() {
                s.current != null && r("clearTimeout")(s.current), f.current != null && window.cancelAnimationFrame(f.current)
            }
        }, []);
        var g = u(function() {
                l({
                    type: "finish"
                }), s.current != null && r("clearTimeout")(s.current), s.current = null
            }, []),
            h = u(function(e) {
                f.current != null && window.cancelAnimationFrame(f.current), f.current = window.requestAnimationFrame(function() {
                    l({
                        shouldBeVisible: e,
                        type: "start"
                    }), f.current = null, s.current != null && r("clearTimeout")(s.current), s.current = r("setTimeout")(g, p)
                })
            }, [g]),
            y = m(!1);
        c(function() {
            y.current !== e && (!e || t.current != null) && h(e), y.current = e
        }, [e, h]);
        var C = u(function(e) {
                var n = t.current;
                t.current = e, e != null ? (e.addEventListener("transitionend", g), e.addEventListener("webkitTransitionEnd", g), y.current === !0 && h(!0)) : n != null && (n.removeEventListener("transitionend", g), n.removeEventListener("webkitTransitionEnd", g))
            }, [g, h]),
            b = a || i || e;
        return [b, i, C]
    }
    l.default = f
}), 98)