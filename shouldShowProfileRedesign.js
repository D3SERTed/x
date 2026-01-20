__d("shouldShowProfileRedesign", ["PolarisConfig", "PolarisUA", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        if (o("PolarisConfig").isLoggedOutUser()) return !1;
        var e = o("PolarisUA").isDesktop() && r("gkx")("18976") === !0,
            t = o("PolarisUA").isMobile() && r("gkx")("1873") === !0;
        return e || t
    }
    l.default = e
}), 98)