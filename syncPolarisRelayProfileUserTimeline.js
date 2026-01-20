__d("syncPolarisRelayProfileUserTimeline", ["FBLogger", "getErrorSafe", "handlePolarisProfilePostsAPIResponse"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        var o, a = e == null || (o = e.xdt_api__v1__feed__user_timeline_graphql_connection) == null ? void 0 : o.edges;
        if (a != null) {
            var i = a.map(function(e) {
                return e.node
            }).filter(function(e) {
                return (e == null ? void 0 : e.pk) != null
            });
            if (i.length) try {
                t(r("handlePolarisProfilePostsAPIResponse")({
                    items: i
                }, n))
            } catch (e) {
                r("FBLogger")("ig_web").catching(r("getErrorSafe")(e)).warn("Failed to sync profile posts to redux")
            }
        }
    }
    l.default = e
}), 98)