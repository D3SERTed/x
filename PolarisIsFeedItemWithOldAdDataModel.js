__d("PolarisIsFeedItemWithOldAdDataModel", ["InstagramODS", "polarisFilterUnsupportedNativeFeedItems"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n = ((t = e[o("polarisFilterUnsupportedNativeFeedItems").SupportedFeedItemType.MEDIA_OR_AD]) == null ? void 0 : t.injected) != null;
        return n ? (r("InstagramODS").incr("web.ads.feed.old_data_model"), !0) : !1
    }
    l.isFeedItemWithOldAdDataModel = e
}), 98)