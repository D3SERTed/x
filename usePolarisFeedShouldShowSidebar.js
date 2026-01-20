__d("usePolarisFeedShouldShowSidebar", ["PolarisFeedPageConstants", "react-compiler-runtime", "shouldShowStorySUPogs", "useMatchViewport"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("react-compiler-runtime").c(1),
            t = r("useMatchViewport")("min", "width", o("PolarisFeedPageConstants").FEED_SIDEBAR_THRESHOLD_MIN),
            n;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = r("shouldShowStorySUPogs")(), e[0] = n) : n = e[0];
        var a = n;
        return !a && t
    }
    l.default = e
}), 98)