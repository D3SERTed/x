__d("IGDSMiddleDot.react", ["IGDSText.react", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            root: {
                display: "x1rg5ohu",
                marginInlineStart: "xdwrcjd",
                marginInlineEnd: "x2fvf9",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            }
        };

    function c(e) {
        var t = e.color,
            n = e.size,
            a = n === void 0 ? "default" : n,
            i = e.xstyle;
        return s.jsx(o("react-strict-dom").html.span, {
            style: [u.root, i],
            children: s.jsx(r("IGDSText.react"), {
                color: t,
                size: "body",
                zeroMargin: !0,
                children: a === "small" ? "\xB7" : "\u2022"
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)