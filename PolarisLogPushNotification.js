__d("PolarisLogPushNotification", ["InstagramODS", "InstagramWebNotificationFalcoEvent", "PolarisConfig", "PolarisQueryParams", "URI", "polarisReferrerFormatter"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        o("PolarisQueryParams").isPushNotificationParam() && (r("InstagramWebNotificationFalcoEvent").log(function() {
            var e, t, n;
            return {
                landing_page_url: (e = o("polarisReferrerFormatter").sanitizeReferrer(window.location.pathname)) != null ? e : "",
                ndid: (t = o("PolarisQueryParams").getNdidParam()) != null ? t : "",
                target_user_id: (n = o("PolarisConfig").getViewerId()) != null ? n : "",
                web_push_event_name: "web_push_clicked"
            }
        }), u())
    }

    function u() {
        try {
            var t = new(e || (e = r("URI")))(window.location.href);
            t.removeQueryData("utm_source"), t.removeQueryData("ndid"), window.history.replaceState({}, null, t)
        } catch (e) {
            r("InstagramODS").incr("web.notifications.remove_utm.failure")
        }
    }
    l.default = s
}), 98)