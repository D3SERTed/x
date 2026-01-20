__d("subscribeToPolarisRelayChainedPosts", ["PolarisChainedPostsPaginationQuery", "PolarisChainedPostsRootQuery", "PolarisPostActionPostLoadedV2", "buildSubscriptionForQuery"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        if ((e == null ? void 0 : e.xdt_api__v1__discover__chaining_experience_feed_connection) != null) {
            var r = e.xdt_api__v1__discover__chaining_experience_feed_connection.edges.map(function(e) {
                return e.node.media_or_ad
            });
            t(o("PolarisPostActionPostLoadedV2").postLoadedV2(r))
        }
    }

    function s(t, n, a) {
        return o("buildSubscriptionForQuery").buildSubscriptionForFragment(t, n, a, r("PolarisChainedPostsRootQuery"), r("PolarisChainedPostsPaginationQuery"), e)
    }
    l.default = s
}), 98)