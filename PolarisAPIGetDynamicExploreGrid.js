__d("PolarisAPIGetDynamicExploreGrid", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = {
            include_fixed_destinations: !0,
            is_nonpersonalized_explore: t,
            is_prefetch: !1,
            max_id: e,
            module: "explore_popular",
            omit_cover_media: !1
        };
        return o("PolarisInstapi").apiGet("/api/v1/discover/web/explore_grid/", {
            query: n
        }).then(function(e) {
            return e.data
        })
    }
    l.getDynamicExploreGrid = e
}), 98)