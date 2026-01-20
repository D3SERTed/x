__d("IGDSDialogPageLoadingState.react", ["IGDSDialogHeader.react", "IGDSDialogPage.react", "IGDSSpinner.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.onClose,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = s.jsx("div", {}), t[0] = a) : a = t[0];
        var i;
        t[1] !== n ? (i = s.jsx(r("IGDSDialogHeader.react"), {
            borderBottom: "none",
            onClose: n,
            children: a
        }), t[1] = n, t[2] = i) : i = t[2];
        var l;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (l = s.jsx("div", {
            className: "x6s0dn4 x78zum5 x5yr21d xl56j7k xh8yej3",
            children: s.jsx(r("IGDSSpinner.react"), {})
        }), t[3] = l) : l = t[3];
        var u;
        return t[4] !== i ? (u = s.jsx(r("IGDSDialogPage.react"), {
            footer: null,
            header: i,
            children: l
        }), t[4] = i, t[5] = u) : u = t[5], u
    }
    l.default = u
}), 98)