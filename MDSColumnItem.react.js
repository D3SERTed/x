__d("MDSColumnItem.react", ["BaseView.react", "CometErrorBoundary.react", "CometPlaceholder.react", "MDSColumnContext", "MDSColumnItemContext", "isIE11OrGreater", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["align", "children", "expanding", "fallback", "paddingHorizontal", "paddingTop", "paddingVertical", "placeholder", "verticalAlign"],
        u = ["fallback"],
        c = ["placeholder"],
        d, m, p = m || (m = o("react")),
        _ = m.useContext,
        f = {
            divider: {
                borderTopColor: "x8cjs6t",
                borderTopStyle: "x13fuv20",
                borderTopWidth: "x178xt8z",
                $$css: !0
            },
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
            firstChildDisplay: {
                display: "x1s85apg",
                $$css: !0
            },
            firstChildMargin: {
                marginTop: "xdj266r",
                $$css: !0
            },
            lastChildMargin: {
                marginBottom: "xat24cr",
                $$css: !0
            },
            root: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexShrink: "x2lah0s",
                maxWidth: "x193iq5w",
                $$css: !0
            }
        },
        g = {
            center: {
                alignItems: "x6s0dn4",
                $$css: !0
            },
            end: {
                alignItems: "xuk3077",
                $$css: !0
            },
            start: {
                alignItems: "x1cy8zhl",
                $$css: !0
            }
        },
        h = {
            4: {
                paddingInlineStart: "x135b78x",
                paddingInlineEnd: "x11lfxj5",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            8: {
                paddingInlineStart: "xmzvs34",
                paddingInlineEnd: "xf159sx",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            12: {
                paddingInlineStart: "x1g0dm76",
                paddingInlineEnd: "xpdmqnj",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            16: {
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            20: {
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            }
        },
        y = {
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
            24: {
                paddingTop: "x1p5oq8j",
                $$css: !0
            },
            40: {
                paddingTop: "x13zrc24",
                $$css: !0
            }
        },
        C = {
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
            24: {
                paddingTop: "x1p5oq8j",
                paddingBottom: "xwxc41k",
                $$css: !0
            },
            40: {
                paddingTop: "x13zrc24",
                paddingBottom: "x1t1ogtf",
                $$css: !0
            }
        },
        b = {
            4: {
                marginTop: "xr9ek0c",
                marginBottom: "xjpr12u",
                $$css: !0
            },
            8: {
                marginTop: "x1gslohp",
                marginBottom: "x12nagc",
                $$css: !0
            },
            12: {
                marginTop: "x1k70j0n",
                marginBottom: "xzueoph",
                $$css: !0
            },
            16: {
                marginTop: "x1xmf6yo",
                marginBottom: "x1e56ztr",
                $$css: !0
            },
            20: {
                marginTop: "x1anpbxc",
                marginBottom: "xyorhqc",
                $$css: !0
            },
            24: {
                marginTop: "x14vqqas",
                marginBottom: "xod5an3",
                $$css: !0
            },
            32: {
                marginTop: "xw7yly9",
                marginBottom: "x1yztbdb",
                $$css: !0
            },
            40: {
                marginTop: "x1sy10c2",
                marginBottom: "xieb3on",
                $$css: !0
            }
        },
        v = {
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
        },
        S = {
            4: {
                marginInlineStart: "xdwrcjd",
                marginInlineEnd: "x2fvf9",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            },
            8: {
                marginInlineStart: "x13fj5qh",
                marginInlineEnd: "x1xegmmw",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            },
            12: {
                marginInlineStart: "x1diwwjn",
                marginInlineEnd: "xbmvrgn",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            },
            16: {
                marginInlineStart: "xyqm7xq",
                marginInlineEnd: "x1ys307a",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            },
            20: {
                marginInlineStart: "xqsn43r",
                marginInlineEnd: "x3aesyq",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            }
        };

    function R(t) {
        var n, o, a, l, m = t.ref,
            L = babelHelpers.objectWithoutPropertiesLoose(t, e),
            E = (n = _(r("MDSColumnContext"))) != null ? n : {},
            k = L.align,
            I = k === void 0 ? (o = E.align) != null ? o : "stretch" : k,
            T = L.children,
            D = L.expanding,
            x = D === void 0 ? !1 : D,
            $ = L.fallback,
            P = L.paddingHorizontal,
            N = P === void 0 ? (a = E.paddingHorizontal) != null ? a : 0 : P,
            M = L.paddingTop,
            w = L.paddingVertical,
            A = w === void 0 ? 0 : w,
            F = L.placeholder,
            O = L.verticalAlign,
            B = O === void 0 ? "top" : O,
            W = babelHelpers.objectWithoutPropertiesLoose(L, s),
            q = _(r("MDSColumnItemContext")),
            U = q.isFirst,
            V = q.isLast,
            H = (d || (d = r("stylex"))).compose(L.xstyle),
            G = p.jsxs(p.Fragment, {
                children: [E.hasDividers === !0 && p.jsx(r("BaseView.react"), {
                    role: "separator",
                    xstyle: [f.divider, S[(l = E.paddingHorizontal) != null ? l : 0], U && f.firstChildDisplay]
                }), p.jsx(r("BaseView.react"), babelHelpers.extends({}, W, {
                    ref: m,
                    xstyle: [f.root, x && [f.expanding, r("isIE11OrGreater") && f.expandingIE11], I !== "stretch" && g[I], B !== "top" && v[B], h[N], C[A], M != null && y[M], E.spacing != null && [b[E.spacing], H.marginTop == null && U && f.firstChildMargin, H.marginBottom == null && V && f.lastChildMargin], L.xstyle],
                    children: p.jsx(r("MDSColumnContext").Provider, {
                        value: null,
                        children: T
                    })
                }))]
            });
        if ($ !== void 0) {
            var z = L.fallback,
                j = babelHelpers.objectWithoutPropertiesLoose(L, u);
            $ === null ? G = p.jsx(r("CometErrorBoundary.react"), {
                children: G
            }) : G = p.jsx(r("CometErrorBoundary.react"), {
                fallback: function(t, n) {
                    return p.jsx(R, babelHelpers.extends({}, j, {
                        ref: m,
                        children: typeof $ == "function" ? $(t, n) : $
                    }))
                },
                children: G
            })
        }
        if (F !== void 0) {
            var K = L.placeholder,
                Q = babelHelpers.objectWithoutPropertiesLoose(L, c);
            G = p.jsx(r("CometPlaceholder.react"), {
                fallback: F != null ? p.jsx(R, babelHelpers.extends({}, Q, {
                    ref: m,
                    children: F
                })) : null,
                name: i.id,
                children: G
            })
        }
        return G
    }
    R.displayName = R.name + " [from " + i.id + "]";
    var L = R;
    l.default = L
}), 98)