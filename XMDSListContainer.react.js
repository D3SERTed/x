__d("XMDSListContainer.react", ["XMDSCard.react", "XPlatReactEnvironment", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            card: {
                borderTopColor: "xkkctlj",
                borderInlineEndColor: "x1xa7n6s",
                borderBottomColor: "x1rsacje",
                borderInlineStartColor: "x140pcy2",
                borderStartStartRadius: "x1xupafa",
                borderStartEndRadius: "xajztof",
                borderEndEndRadius: "x4wgi3o",
                borderEndStartRadius: "x3rzcs5",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x1486fpl",
                borderInlineEndWidth: "x17j4th3",
                borderBottomWidth: "xh2bela",
                borderInlineStartWidth: "xzgjdc6",
                $$css: !0
            },
            cardWeb: {
                boxShadow: "x1bqluzl",
                $$css: !0
            },
            content: {
                alignItems: "x1qjc9v5",
                boxSizing: "x9f619",
                flexDirection: "xdt5ytf",
                justifyContent: "x1nhvcw1",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                position: "x1n2onr6",
                $$css: !0
            },
            contentWeb: {
                borderStartStartRadius: "x1fmog5m",
                borderStartEndRadius: "xu25z0z",
                borderEndEndRadius: "x140muxe",
                borderEndStartRadius: "xo1y3bh",
                display: "x1jfb8zj",
                isolation: "xc8icb0",
                $$css: !0
            },
            footerMargin: {
                marginBottom: "x1yztbdb",
                $$css: !0
            },
            headerMargin: {
                marginTop: "x1gslohp",
                $$css: !0
            },
            inheritBorder: {
                borderStartStartRadius: "x1fmog5m",
                borderStartEndRadius: "xu25z0z",
                borderEndEndRadius: "x140muxe",
                borderEndStartRadius: "xo1y3bh",
                $$css: !0
            }
        };

    function c(e) {
        var t = e["aria-label"],
            n = t === void 0 ? null : t,
            r = e["aria-labelledby"],
            a = e.children,
            i = e.footer,
            l = e.header,
            c = e.role,
            m = e.withoutCard,
            p = m === void 0 ? !1 : m,
            _ = e.xstyle;
        return s.jsxs(o("react-strict-dom").html.div, {
            style: _,
            children: [l, s.jsx(d, {
                hasFooter: i != null,
                hasHeader: l != null,
                withoutCard: p,
                children: s.jsx(o("react-strict-dom").html.div, {
                    style: u.inheritBorder,
                    children: s.jsx(o("react-strict-dom").html.div, {
                        "aria-label": r == null && n != null ? n : void 0,
                        "aria-labelledby": r != null ? r : void 0,
                        role: c,
                        style: [u.content, o("XPlatReactEnvironment").isWeb() && u.contentWeb],
                        children: a
                    })
                })
            }), i]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e) {
        var t = e.children,
            n = e.hasFooter,
            a = e.hasHeader,
            i = e.withoutCard,
            l = [a && u.headerMargin, n && u.footerMargin];
        return i ? s.jsx(o("react-strict-dom").html.div, {
            style: [u.inheritBorder, l],
            children: t
        }) : s.jsx(r("XMDSCard.react"), {
            xstyle: [l, u.card, o("XPlatReactEnvironment").isWeb() && u.cardWeb],
            children: t
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = c
}), 98)