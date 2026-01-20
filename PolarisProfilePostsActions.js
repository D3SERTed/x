__d("PolarisProfilePostsActions", ["FBLogger", "InstagramODS", "PolarisAPIGetProfilePosts", "PolarisAPIQuery", "PolarisGenericStrings", "PolarisLegacyGraphQLPaginationUtils", "PolarisPaginationUtils", "PolarisPostModel", "PolarisProfileLogger", "PolarisProfilePostsActionConstants", "PolarisProfilePostsModel", "PolarisProfilePostsSelectors.react", "PolarisReelModel", "PolarisUserModel", "asyncToGeneratorRuntime", "getErrorSafe", "handlePolarisProfilePostsAPIResponse", "justknobx", "nullthrows", "polarisGetUsersFromGraphMedia", "polarisLogAction"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 0,
        s = "7950326061742207",
        u = "18113378221181848",
        c = o("PolarisLegacyGraphQLPaginationUtils").generatePaginationActionCreators({
            getState: function(t, n, r, o) {
                var e;
                return o ? null : (e = t.profilePosts.byUserId[n]) == null ? void 0 : e.pagination
            },
            onError: function(t, n, r, a) {
                return {
                    err: t,
                    fetch: n,
                    toast: {
                        actionHandler: a,
                        actionText: o("PolarisGenericStrings").RETRY_TEXT,
                        text: o("PolarisGenericStrings").FAILED_TO_LOAD_TEXT
                    },
                    type: "PROFILE_POSTS_ERRORED",
                    userId: r
                }
            },
            onUpdate: function(t, n, o, a, i, l) {
                var e = [],
                    s, u = {
                        postIds: []
                    },
                    c = [];
                if (n) {
                    var d, m, p = r("nullthrows")(n.user),
                        _ = ((p == null || (d = p.edge_owner_to_timeline_media) == null ? void 0 : d.edges) || []).map(function(e) {
                            return e.node
                        });
                    l != null && (_ = _.filter(function(e) {
                        return e.id !== l
                    })), s = p == null || (m = p.edge_owner_to_timeline_media) == null ? void 0 : m.page_info, u = r("PolarisProfilePostsModel").fromGraphResponse(n).toReduxStore(), e = _.map(function(e) {
                        return r("PolarisPostModel").fromGraphResponse(e).toReduxStore()
                    }), c = _.reduce(function(e, t) {
                        return e.concat(r("polarisGetUsersFromGraphMedia")(t))
                    }, [])
                }
                return {
                    data: u,
                    fetch: t,
                    pageInfo: s,
                    posts: e,
                    type: "PROFILE_POSTS_UPDATED",
                    userId: o,
                    users: c
                }
            },
            pageSize: o("PolarisProfilePostsActionConstants").PAGE_SIZE,
            pagesToPreload: e,
            queryId: s,
            queryOptions: {
                timeout: r("justknobx")._("73")
            },
            queryParams: function(t, n, r, o, a) {
                return {
                    id: t,
                    include_clips_attribution_info: a
                }
            }
        });

    function d(e) {
        return babelHelpers.extends({
            chaining: !1,
            fetchHighlightReels: !1,
            fetchLiveStatus: !1,
            fetchUserExtras: !1,
            reel: !1,
            suggestedUsers: !1
        }, e)
    }

    function m(e, t) {
        var a = d(t);
        return function(t, i) {
            var l = i();
            t({
                configuration: a,
                type: "PROFILE_PAGE_EXTRAS_REQUESTED",
                userId: e
            });
            var s = !l.users.viewerId;
            return o("PolarisAPIQuery").query(u, {
                include_chaining: a.chaining,
                include_highlight_reels: a.fetchHighlightReels,
                include_live_status: a.fetchLiveStatus,
                include_logged_out_extras: s,
                include_reel: a.reel,
                include_suggested_users: a.suggestedUsers,
                user_id: e
            }).then((function() {
                var o = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n) {
                    var o = n.data,
                        i = r("nullthrows")(o == null ? void 0 : o.user),
                        l = null;
                    a.chaining && (r("polarisLogAction")("profileChainingQuerySuccess"), r("InstagramODS").incr("web.profile.chaining_query.success"), l = r("nullthrows")(i.edge_chaining).edges.map(function(e) {
                        return r("PolarisUserModel").fromGraphResponse(e.node).toReduxStore()
                    }));
                    var s = null;
                    a.fetchUserExtras && (s = r("nullthrows")(babelHelpers.extends({
                        id: e
                    }, i)));
                    var u = [];
                    a.fetchHighlightReels && (u = r("nullthrows")(i.edge_highlight_reels).edges.map(function(e) {
                        return r("PolarisReelModel").fromGraphResponse(e.node).toReduxStore()
                    }).filter(function(e) {
                        return e.thumbnailUrl != null
                    }), s = babelHelpers.extends({
                        id: e
                    }, s, {
                        highlight_reel_count: u.length
                    }));
                    var c = i.reel ? r("PolarisReelModel").fromGraphResponse(i.reel).toReduxStore() : null;
                    s = s ? r("PolarisUserModel").fromGraphResponse(s).toReduxStore() : null, t({
                        chainingUsers: l,
                        configuration: a,
                        highlightReels: u,
                        isLive: i.is_live === !0,
                        reel: c,
                        type: "PROFILE_PAGE_EXTRAS_LOADED",
                        updatedUser: s,
                        userId: e
                    })
                });
                return function(e) {
                    return o.apply(this, arguments)
                }
            })(), function(n) {
                a.chaining && (r("polarisLogAction")("profileChainingQueryFailure"), o("PolarisProfileLogger").logProfileChainedLoadFailure(n)), t({
                    configuration: a,
                    type: "PROFILE_PAGE_EXTRAS_FAILED",
                    userId: e
                }), r("FBLogger")("ig_web").catching(n).mustfix("unexpected")
            })
        }
    }

    function p(e, t, n, r) {
        return t === void 0 && (t = !1), n === void 0 && (n = null), r === void 0 && (r = !1),
            function(o) {
                var a = function() {
                    return o(p(e, !1, n))
                };
                return o(c.first(e, a, t, n, r))
            }
    }

    function _(e) {
        return function(t) {
            var n = function() {
                return t(_(e))
            };
            return t(c.next(e, n, !1))
        }
    }

    function f(e, t, a) {
        return t === void 0 && (t = null), a === void 0 && (a = o("PolarisProfilePostsActionConstants").USER_HOVER_CARD_PAGE_SIZE), (function() {
            var i = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n, i) {
                n({
                    type: "PROFILE_POSTS_UPDATE_STARTED",
                    userId: e
                });
                try {
                    var l = i(),
                        s = o("PolarisProfilePostsSelectors.react").getPaginationForUserId(l, e),
                        u = s != null ? o("PolarisPaginationUtils").getEndCursor(s) : null,
                        c = yield o("PolarisAPIGetProfilePosts").getProfilePosts(e, a, u);
                    return n(r("handlePolarisProfilePostsAPIResponse")(c, e, t))
                } catch (t) {
                    var d = r("getErrorSafe")(t),
                        m = function() {
                            return n(f(e))
                        };
                    return n({
                        err: d,
                        toast: {
                            actionHandler: m,
                            actionText: o("PolarisGenericStrings").RETRY_TEXT,
                            text: o("PolarisGenericStrings").FAILED_TO_LOAD_TEXT
                        },
                        type: "PROFILE_POSTS_ERRORED",
                        userId: e
                    })
                }
            });
            return function(e, t) {
                return i.apply(this, arguments)
            }
        })()
    }
    l.getProfileExtrasConfiguration = d, l.loadProfilePageExtras = m, l.requestProfilePosts = p, l.requestNextProfilePosts = _, l.requestProfilePostsV2 = f
}), 98)