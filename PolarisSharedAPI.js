__d("PolarisSharedAPI", ["IGNavChain", "PolarisContainerModuleUtils", "PolarisInstajax", "PolarisInstapi", "PolarisPerformanceLogger", "justknobx", "performanceNow"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e) {
        var t, n = r("IGNavChain").getInstance();
        return o("PolarisInstapi").apiPost("/api/v1/friendships/create/{target_user_id}/", {
            body: {
                container_module: o("PolarisContainerModuleUtils").getContainerModule(n == null || (t = n.last()) == null ? void 0 : t.pageID),
                nav_chain: n == null ? void 0 : n.getNavChainForSend(),
                user_id: e
            },
            path: {
                target_user_id: e
            }
        }).then(function(e) {
            return {
                result: e.data.friendship_status.following === !0 ? "following" : "requested"
            }
        })
    }

    function u(e) {
        var t, n = r("IGNavChain").getInstance();
        return o("PolarisInstapi").apiPost("/api/v1/friendships/destroy/{target_user_id}/", {
            body: {
                container_module: o("PolarisContainerModuleUtils").getContainerModule(n == null || (t = n.last()) == null ? void 0 : t.pageID),
                nav_chain: n == null ? void 0 : n.getNavChainForSend(),
                user_id: e
            },
            path: {
                target_user_id: e
            }
        })
    }

    function c(e) {
        return r("justknobx")._("111") ? o("PolarisInstapi").apiPost("/api/v1/friendships/remove_follower/{target_user_id}/", {
            path: {
                target_user_id: e
            }
        }).then(function(e) {
            return e.data
        }) : o("PolarisInstapi").apiPost("/api/v1/web/friendships/{user_id}/remove_follower/", {
            path: {
                user_id: e
            }
        }).then(function(e) {
            return e.data
        })
    }

    function d(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/friendships/{user_id}/block/", {
            path: {
                user_id: e
            }
        })
    }

    function m(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/friendships/{user_id}/unblock/", {
            path: {
                user_id: e
            }
        })
    }

    function p(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/tags/follow/{tag_name}/", {
            path: {
                tag_name: e
            }
        })
    }

    function _(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/tags/unfollow/{tag_name}/", {
            path: {
                tag_name: e
            }
        })
    }

    function f(e, t, n) {
        var r = {};
        return t === !0 && (r.target_posts_author_id = e), n === !0 && (r.target_reel_author_id = e), o("PolarisInstapi").apiPost("/api/v1/friendships/mute_posts_or_story_from_follow/", {
            body: r
        }).then(function(e) {
            return e.data
        })
    }

    function g(e, t, n) {
        var r = {};
        return t === !0 && (r.target_posts_author_id = e), n === !0 && (r.target_reel_author_id = e), o("PolarisInstapi").apiPost("/api/v1/friendships/unmute_posts_or_story_from_follow/", {
            body: r
        }).then(function(e) {
            return e.data
        })
    }

    function h(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/restrict_action/restrict/", {
            body: {
                target_user_id: e
            }
        })
    }

    function y(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/restrict_action/unrestrict/", {
            body: {
                target_user_id: e
            }
        })
    }
    var C = "/graphql/query/";

    function b(e, t, n, r, a) {
        return o("PolarisInstapi").apiGet("/api/v1/web/search/topsearch/", {
            query: {
                context: e,
                include_reel: String(!0),
                query: t,
                rank_token: n,
                search_session_id: r,
                search_surface: "web_top_search"
            }
        }, {
            before: a
        }).then(function(e) {
            return e.data
        })
    }

    function v(e, t, n, r, a) {
        return o("PolarisInstapi").apiGet("/api/v1/web/location_search/", {
            query: {
                latitude: n,
                longitude: r,
                rank_token: t,
                search_query: e
            }
        }, {
            before: a
        }).then(function(e) {
            return e.data
        })
    }

    function S(t, n, a, i) {
        var l = JSON.stringify(n),
            s = (e || (e = r("performanceNow")))();
        return o("PolarisInstajax").get_UNTYPED(C, {
            query_id: t,
            variables: l
        }, babelHelpers.extends({}, a, {
            alwaysPassCsrfTokenToSameOrigin: !0,
            urlErrorFormatter: function(t, n) {
                return t + "?query_hash=" + n.query_hash
            }
        }), i).then(function(n) {
            return o("PolarisPerformanceLogger").logGraphQLQueryTiming(t, Math.round((e || (e = r("performanceNow")))() - s)), n
        })
    }

    function R(e) {
        var t = e.hashtags,
            n = t === void 0 ? [] : t,
            r = e.places,
            a = r === void 0 ? [] : r,
            i = e.section,
            l = e.users,
            s = l === void 0 ? [] : l,
            u = e.keywords,
            c = u === void 0 ? [] : u;
        return o("PolarisInstapi").apiPost("/api/v1/web/search/hide_search_entities/", {
            body: {
                hashtag: JSON.stringify(n.map(function(e) {
                    return e.fbid
                })),
                keyword_names: JSON.stringify(c.map(function(e) {
                    return e.name
                })),
                place: JSON.stringify(a.map(function(e) {
                    return e.locationId
                })),
                section: i,
                user: JSON.stringify(s.map(function(e) {
                    return e.pk
                }))
            }
        }).then(function(e) {
            return e.data
        })
    }

    function L(e, t) {
        return o("PolarisInstapi").apiGet("/api/v1/fbsearch/non_profiled_serp/", {
            query: {
                query: e
            }
        }, {
            before: t
        }).then(function(e) {
            return e.data
        })
    }
    l.followUser = s, l.unfollowUser = u, l.removeFollower = c, l.blockUser = d, l.unblockUser = m, l.followHashtag = p, l.unfollowHashtag = _, l.muteUser = f, l.unmuteUser = g, l.restrictUser = h, l.unrestrictUser = y, l.search = b, l.searchLocations = v, l.query = S, l.hideSearchEntities = R, l.nonProfiledSearch = L
}), 98)