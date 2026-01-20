__d("PolarisFeedHelpers", ["InstagramODS", "polarisFilterUnsupportedNativeFeedItems"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return [].concat(e.map(function(e) {
            var t = e == null ? void 0 : e.explore_story;
            if (t != null) return {
                media_or_ad: babelHelpers.extends({}, t.media_or_ad, {
                    inventory_source: t.inventory_source
                })
            };
            var n = e == null ? void 0 : e.media_or_ad;
            return (n == null ? void 0 : n.ad_id) != null ? (r("InstagramODS").incr("web.ads.feed.received"), {
                ad: n,
                adId: n == null ? void 0 : n.ad_id,
                trackingToken: n == null ? void 0 : n.tracking_token
            }) : e
        }))
    }

    function s(t) {
        return o("polarisFilterUnsupportedNativeFeedItems").filterUnsupportedNativeFeedItems(e(t))
    }
    l.preprocessAndFilterFeedItems = s
}), 98)