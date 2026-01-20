__d("PolarisIGCorePressable.react", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "children", "disabled", "keyPress", "label", "onPress", "role", "style"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = o("react-compiler-runtime").c(39),
            r, a, i, l, s, c, d, m, p;
        n[0] !== t ? (s = t.ref, r = t.children, d = t.disabled, m = t.keyPress, a = t.label, i = t.onPress, p = t.role, c = t.style, l = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = r, n[2] = a, n[3] = i, n[4] = l, n[5] = s, n[6] = c, n[7] = d, n[8] = m, n[9] = p) : (r = n[1], a = n[2], i = n[3], l = n[4], s = n[5], c = n[6], d = n[7], m = n[8], p = n[9]);
        var _ = d === void 0 ? !1 : d,
            f;
        n[10] !== m ? (f = m === void 0 ? ["Enter", " "] : m, n[10] = m, n[11] = f) : f = n[11];
        var g = f,
            h = p === void 0 ? "button" : p,
            y;
        n[12] !== _ || n[13] !== i ? (y = _ ? void 0 : function(e) {
            i(e)
        }, n[12] = _, n[13] = i, n[14] = y) : y = n[14];
        var C = y,
            b;
        n[15] !== _ || n[16] !== g || n[17] !== i ? (b = _ ? void 0 : function(e) {
            g.includes(e.key) && i(e)
        }, n[15] = _, n[16] = g, n[17] = i, n[18] = b) : b = n[18];
        var v = b,
            S;
        n[19] !== _ || n[20] !== g ? (S = _ ? void 0 : function(e) {
            e.key === " " && g.includes(e.key) && e.preventDefault()
        }, n[19] = _, n[20] = g, n[21] = S) : S = n[21];
        var R = S,
            L;
        n[22] !== _ ? (L = !_ && {
            cursor: "pointer"
        }, n[22] = _, n[23] = L) : L = n[23];
        var E;
        n[24] !== c || n[25] !== L ? (E = babelHelpers.extends({}, c, L), n[24] = c, n[25] = L, n[26] = E) : E = n[26];
        var k = _ ? -1 : 0,
            I;
        return n[27] !== r || n[28] !== _ || n[29] !== C || n[30] !== R || n[31] !== v || n[32] !== a || n[33] !== l || n[34] !== s || n[35] !== h || n[36] !== k || n[37] !== E ? (I = u.jsx("div", babelHelpers.extends({}, l, {
            "aria-disabled": _,
            "aria-label": a,
            onClick: C,
            onKeyDown: R,
            onKeyUp: v,
            ref: s,
            role: h,
            style: E,
            tabIndex: k,
            children: r
        })), n[27] = r, n[28] = _, n[29] = C, n[30] = R, n[31] = v, n[32] = a, n[33] = l, n[34] = s, n[35] = h, n[36] = k, n[37] = E, n[38] = I) : I = n[38], I
    }
    c.displayName = "IGCorePressable", l.default = c
}), 98)