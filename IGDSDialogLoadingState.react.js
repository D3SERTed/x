__d("IGDSDialogLoadingState.react", ["fbt", "CometDialogLoadingStateContext", "IGDSDialog.react", "IGDSDialogHeader.react", "IGDSSpinner.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e["aria-label"],
            a = e.borderBottom,
            i = e.onClose,
            l = a === void 0 ? "default" : a,
            c;
        t[0] !== n ? (c = n != null ? n : s._( /*BTDS*/ "Loading..."), t[0] = n, t[1] = c) : c = t[1];
        var d;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (d = u.jsx("div", {}), t[2] = d) : d = t[2];
        var m;
        t[3] !== l || t[4] !== i ? (m = u.jsx(r("IGDSDialogHeader.react"), {
            borderBottom: l,
            onClose: i,
            children: d
        }), t[3] = l, t[4] = i, t[5] = m) : m = t[5];
        var p;
        t[6] === Symbol.for("react.memo_cache_sentinel") ? (p = u.jsx("div", {
            className: "x6s0dn4 x78zum5 x5yr21d xl56j7k x1ku5rj1 xh8yej3",
            children: u.jsx(r("IGDSSpinner.react"), {})
        }), t[6] = p) : p = t[6];
        var _;
        return t[7] !== c || t[8] !== m ? (_ = u.jsx(r("CometDialogLoadingStateContext").Provider, {
            value: !0,
            children: u.jsx(r("IGDSDialog.react"), {
                "aria-label": c,
                footer: null,
                header: m,
                children: p
            })
        }), t[7] = c, t[8] = m, t[9] = _) : _ = t[9], _
    }
    l.default = c
}), 226)