__d("CometColumn.react", ["BaseView.react", "CometColumnContext", "CometColumnItem.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "align", "children", "expanding", "hasDividers", "paddingHorizontal", "paddingTop", "paddingVertical", "spacing", "verticalAlign", "xstyle"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useContext,
        m = c.useMemo,
        p = {
            expanding: {
                flexBasis: "x1l7klhg",
                flexGrow: "x1iyjqo2",
                flexShrink: "xs83m0k",
                minHeight: "x2lwn1j",
                $$css: !0
            },
            inner: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                minHeight: "x2lwn1j",
                $$css: !0
            },
            root: {
                boxSizing: "x9f619",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexShrink: "x2lah0s",
                maxWidth: "x193iq5w",
                $$css: !0
            }
        },
        _ = {
            0: {
                paddingTop: "xexx8yu",
                $$css: !0
            },
            4: {
                paddingTop: "x1iorvi4",
                $$css: !0
            },
            8: {
                paddingTop: "x1y1aw1k",
                $$css: !0
            },
            12: {
                paddingTop: "xz9dl7a",
                $$css: !0
            },
            16: {
                paddingTop: "xyamay9",
                $$css: !0
            },
            20: {
                paddingTop: "x1cnzs8",
                $$css: !0
            },
            40: {
                paddingTop: "x13zrc24",
                $$css: !0
            }
        },
        f = {
            4: {
                paddingTop: "x1iorvi4",
                paddingBottom: "xjkvuk6",
                $$css: !0
            },
            8: {
                paddingTop: "x1y1aw1k",
                paddingBottom: "xwib8y2",
                $$css: !0
            },
            12: {
                paddingTop: "xz9dl7a",
                paddingBottom: "xsag5q8",
                $$css: !0
            },
            16: {
                paddingTop: "xyamay9",
                paddingBottom: "x1l90r2v",
                $$css: !0
            },
            20: {
                paddingTop: "x1cnzs8",
                paddingBottom: "xx6bls6",
                $$css: !0
            },
            40: {
                paddingTop: "x13zrc24",
                paddingBottom: "x1t1ogtf",
                $$css: !0
            }
        },
        g = {
            bottom: {
                justifyContent: "x13a6bvl",
                $$css: !0
            },
            center: {
                justifyContent: "xl56j7k",
                $$css: !0
            },
            "space-between": {
                justifyContent: "x1qughib",
                $$css: !0
            }
        };

    function h(t) {
        var n = t.ref,
            o = t.align,
            a = o === void 0 ? null : o,
            i = t.children,
            l = t.expanding,
            s = l === void 0 ? !1 : l,
            c = t.hasDividers,
            h = c === void 0 ? !1 : c,
            y = t.paddingHorizontal,
            C = y === void 0 ? null : y,
            b = t.paddingTop,
            v = t.paddingVertical,
            S = v === void 0 ? 0 : v,
            R = t.spacing,
            L = R === void 0 ? null : R,
            E = t.verticalAlign,
            k = E === void 0 ? "top" : E,
            I = t.xstyle,
            T = babelHelpers.objectWithoutPropertiesLoose(t, e),
            D = d(r("CometColumnContext")),
            x = m(function() {
                return {
                    align: a,
                    hasDividers: h,
                    paddingHorizontal: C,
                    spacing: L
                }
            }, [a, h, C, L]),
            $ = u.jsx(r("BaseView.react"), babelHelpers.extends({}, T, {
                ref: n,
                xstyle: [p.root, s === !0 && p.expanding, f[S], b != null && _[b], I],
                children: u.jsx(r("BaseView.react"), {
                    xstyle: [p.inner, k !== "top" && g[k]],
                    children: u.jsx(r("CometColumnContext").Provider, {
                        value: x,
                        children: i
                    })
                })
            }));
        return D != null ? u.jsx(r("CometColumnItem.react"), {
            expanding: s != null ? s : void 0,
            children: $
        }) : $
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 98)