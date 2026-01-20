__d("usePolarisDynamicIpadUpsell", ["PolarisConfig", "PolarisUA", "gkx", "react-compiler-runtime", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisConfig").isLoggedOutUser() && o("PolarisUA").isIpad()
    }

    function s() {
        var t = r("usePolarisPageID")();
        return e() ? (t === "profilePage" || t === "postPage" || t === "locationPage") && r("gkx")("7690") === !0 : !1
    }

    function u() {
        var e = o("react-compiler-runtime").c(2),
            t = s(),
            n;
        return e[0] !== t ? (n = o("PolarisUA").isDesktop() && !t, e[0] = t, e[1] = n) : n = e[1], n
    }
    l.checkPreConditionsForDynamicIpadUpsell = e, l.usePolarNewIpadUpsellExperience = s, l.usePolarisDesktopExcludingIpad = u
}), 98)