__d("usePolarisStoriesV3OpenUserReel", ["PolarisStoriesV3ContainerModule", "react", "react-compiler-runtime", "useCometRouterDispatcher", "usePolarisStoriesV3GetPassthroughTrayLoggingData", "usePolarisStoriesV3PrefetchUserReelsRouteDefinitionsEffect", "usePolarisStoriesV3UserReelRouteBuilder"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useMemo;

    function d(e, t) {
        var n = o("react-compiler-runtime").c(10),
            a = r("useCometRouterDispatcher")(),
            i = r("usePolarisStoriesV3UserReelRouteBuilder")(),
            l;
        n[0] !== i || n[1] !== e ? (l = i(e), n[0] = i, n[1] = e, n[2] = l) : l = n[2];
        var s = l,
            u;
        n[3] !== e ? (u = [e], n[3] = e, n[4] = u) : u = n[4];
        var c = u;
        r("usePolarisStoriesV3PrefetchUserReelsRouteDefinitionsEffect")(c);
        var d = r("usePolarisStoriesV3GetPassthroughTrayLoggingData")(),
            m;
        return n[5] !== a || n[6] !== d || n[7] !== t || n[8] !== s ? (m = function(n) {
            return a == null ? void 0 : a.go(s, {
                onNavigate_DEPRECATED_FIXME: n,
                passthroughProps: {
                    loggingModule: r("PolarisStoriesV3ContainerModule").cast(t),
                    trayLoggingData: d()
                }
            })
        }, n[5] = a, n[6] = d, n[7] = t, n[8] = s, n[9] = m) : m = n[9], m
    }
    l.default = d
}), 98)