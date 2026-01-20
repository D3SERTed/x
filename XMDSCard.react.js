__d("XMDSCard.react", ["CometPressable.react", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            overflowHidden: {
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                $$css: !0
            },
            pressed: {
                opacity: "x18km98s",
                transform: "xjzqdv7",
                $$css: !0
            },
            root: {
                alignItems: "x1qjc9v5",
                borderStartStartRadius: "xk4rmqj",
                borderStartEndRadius: "xzhdlhr",
                borderEndEndRadius: "x4j2o4k",
                borderEndStartRadius: "xuyguo4",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x1epygpo",
                borderInlineEndWidth: "x91d900",
                borderBottomWidth: "x18bsr7w",
                borderInlineStartWidth: "xj39t1m",
                boxShadow: "x1irw62u",
                boxSizing: "x9f619",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                isolation: "xc8icb0",
                justifyContent: "x1nhvcw1",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                position: "x1n2onr6",
                $$css: !0
            }
        },
        d = {
            default: {
                backgroundColor: "x1jx94hy",
                borderTopColor: "xkpljb8",
                borderInlineEndColor: "x1fimh9p",
                borderBottomColor: "x1ae76x5",
                borderInlineStartColor: "x4hbd2p",
                $$css: !0
            },
            filled: {
                backgroundColor: "x1mz6kv3",
                borderTopColor: "xqtaiir",
                borderInlineEndColor: "x1lc4v28",
                borderBottomColor: "xxepxns",
                borderInlineStartColor: "xnmcyqj",
                $$css: !0
            }
        };

    function m(t) {
        var n = t.children,
            o = t.color,
            a = o === void 0 ? "default" : o,
            i = t.linkProps,
            l = t.onPress,
            s = t.ref,
            m = t.testid,
            p = t.xstyle;
        return l != null || i != null ? u.jsx(r("CometPressable.react"), {
            hideHoverOverlay: !0,
            linkProps: i,
            onPress: l,
            ref: s,
            xstyle: function(t) {
                var e = t.pressed;
                return [c.root, d[a], p, e && c.pressed]
            },
            children: n
        }) : u.jsx("div", babelHelpers.extends({
            "data-testid": void 0
        }, (e || (e = r("stylex"))).props(c.root, d[a], c.overflowHidden, p), {
            ref: s,
            children: n
        }))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)