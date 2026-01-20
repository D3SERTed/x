__d("PolarisGenericMobileHeader.react", ["cx", "joinClasses", "react", "react-compiler-runtime", "stylex"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["className"],
        u, c, d = c || (c = o("react"));

    function m(t) {
        var n = o("react-compiler-runtime").c(30),
            a = t.align,
            i = t.centerAlignTitle,
            l = t.children,
            s = t.className,
            c = t.expandedHeight,
            m = t.h1TagForTitle,
            p = t.hideLeftActions,
            _ = t.hideUnderline,
            f = t.isIconAction,
            g = t.leftActions,
            h = t.rightActions,
            y = t.title,
            C = t.xstyle,
            b = i === void 0 ? !1 : i,
            v = m === void 0 ? !0 : m,
            S = f === void 0 ? !0 : f,
            R = h != null || g != null,
            L, E;
        if (n[0] !== s || n[1] !== c || n[2] !== _ || n[3] !== C) {
            var k = (u || (u = r("stylex"))).props(C),
                I = k.className,
                T = babelHelpers.objectWithoutPropertiesLoose(k, e);
            L = T, E = r("joinClasses")(s, "_ab15" + (c ? " _ag7d" : "") + (_ !== !0 ? " _asnn" : ""), I), n[0] = s, n[1] = c, n[2] = _, n[3] = C, n[4] = L, n[5] = E
        } else L = n[4], E = n[5];
        var D = "_ab16" + (a === "left" ? " _ab17" : "") + (c ? " _ag7e" : ""),
            x;
        n[6] !== R || n[7] !== b || n[8] !== p || n[9] !== S || n[10] !== g ? (x = R && p !== !0 && d.jsx("div", {
            className: "_ab18" + (S ? " _at34" : "") + " _ab19" + (b ? " _aqkb" : ""),
            "data-testid": void 0,
            children: g
        }), n[6] = R, n[7] = b, n[8] = p, n[9] = S, n[10] = g, n[11] = x) : x = n[11];
        var $;
        n[12] !== v || n[13] !== y ? ($ = v ? d.jsx("h1", {
            className: "_ab1a",
            "data-testid": void 0,
            children: y
        }) : d.jsx("div", {
            className: "_ab1a",
            "data-testid": void 0,
            children: y
        }), n[12] = v, n[13] = y, n[14] = $) : $ = n[14];
        var P;
        n[15] !== R || n[16] !== b || n[17] !== S || n[18] !== h ? (P = R && d.jsx("div", {
            className: "_ab18" + (S ? " _at34" : "") + " _ab1b" + (b ? " _aqkb" : ""),
            "data-testid": void 0,
            children: h
        }), n[15] = R, n[16] = b, n[17] = S, n[18] = h, n[19] = P) : P = n[19];
        var N;
        n[20] !== D || n[21] !== x || n[22] !== $ || n[23] !== P ? (N = d.jsxs("div", {
            className: D,
            children: [x, $, P]
        }), n[20] = D, n[21] = x, n[22] = $, n[23] = P, n[24] = N) : N = n[24];
        var M;
        return n[25] !== l || n[26] !== L || n[27] !== E || n[28] !== N ? (M = d.jsxs("header", babelHelpers.extends({
            className: E
        }, L, {
            "data-testid": void 0,
            children: [N, l]
        })), n[25] = l, n[26] = L, n[27] = E, n[28] = N, n[29] = M) : M = n[29], M
    }
    l.default = m
}), 98)