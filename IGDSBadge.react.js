__d("IGDSBadge.react", ["XPlatReactEnvironment", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = o("XPlatReactEnvironment").isWeb() ? {
            content: {
                boxSizing: "x9f619",
                color: "xwmz7sl",
                fontSize: "x1ncwhqj",
                fontWeight: "xo1l8bm",
                paddingTop: "xyqdw3p",
                paddingBottom: "xg8j3zb",
                paddingInlineStart: "xaso8d8",
                paddingInlineEnd: "x1gabggj",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            root: {
                backgroundColor: "x14vhib7",
                borderStartStartRadius: "xal68kn",
                borderStartEndRadius: "x51dqfy",
                borderEndEndRadius: "x1w4cqa3",
                borderEndStartRadius: "x1byqp33",
                $$css: !0
            },
            rootWithContent: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                height: "xmix8c7",
                justifyContent: "xl56j7k",
                maxWidth: "x1bby3tf",
                minWidth: "x16xo4sp",
                $$css: !0
            },
            rootWithoutContent: {
                height: "xdk7pt",
                width: "x1xc55vz",
                $$css: !0
            }
        } : {
            content: {
                color: "xy1yd91",
                paddingInlineStart: "x135b78x",
                paddingInlineEnd: "x11lfxj5",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            root: {
                backgroundColor: "x1axp8gl",
                borderStartStartRadius: "x1iwo8zk",
                borderStartEndRadius: "x1033uif",
                borderEndEndRadius: "x179ill4",
                borderEndStartRadius: "x1b60jn0",
                boxShadow: "xej9d5o",
                $$css: !0
            },
            rootWithContent: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                height: "x1qx5ct2",
                justifyContent: "xl56j7k",
                minWidth: "xt4ypqs",
                $$css: !0
            },
            rootWithoutContent: {
                height: "x1qx5ct2",
                width: "xw4jnvo",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.children,
            n = e.xstyle;
        return s.jsx(o("react-strict-dom").html.div, {
            style: [u.root, t != null ? u.rootWithContent : u.rootWithoutContent, n],
            children: t != null && s.jsx(o("react-strict-dom").html.span, {
                style: u.content,
                children: t
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)