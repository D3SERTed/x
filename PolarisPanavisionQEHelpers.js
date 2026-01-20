__d("PolarisPanavisionQEHelpers", ["PolarisIsLoggedIn", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisIsLoggedIn").isLoggedIn()
    }

    function s() {
        return o("PolarisUA").isMobile() && o("PolarisIsLoggedIn").isLoggedIn()
    }

    function u() {
        return o("PolarisUA").isDesktop() && o("PolarisIsLoggedIn").isLoggedIn()
    }

    function c() {
        return o("PolarisUA").isMobile()
    }

    function d() {
        return !!o("PolarisUA").isMobile()
    }
    l.hasSideNavigation = e, l.hasMobileNavigationRedesign = s, l.hasSearchNavItem = u, l.hasDenserMobileWebFeed = c, l.hasRefetchRelayFeed = d
}), 98)