__d("polarisTransformFeedItemListEntities", ["InstagramODS", "PolarisCommentModel", "PolarisFeedItemModel", "PolarisFeedTypes", "PolarisPostModel", "PolarisUserModel", "filterNulls", "polarisAdMediaItemSchema", "polarisFilterUnsupportedNativeFeedItems", "polarisTransformEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = t.map(function(t) {
            var n = Object.keys(t).map(function(e) {
                return t[e]
            })[0];
            return n == null || e[n] == null ? null : e[n]
        });
        return r("filterNulls")(n)
    }

    function s(e, t, n, o) {
        var a = r("PolarisPostModel").fromNativeResponse(e, o).toReduxStore();
        return t.has(a.id) && (a.isSponsored = !0, a.viewStateItemType = n[a.id].view_state_item_type), a
    }

    function u(e) {
        var t = {};
        return e == null || Object.keys(e).forEach(function(n) {
            var o = e[n],
                a = o.items[0].pk;
            a == null ? r("InstagramODS").incr("web.ads.feed.polarisTransformFeedItemListEntities.mediaPk.null") : a === n ? r("InstagramODS").incr("web.ads.feed.polarisTransformFeedItemListEntities.mediaPk.match") : a !== n && r("InstagramODS").incr("web.ads.feed.polarisTransformFeedItemListEntities.mediaPk.mismatch"), a != null && (t[a] = n)
        }), t
    }

    function c(t) {
        var n, a, i, l, c = t.entities,
            d = (n = c.groups) == null ? void 0 : n[o("PolarisFeedTypes").PaginationSource.PAST_POSTS],
            m = (a = c.groups) == null ? void 0 : a[o("PolarisFeedTypes").PaginationSource.FEED_RECS],
            p = r("polarisTransformEntities")(c.adMediaItems || {}, function(e) {
                return o("polarisAdMediaItemSchema").transformAdMediaItem(e)
            }),
            _ = u(c.adMediaItems),
            f = new Set(Object.keys(p)),
            g = babelHelpers.extends({}, r("polarisTransformEntities")(c.mediaDicts || {}, function(e) {
                return r("PolarisFeedItemModel").fromNativeResponse(babelHelpers.extends({}, e, {
                    feedItemType: o("polarisFilterUnsupportedNativeFeedItems").SupportedFeedItemType.MEDIA_OR_AD
                })).toReduxStore()
            }), r("polarisTransformEntities")(c.suggestedUsers || {}, function(e) {
                return r("PolarisFeedItemModel").fromNativeResponse(babelHelpers.extends({}, e, {
                    feedItemType: o("polarisFilterUnsupportedNativeFeedItems").SupportedFeedItemType.SUGGESTED_USERS
                })).toReduxStore()
            }), r("polarisTransformEntities")(c.inFeedStories || {}, function(e) {
                return r("PolarisFeedItemModel").fromNativeResponse(babelHelpers.extends({}, e, {
                    feedItemType: o("polarisFilterUnsupportedNativeFeedItems").SupportedFeedItemType.STORIES_NETEGO
                })).toReduxStore()
            }), r("polarisTransformEntities")(c.endOfFeedDemarcator || {}, function(e) {
                return r("PolarisFeedItemModel").fromNativeResponse(babelHelpers.extends({}, e, {
                    feedItemType: o("polarisFilterUnsupportedNativeFeedItems").SupportedFeedItemType.END_OF_FEED_DEMARCATOR
                })).toReduxStore()
            }), r("polarisTransformEntities")(c.bloksNetego || {}, function(e) {
                return r("PolarisFeedItemModel").fromNativeResponse(babelHelpers.extends({}, e, {
                    feedItemType: o("polarisFilterUnsupportedNativeFeedItems").SupportedFeedItemType.BLOKS_NETEGO
                })).toReduxStore()
            }));
        return {
            ads: p,
            comments: r("polarisTransformEntities")(c.commentDicts || {}, function(e) {
                return r("PolarisCommentModel").fromNativeResponse(e).toReduxStore()
            }),
            feedItems: [].concat(e(g, t.result), e(g, (i = m == null ? void 0 : m.feedItems) != null ? i : [])),
            groups: c.groups,
            pastPostsFeedItems: e(g, (l = d == null ? void 0 : d.feedItems) != null ? l : []),
            posts: r("polarisTransformEntities")(c.mediaDicts || {}, function(e) {
                return s(e, f, p, _)
            }),
            users: r("polarisTransformEntities")(c.userDicts || {}, function(e) {
                return r("PolarisUserModel").fromNativeResponse(e).toReduxStore()
            })
        }
    }
    l.transformFeedItemListEntities = c
}), 98)