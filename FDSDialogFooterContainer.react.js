__d("FDSDialogFooterContainer.react", ["CometColumn.react", "XPlatReactEnvironment", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            container: {
                backgroundColor: "x1jx94hy",
                borderBottomLeftRadius: "x190bdop",
                borderBottomRightRadius: "xp3hrpj",
                bottom: "x1ey2m1c",
                boxShadow: "x13xjmei",
                position: "xv7j57z",
                width: "xh8yej3",
                $$css: !0
            },
            containerNative: {
                flexShrink: "x2lah0s",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.children,
            n = e.ref,
            a = e.testid;
        return s.jsx(o("react-strict-dom").html.div, {
            "data-testid": void 0,
            ref: n,
            style: [
                [u.container], !o("XPlatReactEnvironment").isWeb() && u.containerNative
            ],
            children: s.jsx(r("CometColumn.react"), {
                paddingHorizontal: 16,
                children: t
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)