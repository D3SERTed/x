__d("PolarisAdsInvalidationsLogger", ["InstagramWebAdsInvalidationEventFalcoEvent", "PolarisAdsInvalidations"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r, a, i, l, s, u, c, d, m, p) {
        var _ = o("PolarisAdsInvalidations").adInvalidationsMap.get(e);
        return _ == null ? null : {
            ad_id: t,
            brand_safety_threshold: p,
            client_ad_position: s != null ? String(s) : null,
            conformed_interface: "instagram_web",
            container_module: r,
            gap_to_last_ad: l != null ? String(l) : null,
            invalidation_reasons: [_],
            invalidation_sub_reasons_raw: [e],
            organic_brs_severity_after: u,
            organic_brs_severity_before: c,
            organic_media_id_after: d,
            organic_media_id_before: m,
            report_event_name: "instagram_ad_invalidation",
            tracking_token: n,
            tray_session_id: a != null ? a : "",
            viewer_session_id: i != null ? i : ""
        }
    }

    function s(e, t, n, r, o, a, i, l, s, u, c, d) {
        return e == null ? null : {
            ad_id: t,
            brand_safety_threshold: d,
            client_ad_position: i != null ? String(i) : null,
            conformed_interface: "instagram_web",
            container_module: "reels_tab",
            gap_to_last_ad: a != null ? String(a) : null,
            invalidation_reasons: [e],
            invalidation_sub_reasons_raw: [e],
            organic_brs_severity_after: l,
            organic_brs_severity_before: s,
            organic_media_id_after: u,
            organic_media_id_before: c,
            report_event_name: "instagram_ad_invalidation",
            tracking_token: n,
            tray_session_id: r != null ? r : "",
            viewer_session_id: o != null ? o : ""
        }
    }

    function u(t, n, o, a, i, l, s, u, c, d) {
        var m = e(t, n, o, "feed_timeline", null, null, a, i, l, s, u, c, d);
        m != null && r("InstagramWebAdsInvalidationEventFalcoEvent").log(function() {
            return m
        })
    }

    function c(t, n, o, a, i) {
        var l = e(t, n, o, "reel_feed_timeline", a, i);
        l != null && r("InstagramWebAdsInvalidationEventFalcoEvent").log(function() {
            return l
        })
    }
    l.getClipsAdInvalidationParams = s, l.logFeedAdInvalidation = u, l.logStoryAdInvalidation = c
}), 98)