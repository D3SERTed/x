__d("PolarisMenuQEHelpers", ["PolarisIsLoggedIn", "PolarisUA", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisUA").isDesktop()
    }

    function s() {
        return o("PolarisUA").isDesktop()
    }

    function u() {
        return o("PolarisUA").isDesktop()
    }

    function c(e) {
        return !o("PolarisUA").isDesktop() || !o("PolarisIsLoggedIn").isLoggedIn() || e ? !1 : r("qex")._("1486") === !0
    }
    l.hasContextualMoreMenu = e, l.hasUpdatedNavHoverState = s, l.shouldShowMBSLeftNavEntryPoint = u, l.shouldShowLogoutConfirmationDialog = c
}), 98)