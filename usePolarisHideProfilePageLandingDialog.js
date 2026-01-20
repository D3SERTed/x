__d("usePolarisHideProfilePageLandingDialog", ["CometRouteParams", "PolarisConfig", "PolarisUA", "react-compiler-runtime", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("react-compiler-runtime").c(3),
            t = r("usePolarisPageID")(),
            n = o("CometRouteParams").useRouteParams(),
            a;
        return e[0] !== t || e[1] !== n ? (a = o("PolarisUA").isMobile() && o("PolarisConfig").isLoggedOutUser() && t === "profilePage" && n.l === 1, e[0] = t, e[1] = n, e[2] = a) : a = e[2], a
    }
    l.default = e
}), 98)