__d("polarisProfilePostsReducer", ["PolarisIsLoggedIn", "PolarisPaginationUtils", "PolarisProfilePostsActionConstants", "distinctArray", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, n) {
        return !n || n.length === 0 ? t : (e || (e = r("distinctArray")))([].concat(t, n.map(function(e) {
            return r("nullthrows")(e.id)
        })))
    }

    function u(e, t, n) {
        var r, o, a = (r = e.byUserId[t]) != null ? r : m;
        return babelHelpers.extends({}, e, {
            byUserId: babelHelpers.extends({}, e.byUserId, (o = {}, o[t] = babelHelpers.extends({}, a, n(a)), o))
        })
    }

    function c(e, t) {
        var n = babelHelpers.extends({}, e.byUserId);
        for (var o of t) {
            var a, i = o == null || (a = o.user) == null ? void 0 : a.edge_owner_to_timeline_media;
            if (i) {
                var l, u = (i.edges || []).map(function(e) {
                        return e.node
                    }),
                    c = r("nullthrows")(o.user.id),
                    d = (l = n[c]) != null ? l : m;
                n[c] = babelHelpers.extends({}, d, {
                    postIds: s(d.postIds, u)
                })
            }
        }
        return babelHelpers.extends({}, e, {
            byUserId: n
        })
    }
    var d = {
            byUserId: {}
        },
        m = {
            count: void 0,
            pagination: void 0,
            postIds: []
        };

    function p(t, n) {
        t === void 0 && (t = d);
        var a = n;
        switch (a.type) {
            case "PROFILE_PAGE_LOADED": {
                if (o("PolarisIsLoggedIn").isLoggedIn()) return t;
                var i = r("nullthrows")(a.user.edge_owner_to_timeline_media),
                    l = (i.edges || []).map(function(e) {
                        return e.node
                    });
                return u(t, r("nullthrows")(a.user.id), function() {
                    return {
                        count: r("nullthrows")(i.count),
                        pagination: o("PolarisPaginationUtils").reducePrefetchedResult(o("PolarisProfilePostsActionConstants").PAGE_SIZE, l, r("nullthrows")(i.page_info)),
                        postIds: s([], l)
                    }
                })
            }
            case "PROFILE_POSTS_UPDATED": {
                var p = a.data,
                    _ = a.fetch,
                    f = a.pageInfo,
                    g = a.posts,
                    h = a.userId;
                return u(t, h, function(t) {
                    return {
                        count: p.count,
                        pagination: o("PolarisPaginationUtils").reduceFetchResult(t.pagination, _, g, f),
                        postIds: (e || (e = r("distinctArray")))([].concat(t.postIds, p.postIds))
                    }
                })
            }
            case "PROFILE_POSTS_UPDATE_STARTED": {
                var y = a.userId;
                return u(t, y, function(e) {
                    return {
                        pagination: o("PolarisPaginationUtils").setPaginationFetching(e.pagination, !0)
                    }
                })
            }
            case "PROFILE_POSTS_UPDATED_V2": {
                var C = a.data,
                    b = a.userId;
                return u(t, b, function(t) {
                    return {
                        count: C.count,
                        pagination: o("PolarisPaginationUtils").updatePagination(t.pagination, C.pagination),
                        postIds: (e || (e = r("distinctArray")))([].concat(t.postIds, C.postIds))
                    }
                })
            }
            case "PROFILE_POSTS_ERRORED": {
                var v = a.fetch,
                    S = a.userId;
                return u(t, S, function(e) {
                    return {
                        pagination: v != null ? o("PolarisPaginationUtils").reduceFetchResult(e.pagination, v) : o("PolarisPaginationUtils").setPaginationFetching(e.pagination, !1)
                    }
                })
            }
            case "SUL_LOADED_V2": {
                if (a.suggestedUsersPosts == null) return t;
                var R = babelHelpers.extends({}, t.byUserId);
                for (var L of Object.values(a.suggestedUsersPosts || {})) {
                    var E = L.ownerId;
                    if (E != null) {
                        var k, I = (k = R[E]) != null ? k : m;
                        R[E] = babelHelpers.extends({}, I, {
                            postIds: (e || (e = r("distinctArray")))([].concat(I.postIds, [L.id]))
                        })
                    }
                }
                return babelHelpers.extends({}, t, {
                    byUserId: R
                })
            }
            case "FEED_PAGE_LOADED_V2": {
                var T, D;
                return c(t, (T = (D = a.suggestedUserData) == null ? void 0 : D.suggestedUsersList) != null ? T : [])
            }
            case "DELETE_POST_SUCCEEDED": {
                var x, $, P = (x = t.byUserId[a.ownerId]) != null ? x : m;
                return babelHelpers.extends({}, t, {
                    byUserId: babelHelpers.extends({}, t.byUserId, ($ = {}, $[a.ownerId] = babelHelpers.extends({}, P, {
                        postIds: P.postIds.filter(function(e) {
                            return e !== a.postId
                        })
                    }), $))
                })
            }
            case "POST_PAGE_LOADED": {
                var N, M = (((N = a.postData) == null || (N = N.edge_related_profiles) == null ? void 0 : N.edges) || []).map(function(e) {
                        return e.node
                    }),
                    w = babelHelpers.extends({}, t.byUserId);
                for (var A of M || {}) {
                    var F = A == null ? void 0 : A.edge_owner_to_timeline_media;
                    if (F) {
                        var O, B = (F.edges || []).map(function(e) {
                                return e.node
                            }),
                            W = r("nullthrows")(A.id),
                            q = (O = w[W]) != null ? O : m;
                        w[W] = babelHelpers.extends({}, q, {
                            postIds: s(q.postIds, B)
                        })
                    }
                }
                return babelHelpers.extends({}, t, {
                    byUserId: w
                })
            }
            case "SHOW_NEW_UPLOADED_POST": {
                var U, V = a.user.id;
                if (V == null || t.byUserId[V] == null) return t;
                var H = t.byUserId[V],
                    G = [a.post.id].concat(H.postIds.filter(function(e) {
                        return e !== a.post.id
                    }));
                return babelHelpers.extends({}, t, {
                    byUserId: babelHelpers.extends({}, t.byUserId, (U = {}, U[V] = babelHelpers.extends({}, H, {
                        postIds: G
                    }), U))
                })
            }
            default:
                return t
        }
    }
    l.INITIAL_STATE = d, l.INITIAL_USER_POSTS_STATE = m, l.profilePostsReducer = p
}), 98)