__d("PolarisSearchActions", ["FBLogger", "PolarisAPIClearUserSearchHistory", "PolarisCreationAPI", "PolarisLinkBuilder", "PolarisSearchAPI", "PolarisSearchConstants", "PolarisSharedAPI", "Promise", "browserHistory_DO_NOT_USE", "polarisGetSearchResultsFromSearchResultsData", "polarisLogAction"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = "6715634568543635",
        u = null;

    function c(e, t, n) {
        switch (e.type) {
            case o("PolarisSearchConstants").USER_RESULT:
                o("browserHistory_DO_NOT_USE").browserHistory.push(o("PolarisLinkBuilder").buildUserLink(e.username));
                break;
            case o("PolarisSearchConstants").HASHTAG_RESULT:
                o("browserHistory_DO_NOT_USE").browserHistory.push(o("PolarisLinkBuilder").buildTagLink(e.name));
                break;
            case o("PolarisSearchConstants").PLACE_RESULT:
                o("browserHistory_DO_NOT_USE").browserHistory.push(o("PolarisLinkBuilder").buildLocationLink({
                    id: e.locationId,
                    slug: e.slug
                }));
                break;
            case o("PolarisSearchConstants").KEYWORD_RESULT:
                o("browserHistory_DO_NOT_USE").browserHistory.push(o("PolarisLinkBuilder").getKeywordSearchResultLink(e.name))
        }
        return r("polarisLogAction")("viewSearchResult", {
            entryPoint: "enter",
            rankToken: t,
            selectedPosition: e.position,
            source: n
        }), {
            result: e,
            type: "SEARCH_RESULT_NAVIGATED_TO"
        }
    }

    function d() {
        return {
            type: "SEARCH_QUERY_CLEARED"
        }
    }

    function m(e) {
        return {
            keyword: e,
            type: "SEARCH_KEYWORD_NAVIGATED_TO"
        }
    }

    function p(e, t, n, a, i) {
        return t === "" ? d() : function(l) {
            l({
                query: t,
                type: "SEARCH_RESULTS_REQUESTED"
            }), u && (u.abort(), u = null);
            var s = null,
                c = function(t) {
                    return u = s = t
                };
            return r("polarisLogAction")("searchAttempt"), o("PolarisSharedAPI").search(e, t, n, a, c).then(function(n) {
                var a = o("polarisGetSearchResultsFromSearchResultsData").getSearchResultsFromSearchResultsData(n, e),
                    s = o("polarisGetSearchResultsFromSearchResultsData").getKeywordPreviewNumberFromSearchResultsData(n);
                l({
                    context: e,
                    keywordPreviewNumber: s,
                    query: t,
                    results: a,
                    type: "SEARCH_RESULTS_LOADED"
                }), i != null && i(a), r("polarisLogAction")("searchSuccess")
            }).catch(function(e) {
                u && u !== s || (r("polarisLogAction")("searchFailure"), l({
                    query: t,
                    type: "SEARCH_RESULTS_FAILED_TO_LOAD"
                }), r("FBLogger")("ig_web").catching(e))
            })
        }
    }

    function _(e, t, n) {
        return t === void 0 && (t = 0), n === void 0 && (n = 0), e === "" ? d() : function(r) {
            r({
                query: e,
                type: "SEARCH_RESULTS_REQUESTED"
            }), u && (u.abort(), u = null);
            var a = null,
                i = o("PolarisCreationAPI").locationSearch({
                    before: function(t) {
                        u = a = t
                    },
                    lat: t,
                    lng: n,
                    searchQuery: e
                });
            return i.then(function(t) {
                var n = o("polarisGetSearchResultsFromSearchResultsData").getSearchResultsFromSearchResultsData(t, o("PolarisSearchConstants").SEARCH_CONTEXT.LOCATION);
                r({
                    context: o("PolarisSearchConstants").SEARCH_CONTEXT.LOCATION,
                    query: e,
                    results: n,
                    type: "SEARCH_RESULTS_LOADED"
                })
            }).catch(function() {
                u && u !== a || r({
                    query: e,
                    type: "SEARCH_RESULTS_FAILED_TO_LOAD"
                })
            })
        }
    }

    function f(e, t) {
        return e === "" ? d() : function(n) {
            n({
                query: e,
                type: "SEARCH_RESULTS_REQUESTED"
            }), u && (u.abort(), u = null);
            var a = null,
                i = function(t) {
                    return u = a = t
                };
            return r("polarisLogAction")("searchAttempt"), o("PolarisSharedAPI").nonProfiledSearch(e, i).then(function(a) {
                var i = o("polarisGetSearchResultsFromSearchResultsData").getNonProfiledSearchResultsFromSearchResultsData(a);
                n({
                    context: o("PolarisSearchConstants").SEARCH_CONTEXT.USER,
                    keywordPreviewNumber: null,
                    query: e,
                    results: i,
                    type: "SEARCH_RESULTS_LOADED"
                }), t != null && t(i), r("polarisLogAction")("searchSuccess")
            }).catch(function(t) {
                u && u !== a || (r("polarisLogAction")("searchFailure"), n({
                    query: e,
                    type: "SEARCH_RESULTS_FAILED_TO_LOAD"
                }), r("FBLogger")("ig_web").catching(t))
            })
        }
    }

    function g() {
        return function(t, a) {
            var i = a().search.suggested;
            return i.length > 0 ? (e || (e = n("Promise"))).resolve() : o("PolarisSharedAPI").query(s, {}).then(function(e) {
                var n, r = e.data;
                t({
                    suggested: o("polarisGetSearchResultsFromSearchResultsData").getSuggestedSearchesFromNullStateData(((n = r.user) == null || (n = n.null_state) == null || (n = n.edge_suggested) == null ? void 0 : n.edges) || []),
                    type: "SUGGESTED_SEARCHES_LOADED"
                })
            }, function(e) {
                t({
                    suggested: [],
                    type: "SUGGESTED_SEARCHES_FAILED_TO_LOAD"
                }), r("FBLogger")("ig_web").catching(e)
            })
        }
    }

    function h() {
        return function(e) {
            return function(t) {
                if (t({
                        type: "RECENT_SEARCH_RESULTS_REQUESTED"
                    }), e.recent != null) return t({
                    recent: o("polarisGetSearchResultsFromSearchResultsData").getRecentSearchesFromRecentSearchesData(e.recent),
                    type: "RECENT_SEARCH_RESULTS_LOADED"
                });
                t({
                    type: "RECENT_SEARCH_RESULTS_FAILED_TO_LOAD"
                })
            }
        }
    }

    function y(e, t) {
        return {
            index: e,
            method: t,
            type: "SEARCH_RESULT_SELECTED"
        }
    }

    function C(e, t) {
        return function(n, a) {
            n({
                entities: t,
                section: e,
                type: "HIDE_SEARCH_ENTITIES"
            });
            var i = [],
                l = [],
                s = [],
                u = [];
            return t.forEach(function(e) {
                switch (e.type) {
                    case o("PolarisSearchConstants").HASHTAG_RESULT:
                        i.push(e);
                        break;
                    case o("PolarisSearchConstants").PLACE_RESULT:
                        l.push(e);
                        break;
                    case o("PolarisSearchConstants").USER_RESULT:
                        s.push(e);
                        break;
                    case o("PolarisSearchConstants").KEYWORD_RESULT:
                        u.push(e);
                        break;
                    default:
                        r("FBLogger")("ig_web").mustfix("Unhandled SearchResult type %s", e.type)
                }
            }), o("PolarisSharedAPI").hideSearchEntities({
                hashtags: i,
                keywords: u,
                places: l,
                section: e,
                users: s
            }).then(null, function(e) {
                return r("FBLogger")("ig_web").catching(e)
            })
        }
    }

    function b() {
        return function(e, t) {
            return o("PolarisAPIClearUserSearchHistory").clearUserSearchHistory().then(function(t) {
                t.status === "ok" && e({
                    type: "CLEAR_SEARCH_HISTORY_SUCCEEDED"
                })
            }, function(e) {
                r("FBLogger")("ig_web").catching(e)
            })
        }
    }

    function v(e) {
        return function(t, n) {
            var a = o("polarisGetSearchResultsFromSearchResultsData").getIdAndTypeFromRecentResult(e);
            return o("PolarisSearchAPI").registerSearchClickInRecentSearches(a.entityId, a.entityType).then(function() {
                t({
                    searchClick: e,
                    type: "REGISTER_SEARCH_CLICK_IN_RECENT_SEARCHES_SUCCEEDED"
                })
            }, function(e) {
                r("FBLogger")("ig_web").catching(e)
            })
        }
    }

    function S() {
        return {
            type: "RESET_SELECTED_SEARCH_RESULT"
        }
    }

    function R(e, t) {
        return {
            pendingQuery: t,
            selectedTab: e,
            type: "SEARCH_TAB_SWITCHED"
        }
    }

    function L(e) {
        return {
            pendingQuery: e,
            type: "UPDATE_PENDING_QUERY"
        }
    }
    l.navigateToResult = c, l.clearSearch = d, l.navigateToSuggestedOrRecentSearch = m, l.search = p, l.searchLocations = _, l.searchNonProfiled = f, l.requestSuggestedSearches = g, l.setupRecentSearches = h, l.selectResult = y, l.hideSearchEntities = C, l.clearSearchHistory = b, l.registerSearchInRecentSearches = v, l.resetSelectedSearchResult = S, l.switchSearchTab = R, l.updatePendingQuery = L
}), 98)