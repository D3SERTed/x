__d("PolarisVideoUA", ["InstagramUserAgent", "PolarisConfig", "gkx", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return r("InstagramUserAgent").is_ios_mmse_supported_browser
    }

    function s() {
        if (o("PolarisConfig").isLoggedOutUserMobile() && e()) {
            var t;
            return (t = r("qex")._("2944")) != null ? t : !1
        }
        return o("PolarisConfig").isLoggedOutUser() && r("gkx")("9965") || r("gkx")("25417")
    }

    function u() {
        var t;
        return o("PolarisConfig").isLoggedOutUserMobile() && e() ? (t = r("qex")._("2944")) != null ? t : !1 : r("gkx")("12799")
    }
    l.isIOSMMSESupportedBrowser = e, l.doesPlatformSupportDash = s, l.isIOSDeviceWithDASH = u
}), 98)