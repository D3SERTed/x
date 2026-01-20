__d("BaseDivider.react", ["react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            divider: {
                backgroundColor: "x14nfmen",
                boxSizing: "x9f619",
                height: "xjm9jq1",
                $$css: !0
            },
            reset: {
                backgroundColor: "xjbqb8w",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginBottom: "xat24cr",
                marginInlineStart: "x1lziwak",
                $$css: !0
            }
        };

    function c(e) {
        var t, n = e.ariaHidden,
            r = e.variant,
            a = e.xstyle;
        return s.jsx(o("react-strict-dom").html.hr, {
            "aria-hidden": n,
            style: [u.reset, u.divider, a, r == null || (t = r.xstyleConfig) == null ? void 0 : t.divider]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)