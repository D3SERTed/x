__d("useCometRouteSyncedState", ["CometRouterRouteMutableStateContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useLayoutEffect,
        d = s.useState;

    function m(e, t) {
        var n, o, a = u(r("CometRouterRouteMutableStateContext")),
            i = d((n = a == null || (o = a.savedRouterState) == null ? void 0 : o[t]) != null ? n : e),
            l = i[0],
            s = i[1];
        return c(function() {
            a && (a.savedRouterState || (a.savedRouterState = {}), a.savedRouterState[t] = l)
        }, [t, a, l]), [l, s]
    }
    l.default = m
}), 98)