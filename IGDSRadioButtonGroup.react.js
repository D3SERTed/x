__d("IGDSRadioButtonGroup.react", ["fbt", "IGDSBox.react", "IGDSRadioButtonGroupContext", "IGDSTextVariants.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useMemo,
        d = {
            radioButtonListBorder: {
                borderTopColor: "x5ur3kl",
                borderInlineEndColor: "x6usi7g",
                borderBottomColor: "x1bs97v6",
                borderInlineStartColor: "x18dxpii",
                borderStartStartRadius: "x12ol6y4",
                borderStartEndRadius: "x180vkcf",
                borderEndEndRadius: "x1khw62d",
                borderEndStartRadius: "x709u02",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "xt8cgyo",
                borderInlineEndWidth: "x128c8uf",
                borderBottomWidth: "x1co6499",
                borderInlineStartWidth: "xc5fred",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xv54qhq",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            }
        },
        m = s._( /*BTDS*/ "radio group");

    function p(e) {
        var t, n = o("react-compiler-runtime").c(44),
            a = e.captions,
            i = e.children,
            l = e.direction,
            s = e.label,
            c = e.name,
            p = e.onChange,
            f = e.selectedValue,
            g = e.showBorder,
            h = l === void 0 ? "vertical" : l,
            y = g === void 0 ? !1 : g,
            C = y != null ? y : !1,
            b;
        n[0] !== p || n[1] !== f || n[2] !== C ? (b = {
            selectedValue: f,
            setSelectedValue: p,
            showGroupBorder: C
        }, n[0] = p, n[1] = f, n[2] = C, n[3] = b) : b = n[3];
        var v = b,
            S;
        if (n[4] !== c) {
            var R;
            S = (R = c == null ? void 0 : c.toString()) != null ? R : "", n[4] = c, n[5] = S
        } else S = n[5];
        var L;
        if (n[6] !== s) {
            var E;
            L = (E = s == null ? void 0 : s.toString()) != null ? E : "", n[6] = s, n[7] = L
        } else L = n[7];
        var k = "IGDSRadioButtonGroup" + S + L,
            I;
        if (n[8] !== i || n[9] !== h) {
            var T;
            n[11] !== h ? (T = function(t, n) {
                return u.createElement("div", babelHelpers.extends({}, {
                    0: {
                        className: "x3aesyq"
                    },
                    1: {
                        className: "xsag5q8 xz9dl7a"
                    }
                } [(h === "vertical") << 0], {
                    key: "IGDSRadioButtonGroup_child_" + n
                }), t)
            }, n[11] = h, n[12] = T) : T = n[12], I = u.Children.toArray(i).map(T), n[8] = i, n[9] = h, n[10] = I
        } else I = n[10];
        var D = I,
            x = y && d.radioButtonListBorder,
            $;
        n[13] !== h || n[14] !== y ? ($ = {
            0: {},
            2: {
                className: "x1a8lsjc x889kno"
            },
            1: {
                className: "x78zum5 x1q0g3np xieb3on x1sy10c2"
            },
            3: {
                className: "x1a8lsjc x889kno x78zum5 x1q0g3np xieb3on x1sy10c2"
            }
        } [(h === "vertical" && y === !0) << 1 | (h === "horizontal") << 0], n[13] = h, n[14] = y, n[15] = $) : $ = n[15];
        var P;
        n[16] !== D || n[17] !== $ ? (P = u.jsx("div", babelHelpers.extends({}, $, {
            children: D
        })), n[16] = D, n[17] = $, n[18] = P) : P = n[18];
        var N;
        n[19] !== P || n[20] !== x ? (N = u.jsx(r("IGDSBox.react"), {
            xstyle: x,
            children: P
        }), n[19] = P, n[20] = x, n[21] = N) : N = n[21];
        var M = N,
            w;
        n[22] === Symbol.for("react.memo_cache_sentinel") ? (w = {
            className: "x7a106z x78zum5"
        }, n[22] = w) : w = n[22];
        var A;
        n[23] !== s ? (A = u.jsx("div", babelHelpers.extends({}, w, {
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
                zeroMargin: !0,
                children: s
            })
        })), n[23] = s, n[24] = A) : A = n[24];
        var F = A,
            O = a ? 3 : 5,
            B;
        n[25] !== a ? (B = a == null ? void 0 : a.map(_), n[25] = a, n[26] = B) : B = n[26];
        var W;
        n[27] !== O || n[28] !== B ? (W = u.jsx(r("IGDSBox.react"), {
            marginBottom: O,
            children: B
        }), n[27] = O, n[28] = B, n[29] = W) : W = n[29];
        var q = W,
            U = (t = s != null ? s : c) != null ? t : m,
            V;
        n[30] === Symbol.for("react.memo_cache_sentinel") ? (V = {
            className: "x1ejq31n x18oe1m7 x1sy0etr xstzfhl x7r5mf7 x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl"
        }, n[30] = V) : V = n[30];
        var H;
        n[31] !== q || n[32] !== s || n[33] !== F ? (H = s != null && u.jsxs(u.Fragment, {
            children: [F, q]
        }), n[31] = q, n[32] = s, n[33] = F, n[34] = H) : H = n[34];
        var G;
        n[35] !== k || n[36] !== c || n[37] !== M || n[38] !== U || n[39] !== H ? (G = u.jsxs("div", babelHelpers.extends({
            "aria-label": U
        }, V, {
            id: k,
            name: c,
            role: "radiogroup",
            children: [H, M]
        })), n[35] = k, n[36] = c, n[37] = M, n[38] = U, n[39] = H, n[40] = G) : G = n[40];
        var z;
        return n[41] !== v || n[42] !== G ? (z = u.jsx(r("IGDSRadioButtonGroupContext").Provider, {
            value: v,
            children: G
        }), n[41] = v, n[42] = G, n[43] = z) : z = n[43], z
    }

    function _(e, t) {
        return u.jsx(r("IGDSBox.react"), {
            marginTop: 2,
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextFootnote, {
                color: "secondaryText",
                zeroMargin: !0,
                children: e
            })
        }, t)
    }
    _.displayName = _.name + " [from " + i.id + "]";
    var f = p;
    l.default = f
}), 226)