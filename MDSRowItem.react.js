__d("MDSRowItem.react", ["BaseRowItem.react", "CometErrorBoundary.react", "CometPlaceholder.react", "MDSRowContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["fallback", "placeholder"],
        u = ["children", "placeholder"],
        c = ["fallback"],
        d, m = d || (d = o("react")),
        p = d.useContext,
        _ = {
            4: {
                paddingInlineEnd: "x14vy60q",
                paddingInlineStart: "xyiysdx",
                $$css: !0
            },
            8: {
                paddingInlineEnd: "x11lfxj5",
                paddingInlineStart: "x135b78x",
                $$css: !0
            },
            12: {
                paddingInlineEnd: "x1icxu4v",
                paddingInlineStart: "x25sj25",
                $$css: !0
            },
            16: {
                paddingInlineEnd: "xf159sx",
                paddingInlineStart: "xmzvs34",
                $$css: !0
            },
            24: {
                paddingInlineEnd: "xpdmqnj",
                paddingInlineStart: "x1g0dm76",
                $$css: !0
            },
            32: {
                paddingInlineEnd: "xv54qhq",
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            }
        },
        f = {
            4: {
                paddingBottom: "x1120s5i",
                paddingTop: "x1nn3v0j",
                $$css: !0
            },
            8: {
                paddingBottom: "xjkvuk6",
                paddingTop: "x1iorvi4",
                $$css: !0
            },
            12: {
                paddingBottom: "x10b6aqq",
                paddingTop: "x1yrsyyn",
                $$css: !0
            },
            16: {
                paddingBottom: "xwib8y2",
                paddingTop: "x1y1aw1k",
                $$css: !0
            },
            24: {
                paddingBottom: "xsag5q8",
                paddingTop: "xz9dl7a",
                $$css: !0
            },
            32: {
                paddingBottom: "x1l90r2v",
                paddingTop: "xyamay9",
                $$css: !0
            }
        };

    function g(t) {
        var n, o = t.ref,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = (n = p(r("MDSRowContext"))) != null ? n : {},
            d = l.spacingHorizontal,
            h = l.spacingVertical,
            y = a.fallback,
            C = a.placeholder,
            b = babelHelpers.objectWithoutPropertiesLoose(a, s);
        if (C !== void 0) {
            var v = a.children,
                S = a.placeholder,
                R = babelHelpers.objectWithoutPropertiesLoose(a, u);
            return m.jsx(g, babelHelpers.extends({}, R, {
                ref: o,
                role: "status",
                children: m.jsx(r("CometPlaceholder.react"), {
                    fallback: C != null ? C : null,
                    name: i.id,
                    children: v
                })
            }))
        }
        if (y !== void 0) {
            var L = a.fallback,
                E = babelHelpers.objectWithoutPropertiesLoose(a, c);
            return y === null ? m.jsx(r("CometErrorBoundary.react"), {
                children: m.jsx(g, babelHelpers.extends({}, E, {
                    ref: o
                }))
            }) : m.jsx(r("CometErrorBoundary.react"), {
                fallback: function(t, n) {
                    return m.jsx(g, babelHelpers.extends({}, E, {
                        ref: o,
                        children: typeof y == "function" ? y(t, n) : y
                    }))
                },
                children: m.jsx(g, babelHelpers.extends({}, E, {
                    ref: o
                }))
            })
        }
        return m.jsx(r("BaseRowItem.react"), babelHelpers.extends({}, b, {
            ref: o,
            useDeprecatedStyles: b.useDeprecatedStyles,
            xstyle: [_[d], f[h], b.xstyle],
            children: m.jsx(r("MDSRowContext").Provider, {
                value: null,
                children: b.children
            })
        }))
    }
    g.displayName = g.name + " [from " + i.id + "]";
    var h = g;
    l.default = h
}), 98)