__d("polarisCommentLikeListsReducer", ["PolarisCommentLikeListsState", "PolarisPaginationUtils", "distinctArray", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {};

    function u(t, n) {
        t === void 0 && (t = s);
        var a = n;
        switch (a.type) {
            case "COMMENT_LIKE_LISTS_REQUEST_UPDATED": {
                var i, l, u = (i = t[a.commentId]) != null ? i : o("PolarisCommentLikeListsState").EMPTY_LISTS;
                return babelHelpers.extends({}, t, (l = {}, l[a.commentId] = {
                    pagination: o("PolarisPaginationUtils").reduceFetchResult(u.pagination, a.fetch, a.users, a.pageInfo),
                    userIds: (e || (e = r("distinctArray")))([].concat(u.userIds, a.users.map(function(e) {
                        return r("nullthrows")(e.id)
                    })))
                }, l))
            }
            case "COMMENT_LIKE_LISTS__REQUEST_FAILED":
                return t;
            case "LIKE_COMMENT_REQUESTED": {
                var c, d, m = (c = t[a.commentId]) != null ? c : o("PolarisCommentLikeListsState").EMPTY_LISTS;
                return babelHelpers.extends({}, t, (d = {}, d[a.userId] = {
                    pagination: m.pagination ? o("PolarisPaginationUtils").updatePaginationCounts(m.pagination, function(e) {
                        var t = e.loadedCount,
                            n = e.visibleCount;
                        return {
                            loadedCount: t + 1,
                            visibleCount: n + 1
                        }
                    }) : m.pagination,
                    userIds: [a.userId].concat(m.userIds.filter(function(e) {
                        return e !== a.userId
                    }))
                }, d))
            }
            case "LIKE_COMMENT_SUCCEEDED":
                return t;
            case "LIKE_COMMENT_FAILED": {
                var p, _, f = (p = t[a.commentId]) != null ? p : o("PolarisCommentLikeListsState").EMPTY_LISTS;
                return babelHelpers.extends({}, t, (_ = {}, _[a.commentId] = {
                    pagination: f.pagination ? o("PolarisPaginationUtils").updatePaginationCounts(f.pagination, function(e) {
                        var t = e.loadedCount,
                            n = e.visibleCount;
                        return {
                            loadedCount: t - 1,
                            visibleCount: n - 1
                        }
                    }) : f.pagination,
                    userIds: f.userIds.filter(function(e) {
                        return e !== a.userId
                    })
                }, _))
            }
            case "UNLIKE_COMMENT_REQUESTED": {
                var g, h, y = (g = t[a.commentId]) != null ? g : o("PolarisCommentLikeListsState").EMPTY_LISTS;
                return babelHelpers.extends({}, t, (h = {}, h[a.commentId] = {
                    pagination: y.pagination ? o("PolarisPaginationUtils").updatePaginationCounts(y.pagination, function(e) {
                        var t = e.loadedCount,
                            n = e.visibleCount;
                        return {
                            loadedCount: t - 1,
                            visibleCount: n - 1
                        }
                    }) : y.pagination,
                    userIds: y.userIds.filter(function(e) {
                        return e !== a.userId
                    })
                }, h))
            }
            case "UNLIKE_COMMENT_SUCCEEDED":
                return t;
            case "UNLIKE_COMMENT_FAILED": {
                var C, b, v = (C = t[a.commentId]) != null ? C : o("PolarisCommentLikeListsState").EMPTY_LISTS;
                return babelHelpers.extends({}, t, (b = {}, b[a.commentId] = {
                    pagination: v.pagination ? o("PolarisPaginationUtils").updatePaginationCounts(v.pagination, function(e) {
                        var t = e.loadedCount,
                            n = e.visibleCount;
                        return {
                            loadedCount: t + 1,
                            visibleCount: n + 1
                        }
                    }) : v.pagination,
                    userIds: [a.userId].concat(v.userIds.filter(function(e) {
                        return e !== a.userId
                    }))
                }, b))
            }
            default:
                return t
        }
    }
    l.INITIAL_STATE = s, l.commentLikeListsReducer = u
}), 98)