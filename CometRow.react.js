__d("CometRow.react", ["BaseRow.react", "CometColumnContext", "CometColumnItem.react", "CometRowContext", "CometRowItem.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["children", "paddingHorizontal", "paddingVertical", "paddingTop", "spacing", "spacingHorizontal", "spacingVertical", "xstyle"],
        u, c = u || (u = o("react")),
        d = u,
        m = d.useContext,
        p = d.useMemo,
        _ = {
            0: {
                paddingInlineEnd: "xyri2b",
                paddingInlineStart: "x1c1uobl",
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
            12: {
                paddingTop: "xz9dl7a",
                $$css: !0
            },
            16: {
                paddingTop: "xyamay9",
                $$css: !0
            }
        },
        g = {
            0: {
                paddingBottom: "x18d9i69",
                paddingTop: "xexx8yu",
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
            12: {
                paddingBottom: "xsag5q8",
                paddingTop: "xz9dl7a",
                $$css: !0
            },
            16: {
                paddingBottom: "x1l90r2v",
                paddingTop: "xyamay9",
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
        var n = t.ref,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = m(r("CometColumnContext")),
            i = m(r("CometRowContext")),
            l = (a == null ? void 0 : a.paddingHorizontal) != null ? 0 : 12,
            u = (a == null ? void 0 : a.spacing) != null ? 0 : 16,
            d = o.children,
            C = o.paddingHorizontal,
            b = C === void 0 ? l : C,
            v = o.paddingVertical,
            S = v === void 0 ? 0 : v,
            R = o.paddingTop,
            L = o.spacing,
            E = L === void 0 ? 12 : L,
            k = o.spacingHorizontal,
            I = k === void 0 ? E : k,
            T = o.spacingVertical,
            D = T === void 0 ? E : T,
            x = o.xstyle,
            $ = babelHelpers.objectWithoutPropertiesLoose(o, s),
            P = p(function() {
                return {
                    spacingHorizontal: I,
                    spacingVertical: D
                }
            }, [I, D]),
            N = c.jsx(r("BaseRow.react"), babelHelpers.extends({}, $, {
                ref: n,
                xstyle: [_[b], g[S], R != null ? f[R] : o.paddingVertical == null ? f[u] : null, h[I], y[D], x],
                children: c.jsx(r("CometRowContext").Provider, {
                    value: P,
                    children: d
                })
            }));
        return i != null ? c.jsx(r("CometRowItem.react"), {
            expanding: $.expanding,
            children: N
        }) : a != null ? c.jsx(r("CometColumnItem.react"), {
            expanding: $.expanding,
            children: N
        }) : N
    }
    C.displayName = C.name + " [from " + i.id + "]", l.default = C
}), 98)