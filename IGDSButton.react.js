__d("IGDSButton.react", ["CometPressable.react", "IGDSSpinner.react", "react", "react-compiler-runtime", "shouldUseIGDSPrismButton", "stylex", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["data-testid", "display", "fullWidth", "hidden", "href", "icon", "isDisabled", "isLoading", "label", "linkProps", "onClick", "onHoverEnd", "onHoverStart", "onPressStart", "ref", "role", "shouldPreloadLink", "size", "target", "variant", "xstyle"],
        s, u, c = u || (u = o("react")),
        d = {
            defaultFont: {
                fontFamily: "x1i0vuye",
                $$css: !0
            },
            fullWidth: {
                width: "xh8yej3",
                $$css: !0
            },
            hidden: {
                display: "x1s85apg",
                $$css: !0
            },
            iconLabelDisabled: {
                opacity: "xbyyjgo",
                $$css: !0
            },
            inline: {
                display: "x3nfvp2",
                $$css: !0
            },
            large: {
                height: "xn3w4p2",
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            loading: {
                color: "x19co3pv",
                opacity: "x1hc1fzr",
                ":hover_color": "x1wdvvl3",
                $$css: !0
            },
            root: {
                alignItems: "x6s0dn4",
                appearance: "xjyslct",
                backgroundColor: null,
                borderStartStartRadius: "x1obq294",
                borderStartEndRadius: "x5a5i1n",
                borderEndEndRadius: "xde0f50",
                borderEndStartRadius: "x15x8krk",
                borderTopStyle: "x1ejq31n",
                borderInlineEndStyle: "x18oe1m7",
                borderBottomStyle: "x1sy0etr",
                borderInlineStartStyle: "xstzfhl",
                boxSizing: "x9f619",
                color: "x9bdzbf",
                cursor: "x1ypdohk",
                display: "x78zum5",
                fontSize: "x1f6kntn",
                fontWeight: "xwhw2v2",
                height: "x10w6t97",
                justifyContent: "xl56j7k",
                lineHeight: "x17ydfre",
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                position: "x1n2onr6",
                textAlign: "x2b8uid",
                textOverflow: "xlyipyv",
                userSelect: "x87ps6o",
                width: "x14atkfc",
                ":active_opacity": "xcdnw81",
                $$css: !0
            }
        },
        m = {
            defaultFont: {
                fontFamily: "x1i0vuye",
                $$css: !0
            },
            fullWidth: {
                width: "xh8yej3",
                $$css: !0
            },
            hidden: {
                display: "x1s85apg",
                $$css: !0
            },
            inline: {
                display: "x3nfvp2",
                $$css: !0
            },
            large: {
                borderStartStartRadius: "x6nl9eh",
                borderStartEndRadius: "x1a5l9x9",
                borderEndEndRadius: "x7vuprf",
                borderEndStartRadius: "x1mg3h75",
                height: "xn3w4p2",
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            loading: {
                color: "x19co3pv",
                opacity: "x1hc1fzr",
                ":hover_color": "x1wdvvl3",
                $$css: !0
            },
            root: {
                alignItems: "x6s0dn4",
                appearance: "xjyslct",
                backgroundColor: null,
                borderStartStartRadius: "x1obq294",
                borderStartEndRadius: "x5a5i1n",
                borderEndEndRadius: "xde0f50",
                borderEndStartRadius: "x15x8krk",
                borderTopStyle: "x1ejq31n",
                borderInlineEndStyle: "x18oe1m7",
                borderBottomStyle: "x1sy0etr",
                borderInlineStartStyle: "xstzfhl",
                boxSizing: "x9f619",
                color: "x9bdzbf",
                cursor: "x1ypdohk",
                display: "x78zum5",
                fontSize: "x1f6kntn",
                fontWeight: "xwhw2v2",
                height: "x10w6t97",
                justifyContent: "xl56j7k",
                lineHeight: "x17ydfre",
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                position: "x1n2onr6",
                textAlign: "x2b8uid",
                textOverflow: "xlyipyv",
                userSelect: "x87ps6o",
                width: "x14atkfc",
                ":active_transition": "x5c86q",
                ":hover_transition": "x18br7mf",
                $$css: !0
            }
        },
        p = {
            destructive: {
                $$css: !0
            },
            primary: {
                $$css: !0
            },
            primary_link: {
                $$css: !0
            },
            root: {
                opacity: "xuzhngd",
                pointerEvents: "x47corl",
                $$css: !0
            },
            secondary: {
                $$css: !0
            },
            secondary_link: {
                $$css: !0
            },
            tertiary: {
                opacity: "xuzhngd",
                $$css: !0
            },
            white: {
                $$css: !0
            }
        },
        _ = {
            destructive: {
                $$css: !0
            },
            primary: {
                backgroundColor: "x1rjobew",
                $$css: !0
            },
            primary_link: {
                $$css: !0
            },
            root: {
                pointerEvents: "x47corl",
                $$css: !0
            },
            secondary: {
                backgroundColor: "x1taccy8",
                $$css: !0
            },
            secondary_link: {
                $$css: !0
            },
            tertiary: {
                color: "x1tonh2f",
                $$css: !0
            },
            white: {
                $$css: !0
            }
        },
        f = {
            destructive: {
                $$css: !0
            },
            primary: {
                color: "x559yi5",
                $$css: !0
            },
            primary_link: {
                color: "x1loumh",
                $$css: !0
            },
            secondary: {
                color: "x1b33mo8",
                $$css: !0
            },
            secondary_link: {
                color: "x16xky2k",
                $$css: !0
            },
            tertiary: {
                $$css: !0
            },
            white: {
                $$css: !0
            }
        },
        g = {
            destructive: {
                borderTopColor: "xj1v7p2",
                borderInlineEndColor: "x163q4s8",
                borderBottomColor: "x1gcu4e2",
                borderInlineStartColor: "xvz9zrv",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                color: "xkmlbd1",
                $$css: !0
            },
            primary: {
                backgroundColor: "x1tu34mt",
                ":hover_backgroundColor": "xzloghq",
                $$css: !0
            },
            primary_link: {
                $$css: !0
            },
            secondary: {
                backgroundColor: "x1gjpkn9",
                color: "x5n08af",
                ":hover_backgroundColor": "xsz8vos",
                $$css: !0
            },
            secondary_link: {
                $$css: !0
            },
            tertiary: {
                backgroundColor: "x1eedqt0",
                borderTopColor: "x1sh76gf",
                borderInlineEndColor: "x38jxt4",
                borderBottomColor: "x1iax534",
                borderInlineStartColor: "xdlpaf9",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                color: "x8stxy",
                ":hover_backgroundColor": "x198eelw",
                $$css: !0
            },
            white: {
                borderTopColor: "xc58f59",
                borderInlineEndColor: "x1uwqpi5",
                borderBottomColor: "x19hv4p6",
                borderInlineStartColor: "xqi6rai",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                color: "x9bdzbf",
                $$css: !0
            }
        },
        h = {
            destructive: {
                borderTopColor: "xj1v7p2",
                borderInlineEndColor: "x163q4s8",
                borderBottomColor: "x1gcu4e2",
                borderInlineStartColor: "xvz9zrv",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                color: "xkmlbd1",
                $$css: !0
            },
            primary: {
                backgroundColor: "x18cabeq",
                ":active_backgroundColor": "x158me93",
                ":active_transform": "xk4oym4",
                ":hover_backgroundColor": "x1uugd1q",
                $$css: !0
            },
            primary_link: {
                color: "xl0gqc1",
                fontWeight: "xr5sc7",
                ":active_color": "xlal1re",
                ":hover_color": "x14jxsvd",
                ":hover_textDecoration": "xt0b8zv",
                $$css: !0
            },
            secondary: {
                backgroundColor: "x1aavi5t",
                color: "x1h6iz8e",
                ":active_backgroundColor": "xixcex4",
                ":active_transform": "xk4oym4",
                ":hover_backgroundColor": "xl3ioum",
                $$css: !0
            },
            secondary_link: {
                color: "x11q7cde",
                fontWeight: "xr5sc7",
                ":active_color": "xf8g3cd",
                ":hover_color": "x20cjte",
                ":hover_textDecoration": "xt0b8zv",
                $$css: !0
            },
            tertiary: {
                color: "x1iiplp5",
                ":active_color": "xmyydip",
                ":active_transform": "xk4oym4",
                ":hover_color": "xc7z6d0",
                $$css: !0
            },
            white: {
                borderTopColor: "xc58f59",
                borderInlineEndColor: "x1uwqpi5",
                borderBottomColor: "x19hv4p6",
                borderInlineStartColor: "xqi6rai",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                color: "x9bdzbf",
                $$css: !0
            }
        },
        y = {
            destructive: {
                $$css: !0
            },
            primary: {
                color: "x173jzuc",
                ":hover_color": "x1yc6y37",
                $$css: !0
            },
            primary_link: {
                $$css: !0
            },
            root: {
                backgroundColor: "xjbqb8w",
                borderStartStartRadius: "xr9e8f9",
                borderStartEndRadius: "x1e4oeot",
                borderEndEndRadius: "x1ui04y5",
                borderEndStartRadius: "x6en5u8",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                display: "xt0psk2",
                height: "xt7dq6l",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                position: "x1n2onr6",
                ":hover_backgroundColor": "x1n5bzlp",
                $$css: !0
            },
            secondary: {
                color: "xqnirrm",
                ":hover_opacity": "xj34u2y",
                $$css: !0
            },
            secondary_link: {
                $$css: !0
            },
            tertiary: {
                $$css: !0
            },
            white: {
                $$css: !0
            }
        },
        C = {
            root: {
                backgroundColor: "xjbqb8w",
                borderStartStartRadius: "xr9e8f9",
                borderStartEndRadius: "x1e4oeot",
                borderEndEndRadius: "x1ui04y5",
                borderEndStartRadius: "x6en5u8",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                display: "xt0psk2",
                height: "xt7dq6l",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                position: "x1n2onr6",
                ":hover_backgroundColor": "x1n5bzlp",
                $$css: !0
            }
        },
        b = {
            destructive_deprecated: {
                ":visited_color": "x1xmgfb7",
                $$css: !0
            },
            destructive_link_deprecated: {
                ":visited_color": "x1xmgfb7",
                $$css: !0
            },
            primary: {
                ":visited_color": "xe81s16",
                $$css: !0
            },
            primary_link: {
                ":visited_color": "x1gzmzvf",
                $$css: !0
            },
            secondary: {
                ":visited_color": "x9n4tj2",
                $$css: !0
            },
            secondary_link: {
                ":visited_color": "x568u83",
                $$css: !0
            },
            tertiary: {
                ":visited_color": "xqgle23",
                $$css: !0
            },
            white: {
                ":visited_color": "xe81s16",
                $$css: !0
            },
            white_link: {
                ":visited_color": "xe81s16",
                $$css: !0
            }
        };

    function v(e, t, n) {
        var r = e === "dark" ? "light" : "dark";
        if (t) return e === "dark" ? "white" : "dark";
        switch (n) {
            case "primary":
                return "white";
            case "white":
                return "light";
            case "secondary":
            case "destructive":
            default:
                return r
        }
    }
    var S = {
            destructive_deprecated: "destructive",
            destructive_link_deprecated: "destructive",
            primary: "primary",
            primary_link: "primary",
            secondary: "secondary",
            secondary_link: "secondary",
            tertiary: "tertiary",
            white: "white",
            white_link: "white"
        },
        R = {
            destructive_deprecated: "destructive",
            destructive_link_deprecated: "destructive",
            primary: "primary",
            primary_link: "primary_link",
            secondary: "secondary",
            secondary_link: "secondary_link",
            tertiary: "tertiary",
            white: "white",
            white_link: "white"
        };

    function L(t) {
        var n = o("react-compiler-runtime").c(68),
            a, i, l, u, L, E, k, I, T, D, x, $, P, N, M, w, A, F, O, B, W, q;
        n[0] !== t ? (i = t["data-testid"], N = t.display, M = t.fullWidth, l = t.hidden, u = t.href, L = t.icon, w = t.isDisabled, A = t.isLoading, k = t.label, E = t.linkProps, I = t.onClick, T = t.onHoverEnd, D = t.onHoverStart, x = t.onPressStart, $ = t.ref, P = t.role, F = t.shouldPreloadLink, O = t.size, W = t.target, B = t.variant, q = t.xstyle, a = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = i, n[3] = l, n[4] = u, n[5] = L, n[6] = E, n[7] = k, n[8] = I, n[9] = T, n[10] = D, n[11] = x, n[12] = $, n[13] = P, n[14] = N, n[15] = M, n[16] = w, n[17] = A, n[18] = F, n[19] = O, n[20] = B, n[21] = W, n[22] = q) : (a = n[1], i = n[2], l = n[3], u = n[4], L = n[5], E = n[6], k = n[7], I = n[8], T = n[9], D = n[10], x = n[11], $ = n[12], P = n[13], N = n[14], M = n[15], w = n[16], A = n[17], F = n[18], O = n[19], B = n[20], W = n[21], q = n[22]);
        var U = N === void 0 ? "inline" : N,
            V = M === void 0 ? !1 : M,
            H = w === void 0 ? !1 : w,
            G = A === void 0 ? !1 : A,
            z = F === void 0 ? !1 : F,
            j = O === void 0 ? "small" : O,
            K = B === void 0 ? "primary" : B,
            Q = r("useCurrentDisplayMode")(),
            X;
        n[23] === Symbol.for("react.memo_cache_sentinel") ? (X = r("shouldUseIGDSPrismButton")(), n[23] = X) : X = n[23];
        var Y = X,
            J, Z, ee, te;
        n[24] !== H || n[25] !== G || n[26] !== Q || n[27] !== K ? (J = K.includes("link"), te = Y ? R[K] : S[K], Z = H || G, ee = G === !0 && c.jsx(r("IGDSSpinner.react"), {
            color: v(Q, J, te),
            position: "absolute",
            size: "small"
        }), n[24] = H, n[25] = G, n[26] = Q, n[27] = K, n[28] = J, n[29] = Z, n[30] = ee, n[31] = te) : (J = n[28], Z = n[29], ee = n[30], te = n[31]);
        var ne = ee,
            re = E != null ? E : void 0;
        if (E == null && u != null) {
            var oe;
            n[32] !== u || n[33] !== z || n[34] !== W ? (oe = {
                prefetchQueriesOnMount_I_KNOW_WHAT_IM_DOING: z,
                preloadCodeOnMount: z,
                target: W,
                url: u
            }, n[32] = u, n[33] = z, n[34] = W, n[35] = oe) : oe = n[35], re = oe
        }
        var ae;
        n[36] !== U || n[37] !== V || n[38] !== l || n[39] !== u || n[40] !== J || n[41] !== H || n[42] !== G || n[43] !== j || n[44] !== K || n[45] !== te || n[46] !== q ? (ae = Y ? [m.root, m.defaultFont, V === !0 && m.fullWidth, j === "large" && m.large, h[te], H === !0 && _.root, H === !0 && _[te], u != null && b[K], J && C.root, G === !0 && m.loading, U === "inline" && m.inline, !!l && m.hidden, q] : [d.root, d.defaultFont, V === !0 && d.fullWidth, j === "large" && d.large, g[te], J && y.root, J && y[te], H === !0 && p.root, H === !0 && p[te], u != null && b[K], G === !0 && d.loading, U === "inline" && d.inline, !!l && d.hidden, q], n[36] = U, n[37] = V, n[38] = l, n[39] = u, n[40] = J, n[41] = H, n[42] = G, n[43] = j, n[44] = K, n[45] = te, n[46] = q, n[47] = ae) : ae = n[47];
        var ie;
        n[48] !== L || n[49] !== H || n[50] !== k || n[51] !== ne || n[52] !== te ? (ie = L ? c.jsxs("span", {
            className: "x6s0dn4 x3nfvp2",
            children: [c.jsx("span", babelHelpers.extends({}, {
                0: {},
                2: {
                    className: "x1xegmmw"
                },
                1: {
                    className: "xlshs6z"
                },
                3: {
                    className: "x1xegmmw xlshs6z"
                }
            } [(k != null) << 1 | !!ne << 0], {
                children: L
            })), k]
        }) : H ? c.jsx("span", babelHelpers.extends({}, (s || (s = r("stylex"))).props([Y ? f[te] : d.iconLabelDisabled]), {
            children: k
        })) : k, n[48] = L, n[49] = H, n[50] = k, n[51] = ne, n[52] = te, n[53] = ie) : ie = n[53];
        var le;
        return n[54] !== a || n[55] !== i || n[56] !== Z || n[57] !== re || n[58] !== I || n[59] !== T || n[60] !== D || n[61] !== x || n[62] !== $ || n[63] !== P || n[64] !== ne || n[65] !== ae || n[66] !== ie ? (le = c.jsxs(r("CometPressable.react"), babelHelpers.extends({}, a, {
            cursorDisabled: Z,
            disabled: Z,
            linkProps: re,
            onHoverIn: D,
            onHoverOut: T,
            onPress: I,
            onPressIn: x,
            overlayDisabled: !0,
            ref: $,
            role: P,
            testid: void 0,
            xstyle: ae,
            children: [ie, ne]
        })), n[54] = a, n[55] = i, n[56] = Z, n[57] = re, n[58] = I, n[59] = T, n[60] = D, n[61] = x, n[62] = $, n[63] = P, n[64] = ne, n[65] = ae, n[66] = ie, n[67] = le) : le = n[67], le
    }
    l.default = L
}), 98)