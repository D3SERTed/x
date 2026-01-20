__d("syncPolarisRelayProfileUser", ["FBLogger", "getErrorSafe", "polarisGetHasUnseenBesties"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n, o = e == null ? void 0 : e.user,
            a = o == null ? void 0 : o.pk,
            i = o == null ? void 0 : o.latest_reel_media;
        if (!(o == null || a == null || i == null || i === 0)) {
            var l = (n = o.reel_media_seen_timestamp) != null ? n : 0,
                s = r("polarisGetHasUnseenBesties")(o.latest_besties_reel_media, l);
            try {
                t({
                    reel: {
                        didInvalidate: !1,
                        expiringAt: void 0,
                        id: a,
                        isCloseFriends: s,
                        isFanClubStory: !1,
                        isLoading: !1,
                        itemIds: void 0,
                        latestReelMedia: i,
                        muted: void 0,
                        ownerType: "GraphUser",
                        prefetchCount: void 0,
                        rankedPosition: void 0,
                        seen: l,
                        seenRankedPosition: void 0,
                        userId: a
                    },
                    type: "PROFILE_PAGE_SYNC_RELAY_REEL"
                })
            } catch (e) {
                var u = r("getErrorSafe")(e);
                r("FBLogger")("ig_web").catching(u).warn("Failed to sync profile reel to redux")
            }
        }
    }
    l.default = e
}), 98)