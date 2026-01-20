__d("usePolarisStoriesV3PrefetchUserReelsRouteDefinitionsEffect", ["react", "react-compiler-runtime", "useCometRouterDispatcher", "usePolarisStoriesV3UserReelRouteBuilder"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u(e) {
        var t = o("react-compiler-runtime").c(5),
            n = r("useCometRouterDispatcher")(),
            a = r("usePolarisStoriesV3UserReelRouteBuilder")(),
            i, l;
        t[0] !== a || t[1] !== n || t[2] !== e ? (i = function() {
            e.forEach(function(e) {
                var t = a(e);
                n == null || n.prefetchRouteDefinition(t)
            })
        }, l = [n, a, e], t[0] = a, t[1] = n, t[2] = e, t[3] = i, t[4] = l) : (i = t[3], l = t[4]), s(i, l)
    }
    l.default = u
}), 98)