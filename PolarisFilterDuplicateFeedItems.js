__d("PolarisFilterDuplicateFeedItems", ["InstagramODS", "PolarisAdsInvalidations", "PolarisAdsInvalidationsLogger", "PolarisFeedQueryConstants", "PolarisFeedState"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.reduce(function(e, t) {
            if (o("PolarisFeedQueryConstants").NON_ORGANIC_FEED_ITEMS.has(t.type)) {
                if ((t.type === o("PolarisFeedState").END_OF_FEED_DEMARCATOR_TYPE || t.type === o("PolarisFeedState").GRAPH_SUGGESTED_USER_FEED_UNIT_TYPE) && t.id != null) return e.add(t.id)
            } else return e.add(t.postId);
            return e
        }, new Set)
    }

    function s(t, n, a) {
        var i = e(t != null ? t : []);
        return n.filter(function(e) {
            var t;
            if (e.media_or_ad == null && e.ad == null) {
                var n = null;
                if (e.end_of_feed_demarcator != null ? n = e.end_of_feed_demarcator : e.suggested_users != null && (n = e.suggested_users), n != null) {
                    var l = i.has(n);
                    return i.add(n), !l
                }
                return !0
            }
            var s = (t = e.media_or_ad) != null ? t : e.ad,
                u = i.has(s);
            if (u && e.ad && a !== !0) {
                var c, d;
                r("InstagramODS").incr("web.ad.feed.duplicate_ad"), o("PolarisAdsInvalidationsLogger").logFeedAdInvalidation(o("PolarisAdsInvalidations").AdInvalidationSubReasons.DUPLICATE_AD_SEEN, (c = e == null ? void 0 : e.adId) != null ? c : "", (d = e == null ? void 0 : e.trackingToken) != null ? d : "")
            } else u && e.media_or_ad && a !== !0 && r("InstagramODS").incr("web.feed.duplicate_organic");
            return i.add(s), !u
        })
    }
    l.filterDuplicateFeedItems = s
}), 98)