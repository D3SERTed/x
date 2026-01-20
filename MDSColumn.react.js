__d("MDSColumn.react", ["BaseView.react", "MDSColumnContext", "MDSColumnItem.react", "MDSColumnItemContext", "isIE11OrGreater", "react"], (function(t, n, r, o, a, i, l) {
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
            expandingIE11: {
                flexBasis: "xdl72j9",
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
            L = t.spacing,
            E = L === void 0 ? null : L,
            k = t.verticalAlign,
            I = k === void 0 ? "top" : k,
            T = t.xstyle,
            D = babelHelpers.objectWithoutPropertiesLoose(t, e),
            x = d(r("MDSColumnContext")),
            $ = m(function() {
                return {
                    align: a,
                    hasDividers: h,
                    paddingHorizontal: C,
                    spacing: E
                }
            }, [a, h, C, E]),
            P = u.jsx(r("BaseView.react"), babelHelpers.extends({}, D, {
                ref: n,
                xstyle: [p.root, s === !0 && [p.expanding, r("isIE11OrGreater") && p.expandingIE11], f[S], b != null && _[b], T],
                children: u.jsx(r("BaseView.react"), {
                    xstyle: [p.inner, I !== "top" && g[I]],
                    children: u.jsx(r("MDSColumnContext").Provider, {
                        value: $,
                        children: R(i)
                    })
                })
            }));
        return x != null ? u.jsx(r("MDSColumnItem.react"), {
            expanding: s != null ? s : void 0,
            children: P
        }) : P
    }
    h.displayName = h.name + " [from " + i.id + "]";
    var y = h,
        C = {
            isFirst: !0,
            isLast: !1
        },
        b = {
            isFirst: !1,
            isLast: !0
        },
        v = {
            isFirst: !0,
            isLast: !0
        },
        S = {
            isFirst: !1,
            isLast: !1
        };

    function R(e) {
        return u.Children.toArray(e).map(function(e, t, n) {
            var o = t === 0,
                a = t === n.length - 1,
                i = o && a ? v : o ? C : a ? b : S;
            return u.jsx(r("MDSColumnItemContext").Provider, {
                value: i,
                children: e
            }, t)
        })
    }
    l.default = y
}), 98)