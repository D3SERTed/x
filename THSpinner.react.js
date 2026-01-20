__d("THSpinner.react", ["fbt", "BaseLoadingStateElement.react", "XPlatReactSVG", "range", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            large: {
                count: 12,
                length: 25,
                offset: 25,
                size: 32,
                thickness: 6
            },
            medium: {
                count: 8,
                length: 28,
                offset: 22,
                size: 24,
                thickness: 10
            },
            small: {
                count: 8,
                length: 28,
                offset: 22,
                size: 18,
                thickness: 10
            }
        },
        d = "x1rp9ifn-B",
        m = "xqng64z-B",
        p = {
            root: {
                color: "xhgddhk",
                display: "x1rg5ohu",
                $$css: !0
            },
            rootSizing: function(t) {
                return [{
                    height: t != null ? "x16ye13r" : t,
                    width: t != null ? "x5lhr3w" : t,
                    $$css: !0
                }, {
                    "--x-height": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(t),
                    "--x-width": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(t)
                }]
            },
            spin12: {
                animationDuration: "xemfg65",
                animationIterationCount: "xa4qsjk",
                animationName: "x1ka1v4i",
                animationTimingFunction: "xbv57ra",
                $$css: !0
            },
            spin8: {
                animationDuration: "xemfg65",
                animationIterationCount: "xa4qsjk",
                animationName: "xs51kk",
                animationTimingFunction: "x2a5n4e",
                $$css: !0
            }
        };

    function _(e) {
        var t = e.disableLoadingStateTracker,
            n = e.size,
            a = n === void 0 ? "medium" : n,
            i = e.xstyle,
            l = c[a],
            d = l.count,
            m = l.length,
            _ = l.offset,
            f = l.size,
            g = l.thickness;
        return u.jsx(r("BaseLoadingStateElement.react"), {
            disableLoadingStateTracker: t,
            xstyle: [p.root, i, p.rootSizing(f)],
            children: u.jsx(o("XPlatReactSVG").Svg, {
                "aria-label": s._( /*BTDS*/ "Loading..."),
                role: "img",
                viewBox: "0 0 100 100",
                xstyle: [d === 8 && p.spin8, d === 12 && p.spin12],
                children: r("range")(0, d).map(function(e) {
                    return u.jsx(o("XPlatReactSVG").Rect, {
                        fill: "currentColor",
                        height: g,
                        opacity: e / d,
                        rx: g / 2,
                        ry: g / 2,
                        transform: "rotate(" + (e - d / 4) * 360 / d + " 50 50)",
                        width: m,
                        x: 50 - g / 2 + _,
                        y: 50 - g / 2
                    }, e)
                })
            })
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 226)