__d("IGDSDialogFooter.react", ["IGDSBox.react", "IGDSDivider.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.children,
            a = e.endAdornment,
            i = e.height,
            l = e.startAdornment,
            u = i === void 0 ? 50 : i,
            c;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = s.jsx(r("IGDSDivider.react"), {
            style: "elevated"
        }), t[0] = c) : c = t[0];
        var d;
        t[1] !== l ? (d = l != null && s.jsx(r("IGDSBox.react"), {
            alignItems: "start",
            flex: "grow",
            justifyContent: "center",
            paddingX: 4,
            position: "relative",
            children: l
        }), t[1] = l, t[2] = d) : d = t[2];
        var m;
        t[3] !== n ? (m = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            children: n
        }), t[3] = n, t[4] = m) : m = t[4];
        var p;
        t[5] !== a ? (p = a != null && s.jsx(r("IGDSBox.react"), {
            alignItems: "end",
            flex: "grow",
            justifyContent: "center",
            paddingX: 4,
            position: "relative",
            children: a
        }), t[5] = a, t[6] = p) : p = t[6];
        var _;
        return t[7] !== u || t[8] !== d || t[9] !== m || t[10] !== p ? (_ = s.jsxs(s.Fragment, {
            children: [c, s.jsx(r("IGDSBox.react"), {
                position: "relative",
                width: "100%",
                children: s.jsxs(r("IGDSBox.react"), {
                    direction: "row",
                    height: u,
                    justifyContent: "between",
                    position: "relative",
                    children: [d, m, p]
                })
            })]
        }), t[7] = u, t[8] = d, t[9] = m, t[10] = p, t[11] = _) : _ = t[11], _
    }
    l.default = u
}), 98)