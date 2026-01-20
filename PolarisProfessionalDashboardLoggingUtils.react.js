__d("PolarisProfessionalDashboardLoggingUtils.react", ["FBLogger", "InstagramProHomeImpressionFalcoEvent", "InstagramProHomeTapFalcoEvent", "PolarisViewer"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e;
        return (e = r("PolarisViewer").id) != null ? e : ""
    }

    function s() {
        var e;
        return ((e = r("PolarisViewer").data) == null ? void 0 : e.is_business_account) === !0 ? "business" : "creator"
    }

    function u(e) {
        switch (e) {
            case 7:
                return "filter_timeframe_7d";
            case 14:
                return "filter_timeframe_14d";
            case 30:
                return "filter_timeframe_30d";
            case 60:
                return "filter_timeframe_60d";
            case 90:
                return "filter_timeframe_90d";
            case 180:
                return "filter_timeframe_180d";
            case 360:
                return "filter_timeframe_1y";
            case 720:
                return "filter_timeframe_2y";
            case -1:
                return "filter_timeframe_lifetime";
            default:
                throw r("FBLogger")("ig_web").mustfixThrow("PolarisProfessionalDashboardUtils: Invalid timeframe")
        }
    }

    function c(t, n) {
        var o = e(),
            a = s();
        r("InstagramProHomeImpressionFalcoEvent").log(function() {
            return {
                component: n,
                instagram_user_id: o,
                interest_account_type: a,
                screen: t
            }
        })
    }

    function d(t, n) {
        var o = e(),
            a = s();
        r("InstagramProHomeTapFalcoEvent").log(function() {
            return {
                component: n,
                instagram_user_id: o,
                interest_account_type: a,
                screen: t
            }
        })
    }
    l.getTimeframeComponent = u, l.logViewComponent = c, l.logTapComponent = d
}), 98)