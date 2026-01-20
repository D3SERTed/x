__d("polarisGetProfilePostsFromNativeResponse", ["PolarisPaginationUtils", "polarisNormalizeMediaDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = o("polarisNormalizeMediaDicts").normalizeMediaDicts(e.items).entities.mediaDicts,
            n = Object.keys(t || []);
        return {
            count: e.num_results,
            pagination: o("PolarisPaginationUtils").createPaginationState({
                endCursor: e.next_max_id,
                hasNextPage: e.more_available,
                isFetching: !1,
                loadedCount: n.length,
                visibleCount: n.length
            }),
            postIds: n
        }
    }
    l.default = e
}), 98)