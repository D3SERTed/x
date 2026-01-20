__d("IGDSPrivateArrow.react", ["BaseContextualLayerOrientationContext", "Locale", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useContext,
        d = {
            arrow: {
                backgroundColor: "xgf5ljw",
                clipPath: "xfp8t6d",
                height: "x1qx5ct2",
                position: "x10l6tqk",
                width: "x1a00udw",
                $$css: !0
            },
            arrowAbove: {
                bottom: "xqd3l62",
                insetInlineStart: "xtglan8",
                transform: "x1rbgqaq",
                width: "x1a00udw",
                $$css: !0
            },
            arrowBelow: {
                insetInlineStart: "xtglan8",
                top: "x1fur4o1",
                transform: "x1iffjtl",
                $$css: !0
            },
            arrowEnd: {
                insetInlineStart: "x1une7ec",
                top: "xwa60dl",
                transform: "x1cb1t30",
                $$css: !0
            },
            arrowStart: {
                insetInlineEnd: "x1r7nzzm",
                top: "xwa60dl",
                transform: "x1cb1t30",
                $$css: !0
            },
            invertedArrow: {
                transform: "x1lwuebi",
                $$css: !0
            }
        };

    function m(t) {
        var n = t.xstyle,
            a = c(r("BaseContextualLayerOrientationContext")),
            i = a.position;
        if (i == null) return null;
        var l = o("Locale").isRTL();
        return u.jsx("div", babelHelpers.extends({}, (e || (e = r("stylex"))).props(d.arrow, i === "above" && d.arrowAbove, i === "below" && d.arrowBelow, i === "start" && d.arrowStart, i === "start" && !l && d.invertedArrow, i === "end" && d.arrowEnd, i === "end" && l && d.invertedArrow, n)))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)