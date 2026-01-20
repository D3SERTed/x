__d("XMDSGlimmer.react", ["BaseLoadingStateElement.react", "react", "useCurrentDisplayMode", "useVisibilityObserver"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useState,
        m = "x2fr1v2-B",
        p = "x2fr1v2-B",
        _ = "x12ve19h-B",
        f = "x12ve19h-B",
        g = {
            animationDelay: "xvo38ju",
            $$css: !0
        },
        h = {
            animationDelay: function(t) {
                return [g, {
                    "--x-animationDelay": (function(e) {
                        return typeof e == "number" ? e + "ms" : e != null ? e : void 0
                    })(t % 10 * 200 + "ms")
                }]
            },
            circle: {
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                $$css: !0
            },
            dark: {
                animationName: "xbql7jm",
                backgroundColor: "x10l5999",
                opacity: "xzl3qmq",
                $$css: !0
            },
            darkOnWhiteBackground: {
                animationName: "x1hx36qn",
                backgroundColor: "x13a6qad",
                opacity: "x1bu4zmy",
                $$css: !0
            },
            light: {
                animationName: "xbql7jm",
                backgroundColor: "x10l5999",
                opacity: "xzl3qmq",
                $$css: !0
            },
            lightOnWhiteBackground: {
                animationName: "x1hx36qn",
                backgroundColor: "x13a6qad",
                opacity: "x1bu4zmy",
                $$css: !0
            },
            paused: {
                animationPlayState: "xorstpt",
                $$css: !0
            },
            root: {
                animationDirection: "xpz12be",
                animationDuration: "x1q3qbx4",
                animationIterationCount: "xa4qsjk",
                animationTimingFunction: "x3kn0hh",
                borderStartStartRadius: "x18a5s7t",
                borderStartEndRadius: "x2wv2di",
                borderEndEndRadius: "x1v8jt1",
                borderEndStartRadius: "xy21cdz",
                $$css: !0
            }
        };

    function y(e, t) {
        return e === "dark" ? t ? h.darkOnWhiteBackground : h.dark : t ? h.lightOnWhiteBackground : h.light
    }

    function C(e) {
        var t = e.index,
            n = t === void 0 ? 0 : t,
            o = e.onWhiteBackground,
            a = o === void 0 ? !1 : o,
            i = e.shape,
            l = i === void 0 ? "rectangle" : i,
            u = e.xstyle,
            m = r("useCurrentDisplayMode")(),
            p = d(!0),
            _ = p[0],
            f = p[1],
            g = c(function(e) {
                var t = e.hiddenReason;
                t !== "COMPONENT_UNMOUNTED" && f(!0)
            }, []),
            C = c(function() {
                f(!1)
            }, []),
            b = r("useVisibilityObserver")({
                onHidden: g,
                onVisible: C
            }),
            v = y(m, a);
        return s.jsx(r("BaseLoadingStateElement.react"), {
            ref: b,
            xstyle: [h.root, v, _ && h.paused, l === "circle" && h.circle, u, h.animationDelay(n)]
        })
    }
    C.displayName = C.name + " [from " + i.id + "]", l.default = C
}), 98)