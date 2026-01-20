__d("useGetPageIDFromCometRouterState.react", ["getTopMostRoute", "react-compiler-runtime", "useCometRouterState"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e, t = o("react-compiler-runtime").c(2),
            n = r("useCometRouterState")();
        if (n == null) return null;
        var a;
        t[0] !== n ? (a = r("getTopMostRoute")(n), t[0] = n, t[1] = a) : a = t[1];
        var i = a,
            l = (e = i.polarisRouteConfig) == null ? void 0 : e.pageID;
        return l
    }
    l.default = e
}), 98)