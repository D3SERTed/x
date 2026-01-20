__d("PolarisSearchResultsListItems.react", ["IGNavChain", "InstagramInformModuleImpressionFalcoEvent", "InstagramInformModuleSeeResultsClickFalcoEvent", "PolarisReactRedux.react", "PolarisSearchConstants", "PolarisSearchResultInformModuleUtils", "PolarisSearchResultItem.react", "PolarisSearchResultKeywordSection.react", "gkx", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useRef,
        m = u.useState;

    function p(e) {
        var t = e.handleResultMouseOver,
            n = e.handleSearchResultClick,
            a = e.handleStoryClick,
            i = e.loading,
            l = e.results,
            u = e.searchedForQuery,
            p = e.selectedIndex,
            _ = [],
            f, g, h, y = 0,
            C = l,
            b = d(!1),
            v = m(!1),
            S = v[0],
            R = v[1];
        c(function() {
            i && (R(!1), b.current = !1)
        }, [i]);
        var L = l.findIndex(function(e) {
                return e.type === o("PolarisSearchConstants").INFORM_MODULE_RESULT
            }),
            E = L !== -1 ? l[L] : null,
            k = o("PolarisReactRedux.react").useSelector(function(e) {
                var t;
                return e == null || (t = e.discoverChaining) == null ? void 0 : t.token
            });
        if (E && E.type === o("PolarisSearchConstants").INFORM_MODULE_RESULT) {
            !i && !b.current && (r("InstagramInformModuleImpressionFalcoEvent").log(function() {
                var e;
                return {
                    canonical_nav_chain: ((e = r("IGNavChain").getInstance()) == null ? void 0 : e.getNavChainForSend()) || "",
                    category_id: E.category_id,
                    category_name: E.category_name,
                    query_text: u != null ? u : "",
                    search_session_id: k
                }
            }), b.current = !0);
            var I = function() {
                    r("InstagramInformModuleSeeResultsClickFalcoEvent").log(function() {
                        var e;
                        return {
                            canonical_nav_chain: ((e = r("IGNavChain").getInstance()) == null ? void 0 : e.getNavChainForSend()) || "",
                            category_id: E.category_id,
                            category_name: E.category_name,
                            query_text: u != null ? u : "",
                            search_session_id: k
                        }
                    }), R(!0)
                },
                T = o("PolarisSearchResultInformModuleUtils").shouldShowBodylessInformMessage(E.inform_module_behavior),
                D = function() {
                    return s.jsx(r("PolarisSearchResultItem.react"), {
                        index: 0,
                        onClick: I,
                        onFocus: t,
                        onMouseEnter: t,
                        onStoryClick: a,
                        result: E,
                        searchedForQuery: u
                    }, 0)
                };
            g = !T && D(), h = T && D();
            var x = S || T;
            if (!x) return g
        }
        var $ = [o("PolarisSearchConstants").INFORM_MODULE_RESULT];
        r("gkx")("3786") === !0 && ($.push(o("PolarisSearchConstants").KEYWORD_RESULT), l.forEach(function(e) {
            e.type === o("PolarisSearchConstants").KEYWORD_RESULT && _.push(e)
        }), f = _.length > 0 && s.jsx(r("PolarisSearchResultKeywordSection.react"), {
            onClick: n,
            onFocus: t,
            onMouseEnter: t,
            results: _,
            selectedIndex: p
        })), C = l.filter(function(e) {
            return !$.includes(e.type)
        }), y = _.length;
        var P = C.map(function(e, o) {
            return s.jsx(r("PolarisSearchResultItem.react"), {
                index: o + y,
                onClick: n,
                onFocus: t,
                onMouseEnter: t,
                onStoryClick: a,
                result: e,
                selectedIndex: p
            }, o + y)
        });
        return s.jsxs(s.Fragment, {
            children: [g, g != null ? null : f, P, h]
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)