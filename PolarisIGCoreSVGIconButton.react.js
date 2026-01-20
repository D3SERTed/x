__d("PolarisIGCoreSVGIconButton.react", ["cx", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["ref", "children", "hover", "padding"],
        u, c = u || (u = o("react"));

    function d(t) {
        var n = o("react-compiler-runtime").c(17),
            r, a, i, l, s;
        n[0] !== t ? (i = t.ref, r = t.children, a = t.hover, s = t.padding, l = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = r, n[2] = a, n[3] = i, n[4] = l, n[5] = s) : (r = n[1], a = n[2], i = n[3], l = n[4], s = n[5]);
        var u = s === void 0 ? 8 : s,
            d = "_abl-" + (u === 0 ? " _abm2" : "") + (l.disabled === !0 ? " _abm3" : ""),
            m;
        n[6] !== a ? (m = a != null && c.jsx("div", {
            className: "_abm0 _abm1",
            children: a
        }), n[6] = a, n[7] = m) : m = n[7];
        var p = "_abm0" + (a != null ? " _abl_" : ""),
            _;
        n[8] !== r || n[9] !== p ? (_ = c.jsx("div", {
            className: p,
            children: r
        }), n[8] = r, n[9] = p, n[10] = _) : _ = n[10];
        var f;
        return n[11] !== i || n[12] !== l || n[13] !== d || n[14] !== m || n[15] !== _ ? (f = c.jsxs("button", babelHelpers.extends({}, l, {
            className: d,
            ref: i,
            type: "button",
            children: [m, _]
        })), n[11] = i, n[12] = l, n[13] = d, n[14] = m, n[15] = _, n[16] = f) : f = n[16], f
    }
    l.default = d
}), 98)