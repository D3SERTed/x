__d("PolarisActiveSearchContext.react", ["PolarisSearchConstants", "PolarisSearchResultDisplayTypes", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo,
        c = s.createContext({
            discoverToken: "",
            query: "",
            rankToken: "",
            resultDisplayType: r("PolarisSearchResultDisplayTypes").Panel,
            setTab: function() {},
            tab: o("PolarisSearchConstants").SearchTabConstants.default
        });

    function d(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e.children,
            r = e.discoverToken,
            a = e.query,
            i = e.rankToken,
            l = e.resultDisplayType,
            u = e.setTab,
            d = e.tab,
            m;
        t[0] !== r || t[1] !== a || t[2] !== i || t[3] !== l || t[4] !== u || t[5] !== d ? (m = {
            discoverToken: r,
            query: a,
            rankToken: i,
            resultDisplayType: l,
            setTab: u,
            tab: d
        }, t[0] = r, t[1] = a, t[2] = i, t[3] = l, t[4] = u, t[5] = d, t[6] = m) : m = t[6];
        var p = m,
            _;
        return t[7] !== n || t[8] !== p ? (_ = s.jsx(c.Provider, {
            value: p,
            children: n
        }), t[7] = n, t[8] = p, t[9] = _) : _ = t[9], _
    }
    l.PolarisActiveSearchContext = c, l.PolarisActiveSearchContextProvider = d
}), 98)