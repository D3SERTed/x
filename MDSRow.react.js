__d("MDSRow.react", ["BaseRow.react", "MDSColumnContext", "MDSColumnItem.react", "MDSRowContext", "MDSRowItem.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["children", "paddingHorizontal", "paddingVertical", "paddingTop", "spacing", "spacingHorizontal", "spacingVertical", "xstyle"],
        u, c = u || (u = o("react")),
        d = u,
        m = d.useContext,
        p = d.useMemo,
        _ = {
            0: {
                $$css: !0
            },
            4: {
                paddingInlineEnd: "x11lfxj5",
                paddingInlineStart: "x135b78x",
                $$css: !0
            },
            8: {
                paddingInlineEnd: "xf159sx",
                paddingInlineStart: "xmzvs34",
                $$css: !0
            },
            10: {
                paddingInlineEnd: "x2vl965",
                paddingInlineStart: "xe2zdcy",
                $$css: !0
            },
            12: {
                paddingInlineEnd: "xpdmqnj",
                paddingInlineStart: "x1g0dm76",
                $$css: !0
            },
            16: {
                paddingInlineEnd: "xv54qhq",
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            }
        },
        f = {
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
            10: {
                paddingTop: "x889kno",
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
        g = {
            0: {
                $$css: !0
            },
            4: {
                paddingBottom: "xjkvuk6",
                paddingTop: "x1iorvi4",
                $$css: !0
            },
            8: {
                paddingBottom: "xwib8y2",
                paddingTop: "x1y1aw1k",
                $$css: !0
            },
            10: {
                paddingBottom: "x1a8lsjc",
                paddingTop: "x889kno",
                $$css: !0
            },
            12: {
                paddingBottom: "xsag5q8",
                paddingTop: "xz9dl7a",
                $$css: !0
            },
            16: {
                paddingBottom: "x1l90r2v",
                paddingTop: "xyamay9",
                $$css: !0
            },
            20: {
                paddingBottom: "xx6bls6",
                paddingTop: "x1cnzs8",
                $$css: !0
            }
        },
        h = {
            0: {
                $$css: !0
            },
            4: {
                marginInlineEnd: "x11lt19s",
                marginInlineStart: "xe9ewy2",
                $$css: !0
            },
            8: {
                marginInlineEnd: "x1lxpwgx",
                marginInlineStart: "x165d6jo",
                $$css: !0
            },
            10: {
                marginInlineEnd: "xv9t0rm",
                marginInlineStart: "x137kccz",
                $$css: !0
            },
            12: {
                marginInlineEnd: "x1ws5yxj",
                marginInlineStart: "xw01apr",
                $$css: !0
            },
            16: {
                marginInlineEnd: "x1w5wx5t",
                marginInlineStart: "x1qfufaz",
                $$css: !0
            },
            24: {
                marginInlineEnd: "xbcz3fp",
                marginInlineStart: "x18xomjl",
                $$css: !0
            },
            32: {
                marginInlineEnd: "xd9ej83",
                marginInlineStart: "x162z183",
                $$css: !0
            }
        },
        y = {
            0: {
                $$css: !0
            },
            4: {
                marginBottom: "xmgb6t1",
                marginTop: "x1kgmq87",
                $$css: !0
            },
            8: {
                marginBottom: "x4vbgl9",
                marginTop: "x1rdy4ex",
                $$css: !0
            },
            10: {
                marginBottom: "xz62fqu",
                marginTop: "x16ldp7u",
                $$css: !0
            },
            12: {
                marginBottom: "x4cne27",
                marginTop: "xifccgj",
                $$css: !0
            },
            16: {
                marginBottom: "x1wsgfga",
                marginTop: "x9otpla",
                $$css: !0
            },
            24: {
                marginBottom: "xh3wvx0",
                marginTop: "x7wgvq7",
                $$css: !0
            },
            32: {
                marginBottom: "x1oo3vh0",
                marginTop: "xwya9rg",
                $$css: !0
            }
        };

    function C(t) {
        var n, o = t.ref,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e),
            i = m(r("MDSColumnContext")),
            l = m(r("MDSRowContext")),
            u = (i == null ? void 0 : i.paddingHorizontal) != null ? 0 : 12,
            d = (i == null ? void 0 : i.spacing) != null ? 0 : 16,
            C = a.children,
            b = a.paddingHorizontal,
            v = b === void 0 ? u : b,
            S = a.paddingVertical,
            R = S === void 0 ? 0 : S,
            L = a.paddingTop,
            E = L === void 0 ? (n = a.paddingVertical) != null ? n : d : L,
            k = a.spacing,
            I = k === void 0 ? 12 : k,
            T = a.spacingHorizontal,
            D = T === void 0 ? I : T,
            x = a.spacingVertical,
            $ = x === void 0 ? I : x,
            P = a.xstyle,
            N = babelHelpers.objectWithoutPropertiesLoose(a, s),
            M = p(function() {
                return {
                    spacingHorizontal: D,
                    spacingVertical: $
                }
            }, [D, $]),
            w = c.jsx(r("BaseRow.react"), babelHelpers.extends({}, N, {
                ref: o,
                xstyle: [_[v], g[R], E != null && f[E], h[D], y[$], P],
                children: c.jsx(r("MDSRowContext").Provider, {
                    value: M,
                    children: C
                })
            }));
        return l != null ? c.jsx(r("MDSRowItem.react"), {
            expanding: N.expanding,
            children: w
        }) : i != null ? c.jsx(r("MDSColumnItem.react"), {
            expanding: N.expanding,
            children: w
        }) : w
    }
    C.displayName = C.name + " [from " + i.id + "]";
    var b = C;
    l.default = b
}), 98)