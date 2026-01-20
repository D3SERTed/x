__d("PolarisSearchResultsList.react", ["IGDSThemeConstantsHelpers", "PolarisDOMListener.react", "PolarisIGCorePopover.react", "PolarisIsLoggedIn", "PolarisNavigationConstants", "PolarisSearchConstants", "PolarisSearchContext.react", "PolarisSearchLogger", "PolarisSearchNoResultsState.next.react", "PolarisSearchNullState.react", "PolarisSearchResultsListItems.react", "PolarisUA", "cr:6792", "gkx", "polarisLogAction", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useContext,
        m = c.useEffect,
        p = c.useRef,
        _ = {
            fullWidth: {
                width: "xh8yej3",
                $$css: !0
            },
            regularWidth: {
                width: "x1ko0cyj",
                $$css: !0
            },
            resultsList: {
                boxSizing: "x9f619",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                height: "x12dtdjy",
                overflowX: "x6ikm8r",
                overflowY: "x1odjw0f",
                paddingTop: "xz9dl7a",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                $$css: !0
            },
            resultsListExpanded: {
                height: "x1f21zkr",
                $$css: !0
            },
            resultsListInline: {
                flexGrow: "x1iyjqo2",
                paddingTop: "xocp1fn",
                $$css: !0
            },
            resultsListMobile: {
                maxHeight: "xmz0i5r",
                $$css: !0
            }
        },
        f = 5,
        g = o("IGDSThemeConstantsHelpers").getNumericValue("search-result-list-width") / 2;

    function h(t) {
        var a, i, l = t.analyticsContext,
            s = t.discoverToken,
            c = t.forceClose,
            h = t.isDisplayedInPopup,
            y = h === void 0 ? !0 : h,
            C = t.isVisibleInPopup,
            b = t.loading,
            v = t.onRegisterSearchInRecentSearches,
            S = t.onSelectResult,
            R = t.pendingQuery,
            L = t.rankToken,
            E = t.recentResults,
            k = t.recentSearchesLoading,
            I = t.results,
            T = t.searchedForQuery,
            D = t.selectedIndex,
            x = t.selectedMethod,
            $ = t.tab,
            P = p(null),
            N = (a = d(o("PolarisSearchContext.react").PolarisSearchContext)) == null ? void 0 : a.placement,
            M = (i = d(o("PolarisSearchContext.react").PolarisSearchContext)) == null ? void 0 : i.closeSearchSubpanel;
        m(function() {
            var e = P.current,
                t = r("gkx")("25323") === !0 ? o("IGDSThemeConstantsHelpers").getNumericValue("search-modal-height-expanded") : o("IGDSThemeConstantsHelpers").getNumericValue("search-modal-height");
            e && D != null && x !== o("PolarisSearchConstants").SEARCH_SELECTED_METHOD.SELECTED_WITH_MOUSE && (e.scrollTop = (t + 3 - (t + 10) / 2) * Math.floor(D / f))
        }, [D, x]), m(function() {
            return function() {
                w()
            }
        }, []);
        var w = function() {
                (I.length || E != null && E.length) && o("PolarisSearchLogger").logSearchViewportViewed({
                    analyticsContext: l,
                    queryText: T,
                    recentResults: E != null ? E : [],
                    results: I != null ? I : [],
                    searchSessionID: s,
                    tab: $
                })
            },
            A = function(t) {
                B(t), W(t, o("PolarisSearchConstants").SEARCH_CLICK_TYPE.server_results, !0), r("polarisLogAction")("viewSearchResult", {
                    entryPoint: "click",
                    rankToken: L,
                    selectedPosition: t.position,
                    source: l
                })
            },
            F = function(t, n) {
                B(t), W(t, n), N === o("PolarisSearchContext.react").SearchPlacement.SidebarSearchPanel && M != null && M(o("PolarisNavigationConstants").NavigationSubpanel.Search)
            },
            O = function(t) {
                W(t, o("PolarisSearchConstants").SEARCH_CLICK_TYPE.story_ring)
            },
            B = function(t) {
                o("PolarisIsLoggedIn").isLoggedIn() && v(t), c && c()
            },
            W = function(t, n, r) {
                r === void 0 && (r = !1), o("PolarisSearchLogger").logSearchResultsPage({
                    analyticsContext: l,
                    clickType: n,
                    queryText: T,
                    rankToken: r ? L : void 0,
                    result: t,
                    searchSessionID: s,
                    tab: $
                })
            },
            q = function(t) {
                S(t, o("PolarisSearchConstants").SEARCH_SELECTED_METHOD.SELECTED_WITH_MOUSE)
            },
            U, V, H = !I || I.length < 1,
            G = I.length === 0 && !b && T !== "" && T !== "#" && T !== "@";
        if (H)
            if (G) U = u.jsx(r("PolarisSearchNoResultsState.next.react"), {});
            else {
                if (!o("PolarisIsLoggedIn").isLoggedIn()) return null;
                V = u.jsx(r("PolarisSearchNullState.react"), {
                    handleResultMouseOver: q,
                    loading: b || k,
                    onClick: F,
                    onStoryClick: O,
                    selectedIndex: D
                })
            }
        else V = u.jsx(r("PolarisSearchResultsListItems.react"), {
            handleResultMouseOver: q,
            handleSearchResultClick: A,
            handleStoryClick: O,
            loading: b,
            results: I,
            searchedForQuery: T,
            selectedIndex: D
        });
        var z = o("PolarisUA").isMobile() ? u.jsx("ul", {
                className: "x972fbf x10w94by x1qhh985 x14e42zd x78zum5 xdt5ytf xk390pu x5yr21d x1xmf6yo x14z9mp x1e56ztr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf",
                children: V
            }) : u.jsxs("div", babelHelpers.extends({}, (e || (e = r("stylex"))).props(_.resultsList, r("gkx")("25323") === !0 && _.resultsListExpanded, y && _.regularWidth, !y && _.fullWidth, !y && _.resultsListInline, o("PolarisUA").isMobile() && _.resultsListMobile), {
                ref: P,
                children: [V, U]
            })),
            j = u.jsxs(u.Fragment, {
                children: [u.jsx(r("PolarisDOMListener.react"), {
                    event: "unload",
                    handler: w,
                    target: window
                }), z]
            });
        if (o("PolarisUA").isMobile()) return u.jsx("div", {
            className: "x1qjc9v5 x1xyqytf x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xk390pu x5yr21d xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf",
            children: j
        });
        var K = u.jsx("div", {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x16azoj6 x11njtxf x1ko0cyj",
                children: u.jsxs(r("PolarisIGCorePopover.react"), {
                    arrowPosition: "top",
                    arrowStartOffset: g,
                    fullWidth: !1,
                    hideArrow: !1,
                    isVisible: C === !0,
                    children: [R != null && R.length > 0 && n("cr:6792") != null && u.jsx(n("cr:6792"), {
                        pendingQuery: R
                    }), j]
                })
            }),
            Q = u.jsx("div", {
                className: "x6s0dn4 x78zum5 xdt5ytf x5yr21d x1n2onr6 xh8yej3 xhtitgo",
                children: j
            });
        return y ? K : Q
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 98)