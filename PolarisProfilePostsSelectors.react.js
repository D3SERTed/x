__d("PolarisProfilePostsSelectors.react", ["PolarisPaginationUtils", "PolarisReactRedux.react", "filterNulls", "polarisCreateSelectorWithArg", "polarisProfilePostsReducer", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e = r("polarisCreateSelectorWithArg"))(function(e) {
            return e.profilePosts.byUserId
        }, function(e) {
            return function(t) {
                var n, r = (n = e[t]) != null ? n : o("polarisProfilePostsReducer").INITIAL_USER_POSTS_STATE,
                    a = r.pagination,
                    i = r.postIds;
                return i.slice(0, o("PolarisPaginationUtils").getVisibleCount(a))
            }
        }),
        u = e(function(e) {
            return e.profilePosts.byUserId
        }, function(e) {
            return function(t) {
                var n, r = (n = e[t]) != null ? n : null,
                    a = r != null && o("PolarisPaginationUtils").isFetching(r.pagination);
                return r === null || r.pagination === void 0 || r.postIds.length === 0 && a ? {
                    fetchingPostIds: a,
                    postIds: null
                } : {
                    fetchingPostIds: a,
                    postIds: r.postIds.slice(0, 3)
                }
            }
        }),
        c = e(function(e) {
            return e.profilePosts.byUserId
        }, function(e) {
            return function(t) {
                var n, r = (n = e[t]) != null ? n : o("polarisProfilePostsReducer").INITIAL_USER_POSTS_STATE,
                    a = r.postIds;
                return a
            }
        }),
        d = e(function(e) {
            return e.profilePosts.byUserId
        }, function(e) {
            return function(t) {
                var n;
                return ((n = e[t]) != null ? n : o("polarisProfilePostsReducer").INITIAL_USER_POSTS_STATE).pagination
            }
        });

    function m(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = function(n) {
            return d(n, e)
        }, t[0] = e, t[1] = n) : n = t[1], o("PolarisReactRedux.react").useSelector(n)
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = function(n) {
            var t = s(n, e);
            return r("filterNulls")(t.map(function(e) {
                return n.posts.byId.get(e)
            }))
        }, t[0] = e, t[1] = n) : n = t[1], o("PolarisReactRedux.react").useSelector(n)
    }
    l.getVisiblePostIdsForUserId = s, l.getUserHoverCardProfilePostsForUserId = u, l.getAllPostIdsForUserId = c, l.getPaginationForUserId = d, l.usePolarisPaginationForUserId = m, l.usePolarisProfilePosts = p
}), 98)