__d("CometSVGIcon.react", ["BaseIsDecorativeContext", "BaseSVGIcon.react", "react", "stylex", "useCometIconColors"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "color", "inline", "shadow", "size"],
        s, u, c = u || (u = o("react")),
        d = u,
        m = d.useContext,
        p = d.useId,
        _ = {
            color: function(t) {
                return [{
                    color: t != null ? "x14rh7hd" : t,
                    $$css: !0
                }, {
                    "--x-color": t != null ? t : void 0
                }]
            },
            icon: {
                display: "x1lliihq",
                forcedColorAdjust: "x1tzjh5l",
                transitionDuration: "x1k90msu",
                transitionProperty: "x2h7rmj",
                transitionTimingFunction: "x1qfuztq",
                $$css: !0
            },
            inline: {
                display: "x1rg5ohu",
                $$css: !0
            },
            shadow: {
                filter: "x1ssd25i",
                $$css: !0
            }
        };

    function f(t) {
        var n = p(),
            o = r("useCometIconColors")(),
            a = m(r("BaseIsDecorativeContext")),
            i = a === !0 ? !0 : void 0;
        if (t.viewBox === void 0) {
            var l = t.alt,
                u = t.color,
                d = t.component,
                f = t.inline,
                g = f === void 0 ? !1 : f,
                h = t.shadow,
                y = h === void 0 ? !1 : h,
                C = t.size;
            return c.jsx(r("BaseSVGIcon.react"), {
                alt: l,
                color: o[u],
                icon: d,
                size: C,
                xstyle: [_.icon, g && _.inline, y && _.shadow]
            })
        } else {
            var b = t.children,
                v = t.color,
                S = t.inline,
                R = S === void 0 ? !1 : S,
                L = t.shadow,
                E = L === void 0 ? !1 : L,
                k = t.size,
                I = babelHelpers.objectWithoutPropertiesLoose(t, e),
                T = [],
                D;
            return v != null && typeof v != "string" && c.isValidElement(v) && (T.push(c.cloneElement(v, {
                id: n,
                key: "1",
                suppressHydrationWarning: !0
            })), D = "url(#" + n + ")"), c.jsxs("svg", babelHelpers.extends({}, I, (s || (s = r("stylex"))).props([_.icon, R && _.inline, E && _.shadow, typeof v == "string" && _.color(o[v])]), {
                "aria-hidden": i,
                fill: D != null ? D : "currentColor",
                height: k,
                width: k,
                children: [T.length > 0 ? c.jsx("defs", {
                    children: T
                }) : void 0, b]
            }))
        }
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)