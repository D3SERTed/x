__d("usePolarisDynamicDesktopLandingUpsell", ["PolarisConfig", "PolarisUA", "gkx", "qex", "react-compiler-runtime", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisConfig").isLoggedOutUser() && o("PolarisUA").isDesktop() && !o("PolarisUA").isIpad()
    }

    function s(e) {
        return e === "postPage" && r("gkx")("16521") === !0
    }

    function u(e) {
        return e === "profilePage" && r("qex")._("103") === !0
    }

    function c(e) {
        return e === "locationPage" && r("gkx")("13672") === !0
    }

    function d(e) {
        return e === "reelsTab" && r("qex")._("2693") === !0
    }

    function m() {
        var t = o("react-compiler-runtime").c(2),
            n = r("usePolarisPageID")();
        if (!e()) return !1;
        var a;
        return t[0] !== n ? (a = s(n) || u(n), t[0] = n, t[1] = a) : a = t[1], a
    }

    function p() {
        var t = o("react-compiler-runtime").c(2),
            n = r("usePolarisPageID")();
        if (!e()) return !1;
        var a;
        return t[0] !== n ? (a = s(n) || u(n) || c(n) || d(n), t[0] = n, t[1] = a) : a = t[1], a
    }
    l.usePolarisIsPostOrProfileDynamicDesktopLandingUpsell = m, l.usePolarisDynamicDesktopLandingUpsell = p
}), 98)