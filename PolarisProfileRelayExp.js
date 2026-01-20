__d("PolarisProfileRelayExp", ["InstagramSEOCrawlBot", "PolarisConfig", "PolarisIsLoggedIn", "PolarisUA", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        if (o("PolarisIsLoggedIn").isLoggedIn()) return !0;
        if (o("PolarisConfig").isLoggedOutUser() && o("PolarisUA").isMobile()) return !0;
        if (o("PolarisConfig").isLoggedOutUser() && !o("PolarisUA").isMobile()) {
            var e = r("qex")._("2158") === !0,
                t = r("qex")._("548") === !0;
            return e || t
        } else if (r("InstagramSEOCrawlBot").is_crawler_with_relay) return !0;
        return !1
    }
    l.isProfileRelayAvailable = e
}), 98)