__d("subscribeToPolarisRelayViewerStories", ["FBLogger", "PolarisReelTypes", "PolarisStoriesV3ReelPageStandaloneQuery.graphql", "PolarisViewer", "buildSubscriptionForQuery", "getErrorSafe", "polarisGetMappedReelTypeFromReelDict", "polarisNormalizeReels", "polarisTransformReelEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = !1;

    function s(e, t) {
        try {
            var n, a, i = e == null || (n = e.xdt_api__v1__feed__reels_media) == null || (n = n.reels_media) == null ? void 0 : n[0];
            if (i == null) return;
            var l = r("polarisGetMappedReelTypeFromReelDict")(i);
            if (l === o("PolarisReelTypes").UNSUPPORTED_REEL_TYPE) return;
            var s = o("polarisTransformReelEntities").transformReelEntities(o("polarisNormalizeReels").normalizeReels([i]).entities),
                u = Object.values(s.reels)[0];
            if (((a = u.itemIds) == null ? void 0 : a.length) === 0) return;
            t({
                reel: u,
                type: "VIEWER_STORY_RELAY_SYNC"
            })
        } catch (e) {
            var c = r("getErrorSafe")(e);
            r("FBLogger")("ig_web").catching(c).warn("Failed to sync standalone story data to redux")
        }
    }

    function u(t, n, a, i) {
        function l() {
            var l, u, c, d = i.getCurrentRouterState(),
                m = (l = (u = d.pushViewStack) == null ? void 0 : u[0]) != null ? l : d.main;
            if (m.route.tracePolicy === "polaris.StoriesPage") {
                var p = (c = m.route.rootView.props) == null ? void 0 : c.user_id;
                if (!(p !== r("PolarisViewer").id || e)) {
                    e = !0;
                    var _ = m.passthroughProps != null ? m.passthroughProps.initialMediaId : m.route.params.initial_media_id;
                    o("buildSubscriptionForQuery").buildSubscriptionForQuery(t, n, a, r("PolarisStoriesV3ReelPageStandaloneQuery.graphql"), s, {
                        media_id: _,
                        reel_ids_arr: [p]
                    })
                }
            }
        }
        i.listen(l), l()
    }
    l.default = u
}), 98)