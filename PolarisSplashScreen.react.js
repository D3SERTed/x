__d("PolarisSplashScreen.react", ["PolarisSplashScreenController", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useLayoutEffect;

    function u() {
        var e = o("react-compiler-runtime").c(1),
            t;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = [], e[0] = t) : t = e[0], s(c, t)
    }

    function c() {
        return o("PolarisSplashScreenController").showSplash(), d
    }

    function d() {
        o("PolarisSplashScreenController").hideSplash()
    }
    l.default = u
}), 98)