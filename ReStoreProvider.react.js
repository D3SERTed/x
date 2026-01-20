__d("ReStoreProvider.react", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.createContext();

    function c(e) {
        var t = e.children,
            n = e.db;
        return s.jsx(u.Provider, {
            value: n,
            children: t
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.context = u, l.ReStoreProvider = c
}), 98)