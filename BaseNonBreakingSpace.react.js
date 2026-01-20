__d("BaseNonBreakingSpace.react", ["XPlatReactEnvironment", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            marginInlineEnd: "x1c9tiao",
            $$css: !0
        },
        c = {
            marginInlineEnd: function(t) {
                return [u, {
                    "--x-marginInlineEnd": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(t + "ch")
                }]
            }
        };

    function d(e) {
        var t = e.size;
        return o("XPlatReactEnvironment").isWeb() && t != null ? s.jsx(o("react-strict-dom").html.span, {
            style: c.marginInlineEnd(t),
            children: "\uFEFF"
        }) : s.jsx(o("react-strict-dom").html.span, {
            children: "\xA0"
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)