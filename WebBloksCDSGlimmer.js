__d("WebBloksCDSGlimmer", ["WebBloksStyle", "WebBloksTheme", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo,
        c = 200;

    function d(e) {
        var t, n, r, a, i, l = e.node,
            d = o("WebBloksTheme").useTheme().getTheme(),
            p = l.get("index"),
            _ = l.get("color"),
            f = _ != null ? o("WebBloksUtils").getRGBColorWithTheme(_, d) : void 0,
            g = (t = l.get("shape")) != null ? t : "rectangle",
            h = g === "circle" ? "50%" : o("WebBloksUtils").toPx(l.get("corner_radius")),
            y = l.get("dark_opacity"),
            C = (n = y == null ? void 0 : y.get("min")) != null ? n : .05,
            b = (r = y == null ? void 0 : y.get("max")) != null ? r : .15,
            v = l.get("light_opacity"),
            S = (a = v == null ? void 0 : v.get("min")) != null ? a : .3,
            R = (i = v == null ? void 0 : v.get("max")) != null ? i : .5,
            L = u(function() {
                return {
                    darkFade: o("WebBloksStyle").keyframes({
                        "0%": {
                            opacity: C
                        },
                        "100%": {
                            opacity: b
                        }
                    }),
                    lightFade: o("WebBloksStyle").keyframes({
                        "0%": {
                            opacity: S
                        },
                        "100%": {
                            opacity: R
                        }
                    })
                }
            }, [b, R, C, S]),
            E = L.darkFade,
            k = L.lightFade,
            I = d === o("WebBloksTheme").THEME.light ? k : E,
            T = d === o("WebBloksTheme").THEME.light ? S : C;
        return s.jsx("div", {
            "data-bloks-name": l.styleId,
            className: m.root,
            style: {
                animationDelay: p % 10 * c + "ms",
                animationName: I,
                backgroundColor: f,
                borderRadius: h,
                opacity: T
            }
        })
    }
    d.displayName = d.name + " [from " + i.id + "]";
    var m = o("WebBloksStyle").createStyles({
        root: {
            animationDirection: "alternate",
            animationDuration: "1s",
            animationIterationCount: "infinite",
            animationTimingFunction: "cubic-bezier(0.5, 0.0, 0.5, 1.0)",
            height: "100%",
            width: "100%",
            pointerEvents: "initial"
        }
    });
    l.default = d
}), 98)