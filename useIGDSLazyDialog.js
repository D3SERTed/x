__d("useIGDSLazyDialog", ["IGDSDialogPlaceholder.react", "react", "react-compiler-runtime", "tracePolicyFromResource", "useBaseLazyDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useRef,
        c = function(t) {
            return s.jsx(r("IGDSDialogPlaceholder.react"), {
                fixedHeight: !0,
                fixedWidth: !0,
                onClose: t
            })
        };

    function d(e, t, n) {
        var a = o("react-compiler-runtime").c(5),
            i = t === void 0 ? c : t,
            l = u(null),
            s;
        a[0] !== e ? (s = r("tracePolicyFromResource")("igds.modal", e), a[0] = e, a[1] = s) : s = a[1];
        var d = s,
            m = r("useBaseLazyDialog")(e, i != null ? i : c, d, n),
            p = m[0],
            _ = m[1],
            f;
        return a[2] !== _ || a[3] !== p ? (f = [p, l, _], a[2] = _, a[3] = p, a[4] = f) : f = a[4], f
    }
    l.default = d
}), 98)