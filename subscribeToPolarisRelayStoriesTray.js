__d("subscribeToPolarisRelayStoriesTray", ["FBLogger", "PolarisLiveActions", "PolarisReelTypes", "PolarisStoriesV3TrayContainerQuery", "PolarisStoryState", "buildSubscriptionForQuery", "getErrorSafe", "polarisGetMappedReelTypeFromReelDict", "polarisNormalizeReels", "polarisTransformReelEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return function(t, n) {
            var a, i, l = (a = t == null || (i = t.xdt_api__v1__feed__reels_tray) == null ? void 0 : i.broadcasts) != null ? a : [];
            if (l.length > 0) try {
                n(o("PolarisLiveActions").loadBroadcasts(l))
            } catch (e) {
                var s = r("getErrorSafe")(e);
                r("FBLogger")("ig_web").catching(s).warn("Failed to sync stories tray live to redux")
            }
            try {
                var u, c, d = (u = t == null || (c = t.xdt_api__v1__feed__reels_tray) == null ? void 0 : c.tray) != null ? u : [],
                    m = d.filter(function(e) {
                        return r("polarisGetMappedReelTypeFromReelDict")(e) !== o("PolarisReelTypes").UNSUPPORTED_REEL_TYPE
                    });
                if (m.length > 0) {
                    var p, _, f, g, h = o("polarisTransformReelEntities").transformReelEntities(o("polarisNormalizeReels").normalizeReels(m).entities);
                    n({
                        posts: (p = h.posts) != null ? p : {},
                        reels: (_ = h.reels) != null ? _ : {},
                        relationships: (f = h.relationships) != null ? f : {},
                        type: "STORY_TRAY_RELAY_SYNC",
                        users: (g = h.users) != null ? g : {},
                        variant: e === "following" ? o("PolarisStoryState").PolarisStoryTrayVariants.FOLLOWING : o("PolarisStoryState").PolarisStoryTrayVariants.HOME
                    })
                }
            } catch (e) {
                var y = r("getErrorSafe")(e);
                r("FBLogger")("ig_web").catching(y).warn("Failed to sync stories tray to redux")
            }
        }
    }

    function s(t, n, a) {
        function i(i) {
            o("buildSubscriptionForQuery").buildSubscriptionForQuery(t, n, a, r("PolarisStoriesV3TrayContainerQuery"), e(i), {
                data: {
                    is_following_feed: i === "following"
                }
            })
        }
        i("home"), i("following")
    }
    l.default = s
}), 98)