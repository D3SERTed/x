__d("polarisNormalizeFeedItems", ["PolarisFeedHelpers", "PolarisNormalizeEndOfFeedDemarcator", "PolarisNormalizeInFeedStories", "normalizr", "polarisAdMediaItemSchema", "polarisNormalizeBloksNetego", "polarisNormalizeMediaDicts", "polarisNormalizeSuggestedUsers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Array(new(o("normalizr")).schema.Object({
        ad: o("polarisAdMediaItemSchema").adMediaItemSchema,
        bloks_netego: o("polarisNormalizeBloksNetego").bloksNetegoSchema,
        end_of_feed_demarcator: o("PolarisNormalizeEndOfFeedDemarcator").endOfFeedDemarcatorSchema,
        media_or_ad: o("polarisNormalizeMediaDicts").mediaDictSchema,
        stories_netego: r("PolarisNormalizeInFeedStories"),
        suggested_users: o("polarisNormalizeSuggestedUsers").suggestedUsersSchema
    }));

    function s(t) {
        var n = o("PolarisFeedHelpers").preprocessAndFilterFeedItems(t);
        return o("normalizr").normalize(n, e)
    }
    l.normalizeFeedItems = s
}), 98)