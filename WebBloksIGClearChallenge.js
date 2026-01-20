__d("WebBloksIGClearChallenge", ["PolarisNavigationUtils", "PolarisRoutes", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "instagram://checkpoint/dismiss";

    function s(t) {
        o("PolarisNavigationUtils").openURLWithFullPageReload(o("PolarisUA").isIGWebview() || o("PolarisUA").isWebview() ? e : o("PolarisRoutes").FEED_PATH)
    }
    l.default = s
}), 98)