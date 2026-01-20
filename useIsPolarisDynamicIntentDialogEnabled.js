__d("useIsPolarisDynamicIntentDialogEnabled", ["PolarisConfig", "PolarisUA", "qex", "react-compiler-runtime", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("react-compiler-runtime").c(1),
            t = r("usePolarisPageID")(),
            n;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = r("qex")._("4989"), e[0] = n) : n = e[0];
        var a = n === !0;
        return o("PolarisUA").isMobile() && o("PolarisConfig").isLoggedOutUser() ? t === "profilePage" ? a : t === "StarterPackPage" : !1
    }
    l.useIsPolarisDynamicIntentDialogEnabled = e
}), 98)