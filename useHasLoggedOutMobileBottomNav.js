__d("useHasLoggedOutMobileBottomNav", ["PolarisIsLoggedIn", "PolarisNavigationLayoutContext", "PolarisUA", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("react-compiler-runtime").c(3),
            t = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            n = t.hideBottomNavigation,
            r = t.hideNavigation,
            a;
        return e[0] !== n || e[1] !== r ? (a = o("PolarisIsLoggedIn").isLoggedIn() || !o("PolarisUA").isMobile() || r || n, e[0] = n, e[1] = r, e[2] = a) : a = e[2], !a
    }
    l.default = e
}), 98)