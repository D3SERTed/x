__d("PolarisActivityFeedContext.react", ["$InternalEnum", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo,
        c = n("$InternalEnum").Mirrored(["ActivityFeedPage", "SidebarNotificationsPanel"]),
        d = s.createContext(null);

    function m(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.children,
            r = e.placement,
            a;
        t[0] !== r ? (a = {
            placement: r
        }, t[0] = r, t[1] = a) : a = t[1];
        var i = a,
            l;
        return t[2] !== n || t[3] !== i ? (l = s.jsx(d.Provider, {
            value: i,
            children: n
        }), t[2] = n, t[3] = i, t[4] = l) : l = t[4], l
    }
    l.ActivityFeedPlacement = c, l.PolarisActivityFeedContext = d, l.PolarisActivityFeedContextProvider = m
}), 98)