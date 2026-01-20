__d("IGDSDialogBackwardsCompatibilityWrapper.react", ["BaseModal.react", "PolarisUA", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.children,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = o("PolarisUA").isMobile(), t[0] = a) : a = t[0];
        var i;
        return t[1] !== n ? (i = s.jsx(r("BaseModal.react"), {
            shouldUseDvhMinHeight: a,
            stackingBehavior: "above-nav",
            children: n
        }), t[1] = n, t[2] = i) : i = t[2], i
    }
    l.default = u
}), 98)