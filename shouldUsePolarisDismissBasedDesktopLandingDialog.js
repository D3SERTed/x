__d("shouldUsePolarisDismissBasedDesktopLandingDialog", ["PolarisConfig", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisConfig").isLoggedOutUser() && o("PolarisUA").isDesktop()
    }
    l.default = e
}), 98)