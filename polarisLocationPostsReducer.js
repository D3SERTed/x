__d("polarisLocationPostsReducer", ["PolarisLocationMediaModel", "PolarisLocationPostsActionConstants", "PolarisLocationPostsTypes", "PolarisPaginationUtils", "nullthrows", "polarisCreateSelectorWithArg"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e = r("polarisCreateSelectorWithArg"))(function(e) {
            return e.locationPosts.byLocationId
        }, function(e) {
            return e.posts.byId
        }, function(e, t) {
            return function(n) {
                var a = r("nullthrows")(e[n]),
                    i = a.topPostIds;
                return i.slice(0, o("PolarisLocationPostsActionConstants").PAGE_SIZE).map(function(e) {
                    return r("nullthrows")(t.get(e))
                })
            }
        }),
        u = e(function(e) {
            return e.locationPosts.byLocationId
        }, function(e) {
            return e.posts.byId
        }, function(e, t) {
            return function(n) {
                var a = r("nullthrows")(e[n]),
                    i = a.pagination,
                    l = a.postIds,
                    s = a.topPostIds,
                    u = i != null ? o("PolarisPaginationUtils").getVisibleCount(i) : l.length;
                return l.filter(function(e) {
                    return !s.includes(e)
                }).slice(0, u).map(function(e) {
                    return r("nullthrows")(t.get(e))
                })
            }
        }),
        c = e(function(e) {
            return e.locationPosts.byLocationId
        }, function(e) {
            return e.exploreMap.pins
        }, function(e, t) {
            return function(n) {
                var o = r("nullthrows")(e[n]),
                    a = o.pinsIds;
                return a.filter(function(e) {
                    return t[e] != null && t[e].location !== n
                }).map(function(e) {
                    return r("nullthrows")(t[e])
                })
            }
        }),
        d = e(function(e) {
            return e.locationPosts.byLocationId
        }, function(e) {
            return function(t) {
                var n = r("nullthrows")(e[t]);
                return n == null ? void 0 : n.pagination
            }
        }),
        m = e(function(e) {
            return e.locationPosts.byLocationId
        }, function(e) {
            return function(t) {
                var n, o = r("nullthrows")(e[t]);
                return (n = o.paginationV2) != null ? n : g
            }
        });

    function p(e, t) {
        return !t || t.length === 0 ? e : [].concat(e, t.filter(function(t) {
            return !e.includes(t)
        }))
    }

    function _(e, t) {
        return p(e, t)
    }
    var f = {
            byLocationId: {}
        },
        g = {
            endCursor: null,
            hasNextPage: null,
            isFetching: !1,
            nextMediaIds: [],
            nextPage: null
        },
        h = {
            count: void 0,
            pagination: void 0,
            paginationV2: g,
            pinsIds: [],
            postIds: [],
            topPostIds: []
        };

    function y(e, t) {
        e === void 0 && (e = f);
        var n = t;
        switch (n.type) {
            case "LOCATION_PAGE_LOADED_V2": {
                var a, i, l, s, u = r("nullthrows")((a = n.locationData) == null || (a = a.location_info) == null ? void 0 : a.location_id),
                    c = (i = e.byLocationId[u]) != null ? i : h,
                    d = r("PolarisLocationMediaModel").fromNativeResponse((l = {}, l[o("PolarisLocationPostsTypes").LOCATION_TAB_TYPES.RANKED] = n.locationData[o("PolarisLocationPostsTypes").LOCATION_TAB_TYPES.RANKED], l[o("PolarisLocationPostsTypes").LOCATION_TAB_TYPES.RECENT] = n.locationData[o("PolarisLocationPostsTypes").LOCATION_TAB_TYPES.RECENT], l.nearby = n.locationData.nearby, l)).toReduxStore();
                return babelHelpers.extends({}, e, {
                    byLocationId: babelHelpers.extends({}, e.byLocationId, (s = {}, s[u] = {
                        count: d.count,
                        paginationV2: babelHelpers.extends({}, d.paginationV2, {
                            isFetching: !1
                        }),
                        pinsIds: _(c.pinsIds, d.pinsIds),
                        postIds: p(c.postIds, d.postIds),
                        topPostIds: p(c.topPostIds, d.topPostIds)
                    }, s))
                })
            }
            default:
                return e
        }
    }
    l.getAllTopPostsByLocation = s, l.getVisibleRecentPostsByLocation = u, l.getNearbyPinsByLocation = c, l.getPaginationForLocation = d, l.getPaginationForLocationV2 = m, l.INITIAL_STATE = f, l.locationPostsReducer = y
}), 98)