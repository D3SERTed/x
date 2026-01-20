__d("polarisGetLocationMediaFromGraphLocation", ["PolarisLocationPostsActionConstants", "PolarisPaginationUtils", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, a, i = r("nullthrows")(e.edge_location_to_media),
            l = ((t = i == null ? void 0 : i.edges) != null ? t : []).map(function(e) {
                return r("nullthrows")(e.node.id)
            }),
            s = ((n = (a = e.edge_location_to_top_posts) == null ? void 0 : a.edges) != null ? n : []).map(function(e) {
                return r("nullthrows")(e.node.id)
            });
        return {
            count: i.count,
            pagination: o("PolarisPaginationUtils").reducePrefetchedResult(o("PolarisLocationPostsActionConstants").PAGE_SIZE, i.edges.map(function(e) {
                return e.node
            }), i.page_info),
            pinsIds: [],
            postIds: l,
            topPostIds: s
        }
    }
    l.default = e
}), 98)