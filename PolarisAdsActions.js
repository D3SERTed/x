__d("PolarisAdsActions", ["FBLogger", "err", "polarisAdMediaItemSchema", "polarisGetCommentFromCommentDict", "polarisGetPostFromMediaDict", "polarisGetUserFromUserDict", "polarisNormalizeMediaDicts", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.adActivityData,
            n = e.ads,
            r = e.comments,
            o = e.feedItems,
            a = e.posts,
            i = e.users;
        return {
            adActivityData: t,
            ads: n,
            comments: r,
            feedItems: o,
            posts: a,
            type: "ADS_FEED_HISTORY_LOADED",
            users: i
        }
    }

    function s(e) {
        var t = e.adActivityData,
            n = e.ads,
            r = e.posts,
            o = e.reels,
            a = e.relationships,
            i = e.users;
        return {
            adActivityData: t,
            ads: n,
            posts: r,
            reels: o,
            relationships: a,
            type: "STORY_AD_ACTIVITY_LOADED",
            users: i
        }
    }

    function u(e, t) {
        return function(n) {
            var a, i = o("polarisAdMediaItemSchema").transformAdMediaItem(e),
                l = o("polarisAdMediaItemSchema").getMediaDictFromAdMediaItem(e),
                s = l.pk,
                u = t != null ? t : l.code;
            if (u == null) {
                var c = r("err")("Ad media dict has no short code");
                throw r("FBLogger")("ig_web").catching(c), c
            }
            if (s == null) {
                var d = r("err")("Ad media dict has no post id");
                throw r("FBLogger")("ig_web").catching(d), d
            }
            var m = o("polarisNormalizeMediaDicts").normalizeMediaDicts([l]).entities,
                p = m.commentDicts,
                _ = m.mediaDicts,
                f = m.userDicts,
                g = Object.keys(_).map(function(e) {
                    return babelHelpers.extends({}, o("polarisGetPostFromMediaDict").getPostFromMediaDict(_[e]), {
                        isSponsored: !0
                    })
                }),
                h = Object.keys(f).map(function(e) {
                    return r("polarisGetUserFromUserDict")(f[e])
                }),
                y = Object.keys(p).map(function(e) {
                    return o("polarisGetCommentFromCommentDict").getCommentFromCommentDict(p[e])
                });
            n({
                comments: y,
                posts: g,
                shortCode: u,
                type: "POST_LOADED_V2",
                users: h
            }), n({
                ads: (a = {}, a[s] = i, a),
                type: "AD_MEDIA_INFO_LOADED"
            })
        }
    }

    function c(e) {
        return r("vulture")("-SEqWYTkWYDVbDR_QY8uff78Kl0="), e * 1e3 > Date.now()
    }

    function d(e, t) {
        return e.availableStoryAdIds.filter(function(e) {
            var n, r;
            return c((n = (r = t.get(e)) == null ? void 0 : r.expiringAt) != null ? n : 0)
        })
    }
    l.loadAdsFeedHistory = e, l.loadStoryAdActivity = s, l.adMediaInfoLoaded = u, l.getValidStoryAdIds = d
}), 98)