__d("PolarisIgLiteCarbonUpsellsUtils", ["InstagramODS", "Network", "PolarisIgLiteLoggedOutUpsellsExposure", "PolarisIsLoggedIn", "PolarisUA", "UserAgent", "gkx", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return m(), r("UserAgent").isPlatform("Android >= 4.0.3") && r("gkx")("3353") && s()
    }

    function s() {
        var e = r("gkx")("25376");
        return !o("PolarisIsLoggedIn").isLoggedIn() && o("PolarisUA").isChrome() && e ? r("PolarisIgLiteLoggedOutUpsellsExposure").iglite_logged_out_low_ram_disabled !== !0 : e === !0 || u()
    }

    function u() {
        if (o("PolarisIsLoggedIn").isLoggedIn()) return !1;
        var e = c(),
            t = d(),
            n = e || t;
        return r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.iglite.audience_expansion.india_first_session." + String(e)), r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.iglite.audience_expansion.global_high_ram." + String(t)), r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.iglite.audience_expansion.india_first_session_or_global_high_ram." + String(n)), n
    }

    function c() {
        var e, t = (e = window) == null || (e = e.navigator) == null ? void 0 : e.deviceMemory,
            n = r("gkx")("3129");
        return !t || !n ? !1 : !!(t <= 4 || t > 4 && o("PolarisUA").isChrome())
    }

    function d() {
        if (o("PolarisUA").isChrome() && r("gkx")("3133")) {
            r("InstagramODS").incr("web.iglite.audience_expansion.global_high_ram.exposure_eligible.client");
            var e = r("qex")._("252"),
                t = !1;
            return e === !0 ? t = r("PolarisIgLiteLoggedOutUpsellsExposure").global_4gb_and_above_enabled : t = !0, t === !0
        }
        return !1
    }

    function m() {
        if (r("gkx")("32979")) {
            var e, t = (e = window) == null || (e = e.navigator) == null ? void 0 : e.deviceMemory;
            t && r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.iglite.ram_class." + t), r("Network").containsNetworkInformation() && (r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.iglite.connection.bandwidth." + (r("Network").getBandwidth() || -1)), r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.iglite.connection.rtt." + (r("Network").getRTT() || -1)), r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.iglite.connection.effective_type." + r("Network").getEffectiveType()))
        }
    }
    l.isIgLiteCarbonUpsellsEligible = e
}), 98)