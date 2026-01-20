__d("polarisDynamicExploreSelectors", ["PolarisDynamicExploreMediaHelpers", "PolarisDynamicExploreTypes", "nullthrows", "reselect"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e) {
        return !o("PolarisDynamicExploreTypes").SUPPORTED_ITEM_TYPES.includes(e.item_type)
    }

    function u(e, t, n) {
        var r, a, i, l, s = e.dynamicExplore.isNonPersonalizedExplore;
        switch (t) {
            case o("PolarisDynamicExploreTypes").DYNAMIC_EXPLORE_GRID_TYPES.keyword_grid:
                return (r = (a = e.dynamicExplore.keywordExploreGrid[n != null ? n : ""]) == null ? void 0 : a.sectionalItems) != null ? r : [];
            case o("PolarisDynamicExploreTypes").DYNAMIC_EXPLORE_GRID_TYPES.serp_top_results_grid:
                return (i = (l = e.dynamicExplore.serp.top[n != null ? n : ""]) == null ? void 0 : l.sectionalItems) != null ? i : [];
            case o("PolarisDynamicExploreTypes").DYNAMIC_EXPLORE_GRID_TYPES.home_explore_grid:
                return s ? e.dynamicExplore.sectionalItems.nonpersonalized : e.dynamicExplore.sectionalItems.personalized;
            default:
                return e.dynamicExplore.sectionalItems.personalized
        }
    }
    var c = (e = o("reselect")).createSelector([u], function(e) {
        return e.filter(function(e) {
            return !(!o("PolarisDynamicExploreTypes").SUPPORTED_FEED_TYPES.includes(e.feed_type) || e.layout_content.fill_items.find(s) || e.layout_content.primary_item && s(e.layout_content.primary_item))
        })
    });

    function d(e, t) {
        var n, r, o = (n = (r = e.dynamicExplore.serp.top[t]) == null ? void 0 : r.entityItems) != null ? n : [];
        return [].concat(o)
    }

    function m(e, t) {
        var n, r;
        return (n = (r = e.dynamicExplore.serp.top[t]) == null ? void 0 : r.pagination) != null ? n : {
            isLoading: !0,
            moreAvailable: !1
        }
    }

    function p(e, t) {
        var n;
        return (n = e.dynamicExplore.serp.top[t]) == null ? void 0 : n.informModule
    }

    function _(e, t, n) {
        var r, o;
        return (r = (o = e.dynamicExplore.serp[n][t]) == null ? void 0 : o.entityItems) != null ? r : []
    }

    function f(e, t, n) {
        var r, o;
        return (r = (o = e.dynamicExplore.serp[n][t]) == null ? void 0 : o.pagination) != null ? r : {
            isLoading: !0,
            moreAvailable: !1
        }
    }

    function g(e, t, n) {
        var r;
        return (r = e.dynamicExplore.serp[n][t]) == null ? void 0 : r.informModule
    }

    function h(e) {
        var t = e.layout_content,
            n = t.fill_items,
            r = t.primary_item;
        return r ? [].concat(n, [r]) : [].concat(n)
    }
    var y = e.createSelector(c, function(e) {
            return e.reduce(function(e, t) {
                return [].concat(e, h(t))
            }, [])
        }),
        C = y,
        b = e.createSelector(C, function(e) {
            return e.map(o("PolarisDynamicExploreMediaHelpers").getPostId)
        }),
        v = e.createSelector([function(e, t, n, r) {
            return y(e, n, r)
        }, function(e, t) {
            return t
        }], function(e, t) {
            return e.find(function(e) {
                return o("PolarisDynamicExploreMediaHelpers").getPostId(e) === t
            })
        }),
        S = e.createSelector(v, function(e) {
            return e == null ? void 0 : e.user
        }),
        R = e.createSelector(v, function(e) {
            return o("PolarisDynamicExploreMediaHelpers").getPostCaption(r("nullthrows")(e))
        });

    function L(e, t) {
        var n, r;
        return (n = (r = e.dynamicExplore.keywordExploreGrid[t]) == null ? void 0 : r.refinements) != null ? n : []
    }

    function E(e, t) {
        var n;
        return (n = e.dynamicExplore.keywordExploreGrid[t]) == null ? void 0 : n.informModule
    }

    function k(e, t) {
        var n;
        return (n = e.dynamicExplore.keywordExploreGrid[t]) == null ? void 0 : n.id
    }

    function I(e, t) {
        var n;
        return (n = e.dynamicExplore.keywordExploreGrid[t]) == null ? void 0 : n.name
    }
    l.getSupportedSectionalItems = c, l.getSERPTopResultsEntityItems = d, l.getSERPTopResultsPagination = m, l.getSERPTopResultsInformModule = p, l.getSERPEntityResultsItems = _, l.getSERPEntityResultsPagination = f, l.getSERPEntityResultsInformModule = g, l.getGridItemsFromSectionalItem = h, l.getGridItems = y, l.getPostModalCompatibleGridItemIds = b, l.getGridItemFromPostId = v, l.getGridItemUserFromPostId = S, l.getPostCaptionFromPostId = R, l.getKeywordRefinementItems = L, l.getKeywordInformModule = E, l.getKeywordIdFromKeyword = k, l.getKeywordNameFromKeywordId = I
}), 98)