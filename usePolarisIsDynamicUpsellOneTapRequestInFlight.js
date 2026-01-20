__d("usePolarisIsDynamicUpsellOneTapRequestInFlight", ["PolarisReactRedux.react", "usePolarisDynamicDesktopLandingUpsell"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("usePolarisDynamicDesktopLandingUpsell").usePolarisIsPostOrProfileDynamicDesktopLandingUpsell(),
            t = o("PolarisReactRedux.react").useSelector(s);
        return e && t
    }

    function s(e) {
        var t;
        return (e == null || (t = e.auth) == null || (t = t.login) == null ? void 0 : t.requestInFlight) === !0
    }
    l.default = e
}), 98)