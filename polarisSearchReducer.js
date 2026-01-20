__d("polarisSearchReducer", ["FBLogger", "PolarisSearchConstants", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return Math.random().toString()
    }
    var s = {
            keywordPreviewNumber: null,
            loading: !1,
            rankToken: "",
            results: [],
            search_session_id: "",
            searchedForQuery: "",
            selectedIndex: null,
            selectedMethod: ""
        },
        u = {
            content: {
                default: babelHelpers.extends({}, s, {
                    rankToken: e()
                }),
                notPersonalized: babelHelpers.extends({}, s, {
                    rankToken: e()
                })
            },
            currentSearchTab: o("PolarisSearchConstants").SearchTabConstants.default,
            nullStateSections: [],
            pendingQuery: "",
            recent: [],
            recentSearchesLoading: !1,
            suggested: []
        };

    function c(e) {
        switch (e.type) {
            case o("PolarisSearchConstants").HASHTAG_RESULT:
                return e.fbid;
            case o("PolarisSearchConstants").PLACE_RESULT:
                return e.locationId;
            case o("PolarisSearchConstants").USER_RESULT:
                return e.pk;
            case o("PolarisSearchConstants").KEYWORD_RESULT:
                return e.id;
            case o("PolarisSearchConstants").INFORM_MODULE_RESULT:
                return e.category_id;
            default:
                return r("FBLogger")("ig_web").mustfix("Unhandled search result type: " + e.type), null
        }
    }

    function d(e, t) {
        var n = t.entities,
            a = t.section,
            i = n.map(c);
        switch (a) {
            case o("PolarisSearchConstants").SEARCH_NULLSTATE_SECTION_TYPE.recent:
                return babelHelpers.extends({}, e, {
                    recent: e.recent.filter(function(e) {
                        return !i.includes(c(e))
                    })
                });
            default:
                return r("FBLogger")("ig_web").mustfix("Unhandled search section type: %s", a), e
        }
    }

    function m(e, t) {
        var n = e.map(c),
            r = c(t);
        return n.includes(r) ? [t].concat(e.filter(function(e) {
            return c(e) !== r
        })) : [t].concat(e)
    }

    function p(e, t, n) {
        var r, o = n != null ? n : e.currentSearchTab;
        return babelHelpers.extends({}, e.content, (r = {}, r[o] = babelHelpers.extends({}, e.content[o], t), r))
    }

    function _(t, n) {
        var r;
        switch (t === void 0 && (t = u), n.type) {
            case "CLEAR_SEARCH_HISTORY_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    recent: []
                });
            case "HIDE_SEARCH_ENTITIES":
                return d(t, n);
            case "RECENT_SEARCH_RESULTS_REQUESTED":
                return babelHelpers.extends({}, t, {
                    recentSearchesLoading: !0
                });
            case "RECENT_SEARCH_RESULTS_LOADED":
                return babelHelpers.extends({}, t, {
                    recent: n.recent,
                    recentSearchesLoading: !1
                });
            case "RECENT_SEARCH_RESULTS_FAILED_TO_LOAD":
                return babelHelpers.extends({}, t, {
                    recentSearchesLoading: !1
                });
            case "REGISTER_SEARCH_CLICK_IN_RECENT_SEARCHES_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    recent: m(t.recent, n.searchClick)
                });
            case "RESET_SELECTED_SEARCH_RESULT":
                return babelHelpers.extends({}, t, {
                    content: p(t, {
                        selectedIndex: null
                    })
                });
            case "SEARCH_RESULT_NAVIGATED_TO":
                return babelHelpers.extends({}, t, {
                    content: p(t, {
                        loading: !1,
                        searchedForQuery: o("PolarisUA").isMobile() ? t.content[t.currentSearchTab].searchedForQuery : ""
                    })
                });
            case "SEARCH_KEYWORD_NAVIGATED_TO":
                return babelHelpers.extends({}, t, {
                    content: p(t, {
                        loading: !1,
                        searchedForQuery: o("PolarisUA").isMobile() ? n.keyword : ""
                    })
                });
            case "SEARCH_QUERY_CLEARED":
                return babelHelpers.extends({}, t, {
                    content: (r = {}, r[o("PolarisSearchConstants").SearchTabConstants.default] = babelHelpers.extends({}, s, {
                        rankToken: e()
                    }), r[o("PolarisSearchConstants").SearchTabConstants.notPersonalized] = babelHelpers.extends({}, s, {
                        rankToken: e()
                    }), r),
                    currentSearchTab: o("PolarisSearchConstants").SearchTabConstants.default,
                    pendingQuery: ""
                });
            case "SEARCH_RESULTS_REQUESTED":
                return babelHelpers.extends({}, t, {
                    content: p(t, {
                        loading: !0,
                        searchedForQuery: n.query,
                        selectedIndex: null
                    })
                });
            case "SEARCH_RESULTS_LOADED":
                return t.content[t.currentSearchTab].searchedForQuery === n.query ? babelHelpers.extends({}, t, {
                    content: p(t, {
                        keywordPreviewNumber: n.keywordPreviewNumber,
                        loading: !1,
                        results: n.results,
                        selectedIndex: null
                    })
                }) : t;
            case "SEARCH_RESULTS_FAILED_TO_LOAD":
                return babelHelpers.extends({}, t, {
                    content: p(t, {
                        loading: !1
                    })
                });
            case "SEARCH_RESULT_SELECTED":
                return babelHelpers.extends({}, t, {
                    content: p(t, {
                        selectedIndex: n.index,
                        selectedMethod: n.method
                    })
                });
            case "SUGGESTED_SEARCHES_LOADED":
            case "SUGGESTED_SEARCHES_FAILED_TO_LOAD":
                return babelHelpers.extends({}, t, {
                    suggested: n.suggested
                });
            case "SEARCH_NULL_STATE_SECTIONS_FAILED_TO_LOAD":
                return babelHelpers.extends({}, t, {
                    nullStateSections: n.nullStateSections
                });
            case "SEARCH_TAB_SWITCHED":
                return n.pendingQuery !== t.content[n.selectedTab].searchedForQuery ? babelHelpers.extends({}, t, {
                    content: p(t, {
                        loading: !0,
                        results: []
                    }, n.selectedTab),
                    currentSearchTab: n.selectedTab
                }) : babelHelpers.extends({}, t, {
                    currentSearchTab: n.selectedTab
                });
            case "UPDATE_PENDING_QUERY":
                return babelHelpers.extends({}, t, {
                    pendingQuery: n.pendingQuery
                });
            default:
                return t
        }
    }
    l.INITIAL_SEARCH_TAB_CONTENT = s, l.INITIAL_STATE = u, l.searchReducer = _
}), 98)