__d("subscribeToPolarisRelayExploreGridPosts", ["FBLogger", "PolarisDynamicExploreActions", "PolarisExploreUtil", "PolarisExploreV2ExploreGridFragment", "PolarisExploreV2ExploreGridRootQuery", "buildSubscriptionForQuery", "getErrorSafe", "polarisDeepClone", "polarisNormalizeSectionalItems"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return function(t, n, a) {
            try {
                var i, l, s;
                if ((t == null ? void 0 : t.xdt_api__v1__explore__grid_connection) == null) return;
                var u = t.xdt_api__v1__explore__grid_connection.edges.map(function(e) {
                        return r("polarisDeepClone")(e.node)
                    }),
                    c = r("polarisNormalizeSectionalItems")(u);
                u.length > 0 && c.length === 0 && r("FBLogger")("ig_web").warn("Normalization failed for relay explore grid posts"), c.length === 0 && r("FBLogger")("ig_web").mustfix("subscribeToPolarisRelayExploreGridPosts: normalization failed for explore grid posts");
                var d = o("PolarisDynamicExploreActions").getMediaFromSectionalItems(c),
                    m = e,
                    p = (i = t == null || (l = t.xdt_api__v1__explore__grid_connection) == null || (l = l.page_info) == null ? void 0 : l.start_cursor) != null ? i : "";
                n({
                    isNonPersonalizedExplore: m,
                    media: d,
                    pagination: {
                        cursor: p,
                        isLoading: !1,
                        moreAvailable: ((s = t.xdt_api__v1__explore__grid_connection) == null || (s = s.page_info) == null ? void 0 : s.has_next_page) === !0
                    },
                    sectionalItems: c,
                    type: "DYNAMIC_EXPLORE_GRID_RELAY_SYNC"
                })
            } catch (e) {
                var _ = r("getErrorSafe")(e);
                r("FBLogger")("ig_web").catching(_).warn("Failed to sync explore grid posts to redux")
            }
        }
    }

    function s(t, n, a) {
        function i(i) {
            var l = i === o("PolarisExploreUtil").ExplorePersonalizationOptions.NOT_PERSONALIZED;
            o("buildSubscriptionForQuery").buildSubscriptionForFragment(t, n, a, r("PolarisExploreV2ExploreGridRootQuery"), r("PolarisExploreV2ExploreGridFragment"), e(l), {
                is_nonpersonalized_explore: l
            })
        }
        i(o("PolarisExploreUtil").ExplorePersonalizationOptions.FOR_YOU), i(o("PolarisExploreUtil").ExplorePersonalizationOptions.NOT_PERSONALIZED)
    }
    l.default = s
}), 98)