__d("shouldUseOzAddonFeatures", ["gkx", "polarisGetAppPlatform"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return !o("polarisGetAppPlatform").isIOS() && r("gkx")("15065") && r("gkx")("5113") === !0
    }

    function s() {
        return r("gkx")("25417") || r("gkx")("17440")
    }

    function u() {
        return r("gkx")("13181") || r("gkx")("17440")
    }
    l.shouldIGWebLOXPrefetchDash = e, l.shouldPrefetchDash = s, l.shouldDashFallbackToProgressive = u
}), 98)