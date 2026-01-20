__d("PolarisActivityStoryActions", ["PolarisAPIGetInboxData", "PolarisAPIPostInboxSeenData", "PolarisFollowRequestActions", "polarisNormalizeActivityFeedItem", "polarisNormalizeSuggestions", "polarisTransformActivityFeedItemEntities", "polarisTransformSuggestionEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return {
            type: "ACTIVITY_FEED_REQUESTED"
        }
    }

    function s(e) {
        return {
            payload: e,
            type: "ACTIVITY_FEED_LOADED"
        }
    }

    function u(e) {
        return {
            error: e,
            type: "ACTIVITY_FEED_FAILED"
        }
    }

    function c() {
        return {
            type: "ACTIVITY_FEED_CHECKED"
        }
    }

    function d() {
        return {
            type: "ACTIVITY_BANNER_DISMISSED"
        }
    }

    function m(e) {
        return {
            maxId: e,
            type: "NEXT_MAX_ID_RECEIVED"
        }
    }

    function p(t, n) {
        return function(a) {
            return a(e()), a(o("PolarisFollowRequestActions").loadFollowRequests()), o("PolarisAPIGetInboxData").getInboxData(t, n).then(function(e) {
                var t, n, i, l, u = e.new_stories.concat(e.old_stories),
                    c = (t = r("polarisTransformActivityFeedItemEntities")(r("polarisNormalizeActivityFeedItem")(e.old_stories).entities.items).items) != null ? t : {},
                    d = (n = r("polarisTransformActivityFeedItemEntities")(r("polarisNormalizeActivityFeedItem")(e.new_stories).entities.items).items) != null ? n : {},
                    p = {};
                if (e.aymf && Array.isArray(e.aymf.items)) {
                    var f = o("polarisNormalizeSuggestions").normalizeSuggestions(e.aymf.items),
                        g = r("polarisTransformSuggestionEntities")(f),
                        h = g.suggestions;
                    (h != null ? h : []).forEach(function(e) {
                        e.id != null && (p[e.id] = e)
                    })
                }
                a(m(e.next_max_id)), a(s({
                    clientTimestampInMS: Math.floor(Date.now()),
                    new_stories: d,
                    old_stories: c,
                    partition: (i = e == null || (l = e.partition) == null ? void 0 : l.time_bucket) != null ? i : {
                        headers: [],
                        indices: []
                    },
                    suggested_users: p,
                    timestamp: parseInt(e.last_checked, 10)
                }));
                var y = _(u);
                for (var C of y.entries()) {
                    var b = C[0],
                        v = C[1];
                    a({
                        relationshipInfo: v,
                        targetUserId: b,
                        type: "RELATIONSHIP_INFO_LOADED"
                    })
                }
                a({
                    type: "ACTIVITY_FEED_HIDE_LOADER"
                })
            }, function(e) {
                a(u(e))
            })
        }
    }

    function _(e) {
        var t = new Map;
        for (var n of e) {
            var r = n.args.inline_follow,
                o = r == null ? void 0 : r.user_relationship;
            if (!(r == null || o == null)) {
                var a = String(r.user_info.id);
                t.set(a, o)
            }
        }
        return t
    }

    function f() {
        return function(e) {
            var t = o("PolarisAPIPostInboxSeenData").postInboxSeenData().catch(function() {});
            return e(c()), t
        }
    }

    function g() {
        return function(e) {
            e(d())
        }
    }
    l.loadActivityFeed = p, l.activityFeedChecked = f, l.activityBannerDismissed = g
}), 98)