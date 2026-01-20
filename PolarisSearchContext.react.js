__d("PolarisSearchContext.react", ["$InternalEnum", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo,
        c = n("$InternalEnum").Mirrored(["SidebarSearchPanel"]),
        d = s.createContext(null);

    function m(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.children,
            r = e.closeSearchSubpanel,
            a = e.placement,
            i;
        t[0] !== r || t[1] !== a ? (i = {
            closeSearchSubpanel: r,
            placement: a
        }, t[0] = r, t[1] = a, t[2] = i) : i = t[2];
        var l = i,
            u;
        return t[3] !== n || t[4] !== l ? (u = s.jsx(d.Provider, {
            value: l,
            children: n
        }), t[3] = n, t[4] = l, t[5] = u) : u = t[5], u
    }
    l.SearchPlacement = c, l.PolarisSearchContext = d, l.PolarisSearchContextProvider = m
}), 98)