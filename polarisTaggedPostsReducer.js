__d("polarisTaggedPostsReducer", ["PolarisPaginationUtils", "distinctArray"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
            byUserId: {},
            pendingByUserId: {}
        },
        u = {
            count: void 0,
            pagination: void 0,
            postIds: []
        };

    function c(t, n) {
        t === void 0 && (t = s);
        var a = n;
        switch (a.type) {
            case "TAGGED_POSTS_UPDATED": {
                var i, l, c = a.data,
                    d = a.fetch,
                    m = a.pageInfo,
                    p = a.posts,
                    _ = a.userId,
                    f = (i = t.byUserId[_]) != null ? i : u;
                return babelHelpers.extends({}, t, {
                    byUserId: babelHelpers.extends({}, t.byUserId, (l = {}, l[_] = babelHelpers.extends({}, f, {
                        count: c.count,
                        pagination: o("PolarisPaginationUtils").reduceFetchResult(f.pagination, d, p, m),
                        postIds: (e || (e = r("distinctArray")))([].concat(f.postIds, c.postIds))
                    }), l))
                })
            }
            case "TAGGED_POSTS_ERRORED": {
                var g, h, y = a.fetch,
                    C = a.userId,
                    b = (g = t.byUserId[C]) != null ? g : u;
                return babelHelpers.extends({}, t, {
                    byUserId: babelHelpers.extends({}, t.byUserId, (h = {}, h[C] = babelHelpers.extends({}, b, {
                        pagination: y != null ? o("PolarisPaginationUtils").reduceFetchResult(b.pagination, y) : o("PolarisPaginationUtils").setPaginationFetching(b.pagination, !1)
                    }), h))
                })
            }
            default:
                return t
        }
    }
    l.INITIAL_STATE = s, l.taggedPostsReducer = c
}), 98)