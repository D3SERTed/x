__d("PolarisHasFeedCreation", ["PolarisIsLoggedIn", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisUA").isDesktop() && o("PolarisIsLoggedIn").isLoggedIn()
    }
    l.hasFeedCreation = e
}), 98)