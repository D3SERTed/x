__d("useShouldShowLoggedOutCallToAction", ["PolarisLoggedOutUtils", "PolarisReactRedux.react", "react", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useMemo;

    function u() {
        var e = r("usePolarisPageID")(),
            t = o("PolarisReactRedux.react").useSelector(d),
            n = o("PolarisReactRedux.react").useSelector(c),
            a = o("PolarisLoggedOutUtils").usePolarisNewLoggedOutCTA(e);
        return !n && t && a
    }

    function c(e) {
        var t;
        return e == null || (t = e.navigation) == null ? void 0 : t.isLoginDialogOpen
    }

    function d(e) {
        var t;
        return !!(e != null && (t = e.upsell) != null && t.shouldShowLoggedOutHalfSheet)
    }
    l.default = u
}), 98)