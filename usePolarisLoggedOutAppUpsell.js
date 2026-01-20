__d("usePolarisLoggedOutAppUpsell", ["PolarisIgLiteCarbonUpsellsUtils", "PolarisOneTapLogin", "PolarisUA", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e === void 0 ? !1 : e,
            r;
        return t[0] !== n ? (r = !n && (o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible() || o("PolarisUA").isMobile() && !o("PolarisOneTapLogin").isOneTapLoginEligible()), t[0] = n, t[1] = r) : r = t[1], r
    }
    l.default = e
}), 98)