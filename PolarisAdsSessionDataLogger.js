__d("PolarisAdsSessionDataLogger", ["InstagramClientDeliveryFunnelEndFalcoEvent", "areEqual"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
        num_ads_delivered: "",
        num_ads_injected: "",
        num_ads_seen: ""
    };

    function u(t, n, o, a) {
        var i = {
                num_ads_delivered: String(t.deliveredCount),
                num_ads_injected: String(t.injectedCount),
                num_ads_seen: String(t.seenCount)
            },
            l = !(e || (e = r("areEqual")))(i, s);
        if (l) {
            var u = babelHelpers.extends({
                container_module: n,
                tray_session_id: o != null ? o : "",
                viewer_session_id: a != null ? a : ""
            }, i);
            r("InstagramClientDeliveryFunnelEndFalcoEvent").log(function() {
                return u
            }), Object.entries(i).forEach(function(e) {
                var t = e[0],
                    n = e[1];
                s[t] = String(n)
            })
        }
    }
    l.logOverallAdSessionData = u
}), 98)