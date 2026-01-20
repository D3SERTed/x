__d("processPolarisFeedItems", ["InstagramAdDeliveryFalcoEvent", "InstagramAdInsertionSuccessFalcoEvent", "PolarisFilterDuplicateFeedItems", "polarisNormalizeFeedItems", "polarisTransformFeedItemListEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.items,
            n = e.previousItems,
            r = e.skipACPLogging,
            a = e.skipInvalidationLogging,
            i = o("polarisNormalizeFeedItems").normalizeFeedItems(t),
            l = o("PolarisFilterDuplicateFeedItems").filterDuplicateFeedItems(n, i.result, a);
        r !== !0 && (s(t), u(l, i.entities.adMediaItems));
        var c = babelHelpers.extends({}, i, {
            result: l
        });
        return o("polarisTransformFeedItemListEntities").transformFeedItemListEntities(c)
    }

    function s(e) {
        e.forEach(function(e) {
            if (e.media_or_ad != null && e.media_or_ad.ad_id != null && e.media_or_ad.tracking_token != null && e.media_or_ad.primary_media_id != null) {
                var t = {
                    ad_id: e.media_or_ad.ad_id,
                    container_module: "feed_timeline",
                    m_pk: e.media_or_ad.primary_media_id,
                    pigeon_reserved_keyword_module: "feed_timeline",
                    tracking_token: e.media_or_ad.tracking_token
                };
                r("InstagramAdDeliveryFalcoEvent").log(function() {
                    return t
                })
            }
        })
    }

    function u(e, t) {
        e.forEach(function(e, n) {
            var o = e.ad,
                a = t != null && o != null && o in t ? t[o] : null;
            if (a != null && a.ad_id != null && a.tracking_token != null && a.primary_media_id != null) {
                var i, l = {
                    actual_inserted_position: String(n),
                    ad_id: a.ad_id,
                    container_module: "feed_timeline",
                    m_pk: (i = a.primary_media_id) != null ? i : "",
                    source_of_action: "feed_timeline",
                    tracking_token: a.tracking_token
                };
                r("InstagramAdInsertionSuccessFalcoEvent").log(function() {
                    return l
                })
            }
        })
    }
    l.default = e
}), 98)