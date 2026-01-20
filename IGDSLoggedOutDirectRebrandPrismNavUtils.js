__d("IGDSLoggedOutDirectRebrandPrismNavUtils", ["PolarisIsLoggedIn", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("PolarisIsLoggedIn").isLoggedIn() === !1 && r("qex")._("1789");
        return e === !0
    }

    function s() {
        var e = o("PolarisIsLoggedIn").isLoggedIn() === !1 && r("qex")._("2081");
        return e === !0
    }
    l.enableLoggedOutPrismDirectIcon = e, l.enableLoggedOutPrismNav = s
}), 98)