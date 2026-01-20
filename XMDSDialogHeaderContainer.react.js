__d("XMDSDialogHeaderContainer.react", ["CDSDialogHeaderFooterContainerContext", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useContext,
        d = {
            background: {
                backgroundColor: "x1jx94hy",
                $$css: !0
            },
            header: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                flexShrink: "x2lah0s",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                justifyContent: "x1qughib",
                minHeight: "x8nclml",
                position: "x1n2onr6 xv7j57z",
                top: "x13vifvy",
                zIndex: "x1vjfegm",
                $$css: !0
            }
        };

    function m(t) {
        var n = t.addOnBottom,
            o = t.children,
            a = t.xstyle,
            i = c(r("CDSDialogHeaderFooterContainerContext")),
            l = i.showBackground,
            s = i.xstyle;
        return u.jsxs("div", babelHelpers.extends({}, (e || (e = r("stylex"))).props(d.header, l === !0 && d.background, s, a), {
            children: [o, n]
        }))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)