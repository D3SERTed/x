__d("polarisFeedReducer", ["PolarisFeedState", "PolarisFeedTypes", "PolarisFeedVariants", "immutable-4.0.0-rc.9", "polarisAdsReducer"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            failed: "FAILED",
            initial: "INITIAL",
            loaded: "LOADED",
            loading: "LOADING"
        },
        s = {
            currentState: o("PolarisFeedState").FEED_STATE_INIT,
            isLoadingNextPage: !1,
            isLoadingPosts: !1,
            items: null,
            paginationInfo: null,
            visibleCount: null
        };

    function u(e) {
        switch (e) {
            case "favorites":
                return o("PolarisFeedTypes").PaginationSource.FAVORITES;
            case "following":
                return o("PolarisFeedTypes").PaginationSource.FOLLOWING;
            case "past_posts":
                return o("PolarisFeedTypes").PaginationSource.PAST_POSTS;
            case "home":
                return
        }
    }
    var c = Array.from(r("PolarisFeedVariants").members()).reduce(function(e, t) {
            return e[t] = babelHelpers.extends({}, s, {
                paginationInfo: {
                    cursor: void 0,
                    moreAvailable: void 0,
                    paginationSource: u(t)
                }
            }), e
        }, {}),
        d = {
            badgeCount: null,
            content: c,
            currentFeed: "home",
            extrasDataFetchStatus: e.initial,
            postModalId: null,
            postModalIndex: void 0,
            postModalMediaUFI: null,
            showSurvey: !1,
            storyPrefetchComplete: !1
        };

    function m(e, t) {
        var n = o("PolarisFeedTypes").PaginationSource.FEED_RECS,
            r = t == null ? void 0 : t[n];
        return r != null ? {
            cursor: r.nextMaxID,
            moreAvailable: !0,
            paginationSource: o("PolarisFeedTypes").PaginationSource.FEED_RECS
        } : babelHelpers.extends({}, e)
    }

    function p(e, t, n) {
        var r = n != null ? n : e.currentFeed,
            o = babelHelpers.extends({}, e.content);
        return o[r] = babelHelpers.extends({}, o[r], t), o
    }

    function _(e, t) {
        return t ? e.content[t] : e.content[e.currentFeed]
    }

    function f(e, t) {
        var n = (e.items || o("immutable-4.0.0-rc.9").List()).filter(function(e) {
            return e.type === "GraphSuggestedUserFeedUnit" || e.type === "GraphStoriesInFeedItem" || e.postId !== t
        });
        return babelHelpers.extends({}, e, {
            items: n
        })
    }

    function g(t, n) {
        t === void 0 && (t = d);
        var a;
        if (n.feedToUpdate != null) {
            var i = _(t, r("PolarisFeedVariants").cast(String(n.feedToUpdate)));
            a = i.items
        } else {
            var l = _(t);
            a = l.items
        }
        switch (n.type) {
            case "FEED_PAGE_LOADED_V2": {
                var s, u = (s = n.feedItems) != null ? s : [];
                return babelHelpers.extends({}, t, {
                    content: p(t, {
                        currentState: o("PolarisFeedState").FEED_STATE_NETWORK,
                        isLoadingPosts: !1,
                        items: o("immutable-4.0.0-rc.9").List(u),
                        paginationInfo: m(n.paginationInfo, n.groups),
                        visibleCount: u.length
                    }, n.feedToUpdate)
                })
            }
            case "FEED_PAGE_EXTRAS_LOADING":
                return babelHelpers.extends({}, t, {
                    extrasDataFetchStatus: e.loading
                });
            case "FEED_PAGE_EXTRAS_FAILED":
                return babelHelpers.extends({}, t, {
                    extrasDataFetchStatus: e.failed
                });
            case "STORY_TRAY_LOADED":
            case "STORY_TRAY_RELAY_SYNC":
                return babelHelpers.extends({}, t, {
                    extrasDataFetchStatus: e.loaded
                });
            case "DELETE_POST_SUCCEEDED":
            case "FEED_REMOVE_POST": {
                var c = babelHelpers.extends({}, t.content),
                    g = Object.keys(c);
                return g.forEach(function(e) {
                    var t, o = (t = r("PolarisFeedVariants").cast(e)) != null ? t : "home";
                    c[o] = f(c[o], n.postId)
                }), babelHelpers.extends({}, t, {
                    content: c
                })
            }
            case "FEED_NEXT_PAGE_LOADED_V2": {
                var h;
                if (n.feedItems == null || n.paginationInfo == null) return t;
                var y = a != null ? a : o("immutable-4.0.0-rc.9").List(),
                    C = y.concat(o("immutable-4.0.0-rc.9").List((h = n.feedItems) != null ? h : []));
                return babelHelpers.extends({}, t, {
                    content: p(t, {
                        isLoadingNextPage: !1,
                        items: C,
                        paginationInfo: m(n.paginationInfo, n.groups),
                        visibleCount: C.count()
                    }, n.feedToUpdate)
                })
            }
            case "FEED_SET_POST_MODAL_ID":
                return babelHelpers.extends({}, t, {
                    postModalId: n.postId,
                    postModalIndex: n.sidecarIndex,
                    postModalMediaUFI: n.mediaIdUFI
                });
            case "SHOW_NEW_UPLOADED_POST": {
                var b = (t.content.home.items || o("immutable-4.0.0-rc.9").List()).unshift(n.feedItem);
                return babelHelpers.extends({}, t, {
                    content: p(t, {
                        items: b,
                        visibleCount: b.count()
                    })
                })
            }
            case "FRX_WEB_REPORT_REPORTING_MODAL_CLOSED": {
                if (o("polarisAdsReducer").shouldHideAd(n)) {
                    var v = (t.content.home.items || o("immutable-4.0.0-rc.9").List()).count();
                    return babelHelpers.extends({}, t, {
                        content: p(t, {
                            visibleCount: v - 1
                        })
                    })
                }
                return t
            }
            case "SELECT_FEED_VARIANT":
                return babelHelpers.extends({}, t, {
                    currentFeed: n.variant
                });
            default:
                return t
        }
    }
    l.EXTRAS_DATA_FETCH_STATUS = e, l.INITIAL_FEED_VARIANT_CONTENT = s, l.INITIAL_STATE = d, l.getFeedContent = _, l.feedReducer = g
}), 98)