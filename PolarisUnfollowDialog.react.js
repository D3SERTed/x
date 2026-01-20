__d("PolarisUnfollowDialog.react", ["IGDSDialogLegacy.react", "PolarisUnfollowDialogContentContainer.react", "QPLUserFlow", "qpl", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(14),
            n = e.analyticsContext,
            a = e.analyticsExtra,
            i = e.onClose,
            l = e.onUnfollowUser,
            u = e.size,
            c = e.userId,
            d = u === void 0 ? 90 : u,
            m;
        t[0] !== i ? (m = function(t) {
            t || r("QPLUserFlow").endCancel(r("qpl")._(379193744, "299")), i()
        }, t[0] = i, t[1] = m) : m = t[1];
        var p = m,
            _;
        t[2] !== p ? (_ = function() {
            p(!1)
        }, t[2] = p, t[3] = _) : _ = t[3];
        var f;
        t[4] !== n || t[5] !== a || t[6] !== p || t[7] !== l || t[8] !== d || t[9] !== c ? (f = s.jsx(r("PolarisUnfollowDialogContentContainer.react"), {
            analyticsContext: n,
            analyticsExtra: a,
            onClose: p,
            onUnfollowUser: l,
            size: d,
            userId: c
        }), t[4] = n, t[5] = a, t[6] = p, t[7] = l, t[8] = d, t[9] = c, t[10] = f) : f = t[10];
        var g;
        return t[11] !== _ || t[12] !== f ? (g = s.jsx(r("IGDSDialogLegacy.react"), {
            onClose: _,
            children: f
        }), t[11] = _, t[12] = f, t[13] = g) : g = t[13], g
    }
    l.default = u
}), 98)