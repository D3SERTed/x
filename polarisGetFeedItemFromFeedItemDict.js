__d("polarisGetFeedItemFromFeedItemDict", ["PolarisFeedState", "PolarisMediaConstants", "immutable-4.0.0-rc.9", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        switch (e) {
            case o("PolarisMediaConstants").MediaTypes.IMAGE:
                return "GraphImage";
            case o("PolarisMediaConstants").MediaTypes.VIDEO:
                return "GraphVideo";
            case o("PolarisMediaConstants").MediaTypes.CAROUSEL_V2:
                return "GraphSidecar";
            default:
                throw new Error("Unsupported media type " + e)
        }
    }

    function s(t) {
        return {
            mediaId: t.mediaId,
            postId: r("nullthrows")(t.id),
            type: e(r("nullthrows")(t.media_type))
        }
    }

    function u(e) {
        return {
            id: e.id,
            trackingInfo: {
                token: e.tracking_token,
                type: r("nullthrows")(e.type).toString()
            },
            type: "GraphSuggestedUserFeedUnit",
            userIds: o("immutable-4.0.0-rc.9").Seq(e.userIds).toList()
        }
    }

    function c(e) {
        return babelHelpers.extends({}, e, {
            type: "bloks_netego"
        })
    }

    function d(e) {
        return {
            filteringTag: null,
            hideUnitIfSeen: e.hide_unit_if_seen === "true",
            reelIds: null,
            title: null,
            trackingToken: e.tracking_token,
            type: "GraphStoriesInFeedItem"
        }
    }

    function m(e) {
        return {
            id: e.id,
            showPastPostsLink: e.groups != null,
            subtitle: e.subtitle,
            title: e.title,
            type: o("PolarisFeedState").END_OF_FEED_DEMARCATOR_TYPE
        }
    }
    l.getFeedItemFromMediaDict = s, l.getFeedItemFromSuggestedUsersDict = u, l.getFeedItemFromBloksNetego = c, l.getFeedItemFromInFeedStories = d, l.getFeedItemFromEndOfFeedDemarcator = m
}), 98)