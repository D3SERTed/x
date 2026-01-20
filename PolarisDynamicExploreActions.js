__d("PolarisDynamicExploreActions", ["FBLogger", "InstagramODS", "PolarisAPIGetDynamicExploreGrid", "PolarisDiscoverLogger", "PolarisGenericStrings", "PolarisSearchAPI", "Promise", "polarisDynamicExploreSelectors", "polarisLogAction", "polarisNormalizeSectionalItems"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e) {
        return {
            actionHandler: e,
            actionText: o("PolarisGenericStrings").RETRY_TEXT,
            text: o("PolarisGenericStrings").FAILED_TO_LOAD_TEXT
        }
    }

    function u(e) {
        var t = e.reduce(function(e, t) {
            return [].concat(e, o("polarisDynamicExploreSelectors").getGridItemsFromSectionalItem(t))
        }, []);
        return t.map(function(e) {
            return e && e.media ? e.media : e
        })
    }

    function c(e) {
        var t = e.cursor,
            n = e.keyword,
            a = e.rankToken,
            i = e.retryHandler,
            l = e.search_session_id;
        return function(e) {
            return e({
                keywordQuery: n,
                type: "KEYWORD_EXPLORE_GRID_LOADING"
            }), o("PolarisSearchAPI").getKeywordExploreGridWithHashtagSerp(t, n, a, l).then(function(t) {
                var o = t.inform_module,
                    a = t.media_grid,
                    i = a || {},
                    l = i.has_more,
                    s = i.next_max_id,
                    c = i.rank_token,
                    d = i.refinements,
                    p = i.sections,
                    _ = (d == null ? void 0 : d.items) != null ? m(d.items) : [],
                    f = (p == null ? void 0 : p.length) > 0 ? r("polarisNormalizeSectionalItems")(p) : [],
                    g = u(f);
                e({
                    informModule: o,
                    keywordQuery: n,
                    keywordRefinements: _,
                    keywordSectionalItems: f,
                    media: g,
                    pagination: {
                        cursor: s,
                        isLoading: !1,
                        moreAvailable: l,
                        rankToken: c
                    },
                    type: "KEYWORD_EXPLORE_GRID_LOADED"
                })
            }).catch(function() {
                e({
                    keywordQuery: n,
                    toast: s(i),
                    type: "KEYWORD_EXPLORE_GRID_LOAD_FAILED"
                })
            })
        }
    }

    function d(e) {
        var t = e.cursor,
            n = e.keyword,
            a = e.rankToken,
            i = e.retryHandler,
            l = e.search_session_id;
        return function(e) {
            return e({
                keywordQuery: n,
                type: "KEYWORD_EXPLORE_GRID_LOADING"
            }), o("PolarisSearchAPI").getKeywordExploreGrid(t, n, a, l).then(function(t) {
                var o = t.has_more,
                    a = t.inform_module,
                    i = t.next_max_id,
                    l = t.rank_token,
                    s = t.refinements,
                    c = t.sections,
                    d = (s == null ? void 0 : s.items) != null ? m(s.items) : [],
                    p = (c == null ? void 0 : c.length) > 0 ? r("polarisNormalizeSectionalItems")(c) : [],
                    _ = u(p);
                e({
                    informModule: a,
                    keywordQuery: n,
                    keywordRefinements: d,
                    keywordSectionalItems: p,
                    media: _,
                    pagination: {
                        cursor: i,
                        isLoading: !1,
                        moreAvailable: o,
                        rankToken: l
                    },
                    type: "KEYWORD_EXPLORE_GRID_LOADED"
                })
            }).catch(function() {
                e({
                    keywordQuery: n,
                    toast: s(i),
                    type: "KEYWORD_EXPLORE_GRID_LOAD_FAILED"
                })
            })
        }
    }

    function m(e) {
        return e.map(function(e, t) {
            var n = e.attributes,
                r = n.keyword;
            return {
                displayText: e.display_text,
                keywordId: r.id,
                keywordName: r.name,
                position: t
            }
        })
    }

    function p(e, t) {
        return function(n) {
            n({
                keywordId: e,
                keywordQuery: t,
                type: "KEYWORD_ID_UPDATED"
            })
        }
    }
    var _ = new Set;

    function f() {
        _.clear()
    }

    function g(e) {
        e.forEach(function(e) {
            var t;
            e.layout_content.fill_items.forEach(function(e) {
                r("InstagramODS").incr("web.explore.post_fetched"), _.has(e.code) ? r("InstagramODS").incr("web.explore.duplicate_post_fetched") : _.add(e.code)
            });
            var n = (t = e.layout_content.primary_item) == null ? void 0 : t.code;
            n != null && (r("InstagramODS").incr("web.explore.post_fetched"), _.has(n) ? r("InstagramODS").incr("web.explore.duplicate_post_fetched") : _.add(n))
        })
    }

    function h(e, t) {
        return function(n) {
            r("polarisLogAction")("discoverPostsLoadFailed"), o("PolarisDiscoverLogger").logDiscoverPostLoadFailure(e), n({
                toast: s(t),
                type: "DYNAMIC_EXPLORE_GRID_LOAD_FAILED"
            })
        }
    }

    function y(e) {
        var t = e.fetch,
            n = e.initialRequest,
            o = n === void 0 ? !1 : n,
            a = e.isNonPersonalizedExplore,
            i = a === void 0 ? !1 : a,
            l = e.retryHandler;
        return o && f(),
            function(e) {
                return e({
                    isNonPersonalizedExplore: i,
                    type: "DYNAMIC_EXPLORE_GRID_LOADING"
                }), t().then(function(t) {
                    r("polarisLogAction")("discoverPostsLoaded");
                    var n = t.clusters,
                        o = t.max_id,
                        a = t.more_available,
                        l = t.overlay_info,
                        s = t.sectional_items,
                        c = r("polarisNormalizeSectionalItems")(s);
                    c.length === 0 && r("FBLogger")("ig_web").warn("Normalization failed for redux explore grid posts.");
                    var d = u(c);
                    g(c);
                    var m = n != null ? n : [];
                    e({
                        clusters: m,
                        isNonPersonalizedExplore: i,
                        media: d,
                        overlayInfo: l,
                        pagination: {
                            cursor: o,
                            isLoading: !1,
                            moreAvailable: a
                        },
                        sectionalItems: c,
                        type: "DYNAMIC_EXPLORE_GRID_LOADED"
                    })
                }).catch(function(t) {
                    l != null && e(h(t, l))
                })
            }
    }

    function C(e) {
        var t = e.cursor,
            n = e.initialRequest,
            r = n === void 0 ? !1 : n,
            a = e.isNonPersonalizedExplore,
            i = a === void 0 ? !1 : a,
            l = e.retryHandler,
            s = function() {
                return o("PolarisAPIGetDynamicExploreGrid").getDynamicExploreGrid(t, i)
            };
        return y({
            fetch: s,
            initialRequest: r,
            isNonPersonalizedExplore: i,
            retryHandler: l
        })
    }

    function b(t) {
        var r = t.isNonPersonalizedExplore,
            o = r === void 0 ? !1 : r;
        return function(t) {
            var r = function() {
                return (e || (e = n("Promise"))).resolve(t)
            };
            return y({
                fetch: r,
                initialRequest: !0,
                isNonPersonalizedExplore: o
            })
        }
    }
    l.getMediaFromSectionalItems = u, l.requestKeywordExploreGridWithHashtagSerp = c, l.requestKeywordExploreGrid = d, l.trackKeywordId = p, l.logErrorAndShowRetryToast = h, l.requestDynamicExploreGrid = C, l.setupDynamicExploreGrid = b
}), 98)