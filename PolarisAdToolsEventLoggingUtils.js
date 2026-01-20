__d("PolarisAdToolsEventLoggingUtils", ["IgWebAdsManagerEntrypointImpressionEventFalcoEvent", "IgWebAdsManagerEntrypointUserTapEventFalcoEvent", "PaymentsTapEntryPointFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        r("PaymentsTapEntryPointFalcoEvent").log(function() {
            return {
                entry_point: t != null ? t : "ads_manager",
                waterfall_id: e
            }
        })
    }

    function s(e, t, n) {
        return n === void 0 && (n = "ad_tool"), r("IgWebAdsManagerEntrypointImpressionEventFalcoEvent").log(function() {
            return {
                entry_point: n,
                flow_id: t,
                url: e
            }
        }), !0
    }

    function u(e, t, n) {
        n === void 0 && (n = "ad_tool"), r("IgWebAdsManagerEntrypointUserTapEventFalcoEvent").log(function() {
            return {
                entry_point: n,
                flow_id: t,
                url: e
            }
        })
    }
    l.logPaymentSettingsClick = e, l.logAdsManagerEntrypointImpressionEvent = s, l.logAdsManagerEntrypointTapEvent = u
}), 98)