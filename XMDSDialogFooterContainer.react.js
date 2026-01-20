__d("XMDSDialogFooterContainer.react", ["CDSDialogHeaderFooterContainerContext", "CometColumn.react", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useContext,
        d = {
            background: {
                backgroundColor: "x1jx94hy",
                $$css: !0
            },
            column: {
                paddingTop: "x1cnzs8",
                paddingInlineEnd: "x1xnnf8n",
                paddingBottom: "xx6bls6",
                paddingInlineStart: "x106a9eq",
                $$css: !0
            },
            root: {
                backfaceVisibility: "xlp1x4z",
                bottom: "x1ey2m1c",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                width: "xh8yej3",
                $$css: !0
            },
            sticky: {
                position: "x1n2onr6 xv7j57z",
                $$css: !0
            }
        };

    function m(t) {
        var n, o = t.children,
            a = t.sticky,
            i = t.testid,
            l = c(r("CDSDialogHeaderFooterContainerContext")),
            s = l.isInner,
            m = l.isSticky,
            p = l.showBackground,
            _ = l.xstyle,
            f = (n = a != null ? a : m) != null ? n : !0,
            g = s === !0,
            h = g && !f || !g && f;
        return h ? u.jsx("div", babelHelpers.extends({}, (e || (e = r("stylex"))).props(d.root, p === !0 && d.background, f && d.sticky, _), {
            "data-testid": void 0,
            children: u.jsx("div", {
                className: "x6ikm8r x10wlt62",
                children: u.jsx(r("CometColumn.react"), {
                    xstyle: d.column,
                    children: o
                })
            })
        })) : null
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)