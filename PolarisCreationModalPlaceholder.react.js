__d("PolarisCreationModalPlaceholder.react", ["IGDSDialogPlaceholder.react", "PolarisCreationModalBodyPlaceholder.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.onClose,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = s.jsx(r("PolarisCreationModalBodyPlaceholder.react"), {}), t[0] = a) : a = t[0];
        var i;
        return t[1] !== n ? (i = s.jsx(r("IGDSDialogPlaceholder.react"), {
            onClose: n,
            size: "creation",
            children: a
        }), t[1] = n, t[2] = i) : i = t[2], i
    }
    l.default = u
}), 98)