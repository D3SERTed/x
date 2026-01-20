__d("PolarisSearchNullState.react", ["fbt", "PolarisReactRedux.react", "PolarisSearchActions", "PolarisSearchConstants", "PolarisSearchNullStateSection.react", "polarisLogAction", "polarisSearchSelectors", "react", "react-compiler-runtime", "usePolarisGetQuery", "usePolarisGetQuerySetup"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "Recent"),
        d = s._( /*BTDS*/ "Suggested");

    function m(e) {
        var t, n = o("react-compiler-runtime").c(52),
            a = e.handleResultMouseOver,
            i = e.loading,
            l = e.onClick,
            s = e.onStoryClick,
            m = e.selectedIndex,
            p = (t = o("PolarisReactRedux.react")).useDispatch(),
            _ = t.useSelector(o("polarisSearchSelectors").getNullStateSections),
            f = t.useSelector(o("polarisSearchSelectors").getRecentSearchResults),
            g = t.useSelector(o("polarisSearchSelectors").getSearchSuggestions),
            h;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (h = {}, n[0] = h) : h = n[0];
        var y = r("usePolarisGetQuery")("/api/v1/web/search/recent_searches/", h),
            C;
        n[1] === Symbol.for("react.memo_cache_sentinel") ? (C = o("PolarisSearchActions").setupRecentSearches(), n[1] = C) : C = n[1], r("usePolarisGetQuerySetup")(y, C);
        var b, v;
        if (n[2] !== p || n[3] !== a || n[4] !== i || n[5] !== _ || n[6] !== l || n[7] !== s || n[8] !== f || n[9] !== m || n[10] !== g) {
            b = [];
            var S;
            n[13] !== l ? (S = function(t) {
                return (function(e, n) {
                    l(e, t, n), r("polarisLogAction")("viewSuggestedResult", {
                        sectionType: t,
                        selectedPosition: e.position
                    })
                })
            }, n[13] = l, n[14] = S) : S = n[14];
            var R = S,
                L;
            n[15] !== p ? (L = function(t, n) {
                n.preventDefault(), p(o("PolarisSearchActions").hideSearchEntities(o("PolarisSearchConstants").SEARCH_NULLSTATE_SECTION_TYPE.recent, [t]))
            }, n[15] = p, n[16] = L) : L = n[16];
            var E = L,
                k;
            n[17] !== p ? (k = function() {
                p(o("PolarisSearchActions").clearSearchHistory())
            }, n[17] = p, n[18] = k) : k = n[18];
            var I = k;
            if (g.length > 0)
                if (_.length > 0) {
                    var T;
                    if (n[19] !== R || n[20] !== a || n[21] !== i || n[22] !== _ || n[23] !== s || n[24] !== m) {
                        var D;
                        n[26] !== R || n[27] !== a || n[28] !== i || n[29] !== s || n[30] !== m ? (D = function(t) {
                            var e = t.items,
                                n = t.title,
                                o = t.type;
                            return u.jsx(r("PolarisSearchNullStateSection.react"), {
                                handleResultMouseOver: a,
                                items: e,
                                loading: i,
                                onClick: R(o),
                                onStoryClick: s,
                                selectedIndex: m,
                                title: n
                            }, n)
                        }, n[26] = R, n[27] = a, n[28] = i, n[29] = s, n[30] = m, n[31] = D) : D = n[31], T = _.map(D), n[19] = R, n[20] = a, n[21] = i, n[22] = _, n[23] = s, n[24] = m, n[25] = T
                    } else T = n[25];
                    b = T
                } else {
                    var x = b,
                        $;
                    n[32] !== R ? ($ = R(o("PolarisSearchConstants").SEARCH_CLICK_TYPE.suggested), n[32] = R, n[33] = $) : $ = n[33];
                    var P;
                    n[34] !== a || n[35] !== i || n[36] !== s || n[37] !== m || n[38] !== g || n[39] !== $ ? (P = u.jsx(r("PolarisSearchNullStateSection.react"), {
                        handleResultMouseOver: a,
                        items: g,
                        loading: i,
                        onClick: $,
                        onStoryClick: s,
                        selectedIndex: m,
                        title: d
                    }, "suggested-null-state-section"), n[34] = a, n[35] = i, n[36] = s, n[37] = m, n[38] = g, n[39] = $, n[40] = P) : P = n[40], x.push(P)
                } var N;
            n[41] !== R ? (N = R(o("PolarisSearchConstants").SEARCH_CLICK_TYPE.recent), n[41] = R, n[42] = N) : N = n[42];
            var M;
            n[43] !== I || n[44] !== E || n[45] !== a || n[46] !== i || n[47] !== s || n[48] !== f || n[49] !== m || n[50] !== N ? (M = u.jsx(r("PolarisSearchNullStateSection.react"), {
                handleResultMouseOver: a,
                items: f,
                loading: i,
                onClearAllClick: I,
                onClick: N,
                onDismiss: E,
                onStoryClick: s,
                selectedIndex: m,
                title: c
            }, "recent-searches-null-state-section"), n[43] = I, n[44] = E, n[45] = a, n[46] = i, n[47] = s, n[48] = f, n[49] = m, n[50] = N, n[51] = M) : M = n[51];
            var w = M;
            v = [w].concat(b), n[2] = p, n[3] = a, n[4] = i, n[5] = _, n[6] = l, n[7] = s, n[8] = f, n[9] = m, n[10] = g, n[11] = b, n[12] = v
        } else b = n[11], v = n[12];
        return b = v, b
    }
    l.default = m
}), 226)