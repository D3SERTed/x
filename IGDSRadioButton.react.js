__d("IGDSRadioButton.react", ["BaseRadio.react", "CometPressable.react", "IGDSBox.react", "IGDSRadioButtonGroupContext", "IGDSTextVariants.react", "react", "react-compiler-runtime", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useContext,
        d = {
            container: {
                alignItems: "x6s0dn4",
                cursor: "x1ypdohk",
                display: "x78zum5",
                width: "xh8yej3",
                $$css: !0
            },
            containerBorder: {
                borderStartStartRadius: "x51soum",
                borderStartEndRadius: "x1p52sp3",
                borderEndEndRadius: "xkyogvf",
                borderEndStartRadius: "xluoswm",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x5see2y",
                borderInlineEndWidth: "x16hg961",
                borderBottomWidth: "x1pzews7",
                borderInlineStartWidth: "x1x3agtl",
                paddingTop: "x134lwj9",
                paddingBottom: "x1i2zvha",
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            containerBorderSelected: {
                borderTopColor: "xskfcea",
                borderInlineEndColor: "x15l7z82",
                borderBottomColor: "x1rx6pd",
                borderInlineStartColor: "xc5vvuh",
                $$css: !0
            },
            containerBorderUnselected: {
                borderTopColor: "x5ur3kl",
                borderInlineEndColor: "x6usi7g",
                borderBottomColor: "x1bs97v6",
                borderInlineStartColor: "x18dxpii",
                $$css: !0
            },
            flex: {
                display: "x78zum5",
                $$css: !0
            },
            flexGrow: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                flexGrow: "x1iyjqo2",
                height: "x5yr21d",
                $$css: !0
            },
            justifyContentBetween: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                justifyContent: "x1qughib",
                $$css: !0
            },
            radio: {
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                boxSizing: "x9f619",
                display: "x1rg5ohu",
                flexShrink: "x2lah0s",
                height: "xxk0z11",
                lineHeight: "xzl6hoh",
                position: "x1n2onr6",
                width: "xvy4d1p",
                $$css: !0
            },
            radio18: {
                height: "xmix8c7",
                lineHeight: "x43xycs",
                width: "x1xp8n7a",
                $$css: !0
            },
            radio24: {
                height: "xxk0z11",
                lineHeight: "xzl6hoh",
                width: "xvy4d1p",
                $$css: !0
            },
            radioDisabledOff: {
                borderTopColor: "xp7kkzq",
                borderInlineEndColor: "xg2x9yw",
                borderBottomColor: "x1t79mt2",
                borderInlineStartColor: "xr7j8pl",
                $$css: !0
            },
            radioDisabledOn: {
                borderTopColor: "x985mu0",
                borderInlineEndColor: "x12giypc",
                borderBottomColor: "x10k5g1p",
                borderInlineStartColor: "x16wkspu",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x5see2y",
                borderInlineEndWidth: "x16hg961",
                borderBottomWidth: "x1pzews7",
                borderInlineStartWidth: "x1x3agtl",
                $$css: !0
            },
            radioInnerCircle: {
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                position: "x10l6tqk",
                $$css: !0
            },
            radioInnerCircle18: {
                height: "x170jfvy",
                lineHeight: "x176z0tx",
                width: "x1fsd2vl",
                $$css: !0
            },
            radioInnerCircle24: {
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                height: "x1v9usgg",
                lineHeight: "x11tcksd",
                position: "x10l6tqk",
                width: "x6jxa94",
                $$css: !0
            },
            radioSelected: {
                borderTopColor: "x1doi54r",
                borderInlineEndColor: "x1smugu",
                borderBottomColor: "x1o8sqj6",
                borderInlineStartColor: "x1rxo6v6",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x5see2y",
                borderInlineEndWidth: "x16hg961",
                borderBottomWidth: "x1pzews7",
                borderInlineStartWidth: "x1x3agtl",
                $$css: !0
            },
            radioSelectedInnerCircle: {
                backgroundColor: "x15c3nr2",
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                $$css: !0
            },
            radioSelectedInnerCircleDisabled: {
                backgroundColor: "xg0fgvc",
                $$css: !0
            },
            radioUnselected: {
                borderTopColor: "xf6sqap",
                borderInlineEndColor: "x1ufpczo",
                borderBottomColor: "xtyxrdr",
                borderInlineStartColor: "x1w61qkc",
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x5see2y",
                borderInlineEndWidth: "x16hg961",
                borderBottomWidth: "x1pzews7",
                borderInlineStartWidth: "x1x3agtl",
                $$css: !0
            }
        };

    function m(t) {
        var n, a = o("react-compiler-runtime").c(68),
            i = t["aria-label"],
            l = t.isChecked,
            s = t.isDisabled,
            m = t.label,
            p = t.labelOverride,
            _ = t.name,
            f = t.onChange,
            g = t.radioAlignment,
            h = t.showBorder,
            y = t.sublabel,
            C = t.testid,
            b = t.value,
            v = s === void 0 ? !1 : s,
            S = g === void 0 ? "start" : g,
            R = h === void 0 ? !1 : h,
            L = y === void 0 ? null : y,
            E;
        a[0] !== _ ? (E = (_ == null ? void 0 : _.toString()) || "", a[0] = _, a[1] = E) : E = a[1];
        var k = "IGDSRadioButton" + E + b,
            I = (n = c(r("IGDSRadioButtonGroupContext"))) != null ? n : {
                selectedValue: null,
                setSelectedValue: null,
                showGroupBorder: !1
            },
            T = I.selectedValue,
            D = I.setSelectedValue,
            x = I.showGroupBorder,
            $ = l;
        T != null && ($ = b === T);
        var P;
        a[2] !== f || a[3] !== D || a[4] !== b ? (P = function() {
            D != null ? D(b) : f != null && f(b)
        }, a[2] = f, a[3] = D, a[4] = b, a[5] = P) : P = a[5];
        var N = P,
            M;
        a[6] !== $ || a[7] !== m || a[8] !== x ? (M = m != null && u.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
            color: x === !0 && $ === !1 ? "secondaryText" : "primaryText",
            children: m
        }), a[6] = $, a[7] = m, a[8] = x, a[9] = M) : M = a[9];
        var w = M,
            A;
        a[10] !== $ || a[11] !== x || a[12] !== L ? (A = L != null && u.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
            color: x === !0 && $ === !1 ? "tertiaryText" : "secondaryText",
            children: L
        }), a[10] = $, a[11] = x, a[12] = L, a[13] = A) : A = a[13];
        var F = A;
        if (F !== !1 && w !== !1) {
            var O;
            a[14] !== S ? (O = {
                0: {},
                1: {
                    className: "x1hm9lzh"
                }
            } [(S === "start") << 0], a[14] = S, a[15] = O) : O = a[15];
            var B;
            a[16] !== w || a[17] !== F ? (B = u.jsxs(r("IGDSBox.react"), {
                direction: "column",
                rowGap: 2,
                children: [w, F]
            }), a[16] = w, a[17] = F, a[18] = B) : B = a[18];
            var W;
            a[19] !== B || a[20] !== O ? (W = u.jsx("span", babelHelpers.extends({}, O, {
                children: B
            })), a[19] = B, a[20] = O, a[21] = W) : W = a[21], w = W
        } else if (w !== !1) {
            var q;
            a[22] !== S ? (q = {
                0: {},
                1: {
                    className: "x1hm9lzh"
                }
            } [(S === "start") << 0], a[22] = S, a[23] = q) : q = a[23];
            var U;
            a[24] !== w || a[25] !== q ? (U = u.jsx("span", babelHelpers.extends({}, q, {
                children: w
            })), a[24] = w, a[25] = q, a[26] = U) : U = a[26], w = U
        }
        if (p != null) {
            var V;
            a[27] !== S ? (V = {
                0: {
                    className: "xh8yej3"
                },
                1: {
                    className: "xh8yej3 x1hm9lzh"
                }
            } [(S === "start") << 0], a[27] = S, a[28] = V) : V = a[28];
            var H;
            a[29] !== p || a[30] !== V ? (H = u.jsx("div", babelHelpers.extends({}, V, {
                children: p
            })), a[29] = p, a[30] = V, a[31] = H) : H = a[31], w = H
        }
        var G = R && d.containerBorder,
            z = R && ($ === !0 ? d.containerBorderSelected : d.containerBorderUnselected),
            j;
        a[32] !== z || a[33] !== G ? (j = [d.container, G, z], a[32] = z, a[33] = G, a[34] = j) : j = a[34];
        var K = $,
            Q = i != null ? i : b,
            X = $,
            Y = S === "end" && d.justifyContentBetween,
            J = S === "end" && d.flexGrow,
            Z;
        a[35] !== Y || a[36] !== J ? (Z = [d.flex, Y, J], a[35] = Y, a[36] = J, a[37] = Z) : Z = a[37];
        var ee = S === "end" && w,
            te;
        a[38] !== v || a[39] !== $ || a[40] !== x ? (te = (e || (e = r("stylex"))).props(d.radio, x ? d.radio18 : d.radio24, $ === !0 ? d.radioSelected : d.radioUnselected, v && ($ === !0 ? d.radioDisabledOn : d.radioDisabledOff)), a[38] = v, a[39] = $, a[40] = x, a[41] = te) : te = a[41];
        var ne;
        a[42] === Symbol.for("react.memo_cache_sentinel") ? (ne = {
            className: "x6s0dn4 x78zum5 x5yr21d xl56j7k xh8yej3"
        }, a[42] = ne) : ne = a[42];
        var re;
        a[43] !== v || a[44] !== $ || a[45] !== x ? (re = (e || (e = r("stylex"))).props($ === !0 && d.radioInnerCircle, $ === !0 && (x ? d.radioInnerCircle18 : d.radioInnerCircle24), $ === !0 && (v ? d.radioSelectedInnerCircleDisabled : d.radioSelectedInnerCircle)), a[43] = v, a[44] = $, a[45] = x, a[46] = re) : re = a[46];
        var oe;
        a[47] !== re ? (oe = u.jsx("div", babelHelpers.extends({}, ne, {
            children: u.jsx("span", babelHelpers.extends({}, re))
        })), a[47] = re, a[48] = oe) : oe = a[48];
        var ae;
        a[49] !== te || a[50] !== oe ? (ae = u.jsx("div", babelHelpers.extends({}, te, {
            children: oe
        })), a[49] = te, a[50] = oe, a[51] = ae) : ae = a[51];
        var ie;
        a[52] !== k || a[53] !== v || a[54] !== $ || a[55] !== _ || a[56] !== Q || a[57] !== Z || a[58] !== ee || a[59] !== ae || a[60] !== C || a[61] !== b ? (ie = u.jsxs(r("BaseRadio.react"), {
            "aria-checked": K,
            "aria-label": Q,
            checked: X,
            disabled: v,
            id: k,
            name: _,
            suppressFocusRing: !0,
            testid: void 0,
            value: b,
            xstyle: Z,
            children: [ee, ae]
        }), a[52] = k, a[53] = v, a[54] = $, a[55] = _, a[56] = Q, a[57] = Z, a[58] = ee, a[59] = ae, a[60] = C, a[61] = b, a[62] = ie) : ie = a[62];
        var le = S === "start" && w,
            se;
        return a[63] !== N || a[64] !== j || a[65] !== ie || a[66] !== le ? (se = u.jsxs(r("CometPressable.react"), {
            onPress: N,
            overlayDisabled: !0,
            xstyle: j,
            children: [ie, le]
        }), a[63] = N, a[64] = j, a[65] = ie, a[66] = le, a[67] = se) : se = a[67], se
    }
    l.default = m
}), 98)