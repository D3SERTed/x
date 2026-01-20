__d("useCheckPreconditionsForPolarisMinimalProfileRedesignQE", ["PolarisConfig", "PolarisProfileRelayExp", "PolarisUA", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = r("usePolarisPageID")();
        return e !== "profilePage" ? !1 : o("PolarisConfig").shouldAlignCrawlerUIWithUserUIForProfile() ? !0 : !(!o("PolarisConfig").isLoggedOutUser() || !o("PolarisUA").isMobile() || !o("PolarisProfileRelayExp").isProfileRelayAvailable())
    }
    l.default = e
}), 98)