__d("PolarisSearchLogger", ["$InternalEnum", "InstagramSearchResultsFalcoEvent", "InstagramSearchSessionInitiatedFalcoEvent", "PolarisIsLoggedIn", "PolarisSearchConstants", "SearchResultsPageFalcoEvent", "SearchViewportViewFalcoEvent", "polarisGetSearchResultsFromSearchResultsData"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            HASHTAG_RESULT: "HASHTAG",
            INFORM_MODULE_RESULT: "INFORM_MODULE",
            KEYWORD_RESULT: "KEYWORD",
            LOCATION_RESULT: "PLACE",
            PLACE_RESULT: "PLACE",
            USER_RESULT: "USER"
        },
        s = n("$InternalEnum")({
            BLENDED_SEARCH: "blended_search",
            SERP_NON_PROFILED: "serp_non_profiled"
        });

    function u(e) {
        switch (e) {
            case o("PolarisSearchConstants").SearchTabConstants.default:
                return s.BLENDED_SEARCH;
            case o("PolarisSearchConstants").SearchTabConstants.notPersonalized:
                return s.SERP_NON_PROFILED
        }
        return s.BLENDED_SEARCH
    }

    function c(t, n, r) {
        var a = [],
            i = [],
            l = [].concat(n || [], t || [], r || []);
        return l.forEach(function(t) {
            var n = o("polarisGetSearchResultsFromSearchResultsData").getKeyFromSearchResult(t),
                r = t.type;
            n && r != null && (a.push(String(n)), i.push(e[r]))
        }), [a, i]
    }

    function d(e) {
        o("PolarisIsLoggedIn").isLoggedIn() && r("InstagramSearchSessionInitiatedFalcoEvent").log(function() {
            return {
                pigeon_reserved_keyword_module: u(e.tab),
                search_session_id: e.searchSessionID
            }
        })
    }

    function m(t) {
        o("PolarisIsLoggedIn").isLoggedIn() && r("SearchResultsPageFalcoEvent").log(function() {
            var n, r = t.result,
                a = r.position,
                i = r.type;
            return {
                click_type: t.clickType,
                pigeon_reserved_keyword_module: u(t.tab),
                query_text: (n = t.queryText) != null ? n : "",
                rank_token: t.rankToken,
                search_session_id: t.searchSessionID,
                search_type: "BLENDED",
                selected_id: o("polarisGetSearchResultsFromSearchResultsData").getKeyFromSearchResult(t.result),
                selected_position: a.toString(),
                selected_type: e[i]
            }
        })
    }

    function p(e) {
        o("PolarisIsLoggedIn").isLoggedIn() && r("InstagramSearchResultsFalcoEvent").log(function() {
            var t;
            return {
                pigeon_reserved_keyword_module: u(e.tab),
                query_text: (t = e.queryText) != null ? t : "",
                rank_token: e.rankToken,
                search_session_id: e.searchSessionID
            }
        })
    }

    function _(e) {
        o("PolarisIsLoggedIn").isLoggedIn() && r("SearchViewportViewFalcoEvent").log(function() {
            var t, n, r = c(e.results, [], (t = e.recentResults) != null ? t : []),
                o = r[0],
                a = r[1];
            return {
                pigeon_reserved_keyword_module: u(e.tab),
                query_text: (n = e.queryText) != null ? n : "",
                results_list: o,
                results_position_list: [],
                results_source_list: [],
                results_type_list: a,
                search_session_id: e.searchSessionID
            }
        })
    }

    function f(e) {
        o("PolarisIsLoggedIn").isLoggedIn() && r("InstagramSearchResultsFalcoEvent").log(function() {
            var t, n = c(e.results),
                r = n[0],
                o = n[1];
            return {
                pigeon_reserved_keyword_module: u(e.tab),
                query_text: (t = e.queryText) != null ? t : "",
                results_list: r,
                results_type_list: o,
                search_session_id: e.searchSessionID
            }
        })
    }

    function g(e) {
        o("PolarisIsLoggedIn").isLoggedIn() && r("InstagramSearchResultsFalcoEvent").log(function() {
            var t;
            return {
                pigeon_reserved_keyword_module: u(e.tab),
                query_text: (t = e.queryText) != null ? t : "",
                results_list: e.resultsList,
                results_type_list: e.resultsTypeList,
                search_session_id: e.searchSessionID
            }
        })
    }
    l.TYPE_MAP = e, l.getContainerModule = u, l.logSearchSessionInitiated = d, l.logSearchResultsPage = m, l.logSearchResultsPageById = p, l.logSearchViewportViewed = _, l.logSearchResults = f, l.logSearchResultsByList = g
}), 98)