__d("polarisFilterUnsupportedNativeFeedItems", ["InstagramODS", "PolarisAdsGatingHelpers", "PolarisIsFeedItemWithOldAdDataModel", "PolarisMediaConstants", "immutable-4.0.0-rc.9", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            BLOKS_NETEGO: "bloks_netego",
            END_OF_FEED_DEMARCATOR: "end_of_feed_demarcator",
            MEDIA_OR_AD: "media_or_ad",
            STORIES_NETEGO: "stories_netego",
            SUGGESTED_USERS: "suggested_users"
        },
        s = "ad",
        u = o("immutable-4.0.0-rc.9").Set([o("PolarisMediaConstants").MediaTypes.IMAGE, o("PolarisMediaConstants").MediaTypes.VIDEO, o("PolarisMediaConstants").MediaTypes.CAROUSEL_V2]),
        c = {
            SUGGESTION_CARDS: "suggestion_cards",
            SUGGESTIONS: "suggestions"
        };

    function d(t) {
        if (s in t) return !!o("PolarisAdsGatingHelpers").allowWebAds();
        if (e.MEDIA_OR_AD in t) {
            var n = t.media_or_ad;
            if (n == null || n.id == null) return !1;
            var a = r("nullthrows")(n.media_type);
            return u.includes(a) ? o("PolarisIsFeedItemWithOldAdDataModel").isFeedItemWithOldAdDataModel(t) ? (r("InstagramODS").incr("web.ads.feed.unsupported_feed_ad_item"), !1) : !0 : (r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.feed.unsupported_feed_item.media_type_" + a), !1)
        } else if (e.SUGGESTED_USERS in t) {
            var i = t.suggested_users;
            return i == null || i[c.SUGGESTIONS] == null && i[c.SUGGESTION_CARDS] == null ? (r("InstagramODS").incr("web.feed.unsupported_feed_item.suggested_users"), !1) : !0
        } else {
            if (e.STORIES_NETEGO in t) return !0;
            if (e.END_OF_FEED_DEMARCATOR in t) return !0;
            if (e.BLOKS_NETEGO in t) return !0
        }
        return r("InstagramODS").incr("web.feed.unsupported_feed_item.unknown"), !1
    }

    function m(e) {
        return e.filter(d)
    }
    l.SupportedFeedItemType = e, l.AD_FEED_ITEM_TYPE = s, l.SupportedSuggestedUserTypes = c, l.filterUnsupportedNativeFeedItems = m
}), 98)