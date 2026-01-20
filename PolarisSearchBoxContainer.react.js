__d("PolarisSearchBoxContainer.react", ["PolarisMobileSearchBox.react", "PolarisReactRedux.react", "PolarisSearchActions", "PolarisSearchBox.react", "PolarisSearchConstants", "PolarisSearchLogger", "PolarisUA", "polarisGetSearchResultsFromSearchResultsData", "polarisMemoizeLast", "polarisSearchSelectors", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["isAutoFocused", "onResetSelectedSearchResult", "recentResults", "results", "searchBoxOnExplore", "suggested"],
        s = ["onFocus"],
        u, c = u || (u = o("react")),
        d = r("polarisMemoizeLast")(o("polarisGetSearchResultsFromSearchResultsData").warnOnLocationResults),
        m = (function(t) {
            function n() {
                for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++) r[a] = arguments[a];
                return e = t.call.apply(t, [this].concat(r)) || this, e.$1 = c.createRef(), e.$2 = function() {
                    o("PolarisSearchLogger").logSearchSessionInitiated({
                        searchSessionID: e.props.discoverToken,
                        tab: e.props.currentTab
                    })
                }, babelHelpers.assertThisInitialized(e) || babelHelpers.assertThisInitialized(e)
            }
            babelHelpers.inheritsLoose(n, t);
            var a = n.prototype;
            return a.componentWillUnmount = function() {
                d([])
            }, a.render = function() {
                if (o("PolarisUA").isMobile()) {
                    var t = this.props,
                        n = t.isAutoFocused,
                        a = t.onResetSelectedSearchResult,
                        i = t.recentResults,
                        l = t.results,
                        u = t.searchBoxOnExplore,
                        m = t.suggested,
                        p = babelHelpers.objectWithoutPropertiesLoose(t, e);
                    return c.jsx(r("PolarisMobileSearchBox.react"), babelHelpers.extends({
                        onInitiateSearchSession: this.$2,
                        ref: this.$1,
                        results: d(l)
                    }, p))
                }
                var _ = this.props,
                    f = _.onFocus,
                    g = babelHelpers.objectWithoutPropertiesLoose(_, s);
                return c.jsx(r("PolarisSearchBox.react"), babelHelpers.extends({
                    onInitiateSearchSession: this.$2
                }, g))
            }, n
        })(c.Component);

    function p(e) {
        var t = e.discoverChaining,
            n = e.search,
            r = o("polarisSearchSelectors").getCurrentSearchContent(e);
        return {
            currentTab: n.currentSearchTab,
            discoverToken: t.token,
            loading: r.loading,
            rankToken: r.rankToken,
            recentResults: n.recent,
            results: r.results,
            searchedForQuery: r.searchedForQuery,
            selectedIndex: r.selectedIndex,
            suggested: n.suggested
        }
    }

    function _(e) {
        return {
            onClearSearch: function() {
                e(o("PolarisSearchActions").clearSearch())
            },
            onNavigateToResult: function(n, r, a) {
                e(o("PolarisSearchActions").navigateToResult(n, r, a))
            },
            onRegisterSearchInRecentSearches: function(n) {
                e(o("PolarisSearchActions").registerSearchInRecentSearches(n))
            },
            onResetSelectedSearchResult: function() {
                e(o("PolarisSearchActions").resetSelectedSearchResult())
            },
            onSearch: function(n, r, a, i, l) {
                var t = function(t) {
                    o("PolarisSearchLogger").logSearchResults({
                        analyticsContext: l.analyticsContext || "",
                        queryText: r,
                        results: t,
                        searchSessionID: l.discoverToken,
                        tab: i
                    })
                };
                switch (i) {
                    case o("PolarisSearchConstants").SearchTabConstants.default:
                        e(o("PolarisSearchActions").search(n, r, a, l.discoverToken, function(e) {
                            t(e)
                        }));
                        break;
                    case o("PolarisSearchConstants").SearchTabConstants.notPersonalized:
                        e(o("PolarisSearchActions").searchNonProfiled(r, function(e) {
                            t(e)
                        }));
                        break
                }
            },
            onSelectResult: function(n, r) {
                e(o("PolarisSearchActions").selectResult(n, r))
            }
        }
    }
    var f = o("PolarisReactRedux.react").connect(p, _, null, {
        forwardRef: !0
    })(m);
    l.default = f
}), 98)