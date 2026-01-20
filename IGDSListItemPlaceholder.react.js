__d("IGDSListItemPlaceholder.react", ["IGDSBox.react", "IGDSGlimmer.react", "react", "react-compiler-runtime", "stylex", "vc-tracker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            root: {
                alignItems: "x6s0dn4",
                boxSizing: "x9f619",
                display: "x78zum5",
                flexDirection: "x1q0g3np",
                $$css: !0
            },
            subtextBar: {
                width: "x19v3vle",
                $$css: !0
            },
            subtextBarFullWidth: {
                width: "x1oux285",
                $$css: !0
            },
            textBar: {
                borderStartStartRadius: "xjwep3j",
                borderStartEndRadius: "x1t39747",
                borderEndEndRadius: "x1wcsgtt",
                borderEndStartRadius: "x1pczhz8",
                height: "x1v9usgg",
                width: "xb172dh",
                $$css: !0
            },
            textBarFullWidth: {
                width: "x1f9tj09",
                $$css: !0
            }
        },
        d = {
            elevatedHighlightBackground: {
                backgroundColor: "x1hmx34t",
                $$css: !0
            },
            highlightBackground: {
                backgroundColor: "x19g9edo",
                $$css: !0
            }
        },
        m = {
            large: {
                height: "xnnlda6",
                width: "x15yg21f",
                $$css: !0
            },
            medium: {
                height: "xn3w4p2",
                width: "x187nhsf",
                $$css: !0
            },
            root: {
                alignItems: "x6s0dn4",
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                $$css: !0
            },
            small: {
                height: "x10w6t97",
                width: "x1td3qas",
                $$css: !0
            }
        },
        p = {
            large: {
                paddingTop: "x1y1aw1k",
                paddingBottom: "xwib8y2",
                $$css: !0
            },
            medium: {
                paddingTop: "x1iorvi4",
                paddingBottom: "xjkvuk6",
                $$css: !0
            },
            root: {
                boxSizing: "x9f619",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                justifyContent: "x1qughib",
                marginInlineStart: "x1diwwjn",
                $$css: !0
            },
            small: {
                paddingTop: "xexx8yu",
                paddingBottom: "x18d9i69",
                $$css: !0
            }
        };

    function _(t) {
        var n = o("react-compiler-runtime").c(29),
            a = t.color,
            i = t.fullWidth,
            l = t.index,
            s = t.paddingX,
            _ = t.paddingY,
            f = t.size,
            g = a === void 0 ? "highlightBackground" : a,
            h = s === void 0 ? 4 : s,
            y = _ === void 0 ? 2 : _,
            C = f === void 0 ? "medium" : f,
            b = m[C],
            v = d[g],
            S;
        n[0] !== b || n[1] !== v ? (S = [m.root, b, v], n[0] = b, n[1] = v, n[2] = S) : S = n[2];
        var R;
        n[3] !== l || n[4] !== S ? (R = u.jsx(r("IGDSGlimmer.react"), {
            index: l,
            xstyle: S
        }), n[3] = l, n[4] = S, n[5] = R) : R = n[5];
        var L;
        n[6] !== C ? (L = (e || (e = r("stylex"))).props(p.root, p[C], m[C]), n[6] = C, n[7] = L) : L = n[7];
        var E = d[g],
            k = i === !0 && c.textBarFullWidth,
            I;
        n[8] !== E || n[9] !== k ? (I = [c.textBar, E, k], n[8] = E, n[9] = k, n[10] = I) : I = n[10];
        var T;
        n[11] !== l || n[12] !== I ? (T = u.jsx(r("IGDSGlimmer.react"), {
            index: l,
            xstyle: I
        }), n[11] = l, n[12] = I, n[13] = T) : T = n[13];
        var D = d[g],
            x = i === !0 && c.subtextBarFullWidth,
            $;
        n[14] !== D || n[15] !== x ? ($ = [c.textBar, c.subtextBar, D, x], n[14] = D, n[15] = x, n[16] = $) : $ = n[16];
        var P;
        n[17] !== l || n[18] !== $ ? (P = u.jsx(r("IGDSGlimmer.react"), {
            index: l,
            xstyle: $
        }), n[17] = l, n[18] = $, n[19] = P) : P = n[19];
        var N;
        n[20] !== T || n[21] !== P || n[22] !== L ? (N = u.jsxs("div", babelHelpers.extends({}, L, {
            children: [T, P]
        })), n[20] = T, n[21] = P, n[22] = L, n[23] = N) : N = n[23];
        var M;
        return n[24] !== h || n[25] !== y || n[26] !== N || n[27] !== R ? (M = u.jsxs(r("IGDSBox.react"), babelHelpers.extends({}, r("vc-tracker").VisualCompletionAttributes.LOADING_STATE, {
            paddingX: h,
            paddingY: y,
            xstyle: c.root,
            children: [R, N]
        })), n[24] = h, n[25] = y, n[26] = N, n[27] = R, n[28] = M) : M = n[28], M
    }
    l.default = _
}), 98)