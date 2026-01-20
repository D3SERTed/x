__d("useHasLoggedOutMobileTopNav", ["PolarisIsLoggedIn", "PolarisNavigationLayoutContext", "PolarisUA", "qex", "react-compiler-runtime", "useHasLoggedOutMobileBottomNav", "usePolarisRouteConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("react-compiler-runtime").c(2),
            t = r("usePolarisRouteConfig")(),
            n = t.pageID,
            a = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            i = a.hideNavigation,
            l = r("useHasLoggedOutMobileBottomNav")();
        if (!o("PolarisUA").isMobile() || o("PolarisIsLoggedIn").isLoggedIn()) return !1;
        switch (n) {
            case "unifiedHome":
                return !l;
            case "directLandingPage": {
                var s;
                return e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = r("qex")._("3583"), e[0] = s) : s = e[0], s === !0
            }
            case "profileLandingPage": {
                var u;
                return e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = r("qex")._("3584"), e[1] = u) : u = e[1], u === !0
            }
            case "profilePage":
            case "postPage":
                return !0;
            default:
                return !i
        }
    }
    l.default = e
}), 98)