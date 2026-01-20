__d("BaseRowItem.react", ["BaseRowContext", "BaseView.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["expanding", "useDeprecatedStyles", "verticalAlign", "xstyle"],
        u, c = u || (u = o("react")),
        d = u.useContext,
        m = {
            expanding: {
                flexBasis: "x1r8uery",
                flexGrow: "x1iyjqo2",
                flexShrink: "xs83m0k",
                $$css: !0
            },
            expandingWithWrap: {
                flexBasis: "x1l7klhg",
                $$css: !0
            },
            item: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexShrink: "x2lah0s",
                maxWidth: "x193iq5w",
                minWidth: "xeuugli",
                $$css: !0
            },
            item_DEPRECATED: {
                maxWidth: "x193iq5w",
                minWidth: "xeuugli",
                $$css: !0
            }
        },
        p = {
            0: {
                flexBasis: "xdl72j9",
                $$css: !0
            },
            1: {
                flexBasis: "x1l7klhg",
                $$css: !0
            },
            2: {
                flexBasis: "x4pfjvb",
                $$css: !0
            },
            3: {
                flexBasis: "xnge29z",
                $$css: !0
            },
            4: {
                flexBasis: "xhnlq4v",
                $$css: !0
            },
            5: {
                flexBasis: "x15foiic",
                $$css: !0
            },
            6: {
                flexBasis: "xct282r",
                $$css: !0
            },
            7: {
                flexBasis: "x1ff4d62",
                $$css: !0
            },
            8: {
                flexBasis: "xvuwby9",
                $$css: !0
            },
            9: {
                flexBasis: "x30dmzn",
                $$css: !0
            },
            10: {
                flexBasis: "x3cfelu",
                $$css: !0
            }
        },
        _ = {
            bottom: {
                alignSelf: "xpvyfi4",
                $$css: !0
            },
            center: {
                alignSelf: "xamitd3",
                $$css: !0
            },
            stretch: {
                alignSelf: "xkh2ocl",
                $$css: !0
            },
            top: {
                alignSelf: "xqcrz7y",
                $$css: !0
            }
        };

    function f(t) {
        var n = t.ref,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = o.expanding,
            i = a === void 0 ? !1 : a,
            l = o.useDeprecatedStyles,
            u = l === void 0 ? !1 : l,
            f = o.verticalAlign,
            g = o.xstyle,
            h = babelHelpers.objectWithoutPropertiesLoose(o, s),
            y = d(r("BaseRowContext")),
            C = y.columns,
            b = y.wrap;
        return c.jsx(r("BaseView.react"), babelHelpers.extends({}, h, {
            ref: n,
            xstyle: [u ? m.item_DEPRECATED : m.item, i && m.expanding, i && b !== "none" && m.expandingWithWrap, C > 0 && p[C], f != null && _[f], g]
        }))
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)