__d("useExploreSearch", ["PolarisIsLoggedIn", "PolarisUA", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return !o("PolarisIsLoggedIn").isLoggedIn() || !o("PolarisUA").isDesktop() ? !1 : r("qex")._("2115") === !0
    }
    l.isExploreSearchEnabled = e
}), 98)