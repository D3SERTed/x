__d("PolarisSearchResultsListContainer.react", ["PolarisReactRedux.react", "PolarisSearchActions", "PolarisSearchResultsList.react", "polarisSearchSelectors", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("polarisSearchSelectors").getCurrentSearchContent(e),
            n = t.loading,
            r = t.rankToken,
            a = t.searchedForQuery,
            i = t.selectedIndex,
            l = t.selectedMethod,
            s = e.search.recentSearchesLoading;
        return {
            discoverToken: e.discoverChaining.token,
            loading: n,
            rankToken: r,
            recentResults: o("polarisSearchSelectors").getRecentSearchResults(e),
            recentSearchesLoading: s,
            results: o("polarisSearchSelectors").getSearchResults(e),
            searchedForQuery: a,
            selectedIndex: i,
            selectedMethod: l,
            tab: e.search.currentSearchTab
        }
    }

    function c(e) {
        return {
            onRegisterSearchInRecentSearches: function(n) {
                e(o("PolarisSearchActions").registerSearchInRecentSearches(n))
            },
            onSelectResult: function(n, r) {
                e(o("PolarisSearchActions").selectResult(n, r))
            }
        }
    }
    var d = o("PolarisReactRedux.react").connect(u, c)(r("PolarisSearchResultsList.react"));
    l.default = d
}), 98)