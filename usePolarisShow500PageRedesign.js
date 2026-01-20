__d("usePolarisShow500PageRedesign", ["PolarisConfig", "qex", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisConfig").isLoggedOutUser()
    }

    function s() {
        var t = o("react-compiler-runtime").c(1);
        if (!e()) return !1;
        var n;
        return t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = r("qex")._("4540"), t[0] = n) : n = t[0], n === !0
    }
    l.checkPreconditionsFor500PageRedesign = e, l.usePolarisShow500PageRedesign = s
}), 98)