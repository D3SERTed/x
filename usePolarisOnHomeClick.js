__d("usePolarisOnHomeClick", ["PolarisFeedLastHeadLoadContext.react", "PolarisReactRedux.react", "XPolarisFeedControllerRouteBuilder", "polarisNewPostsPillSelectors", "react", "react-compiler-runtime", "shouldRefreshOnHomeClick", "useCometRouterDispatcher", "usePolarisClearSeenStoriesAction", "usePolarisLightweightNewPostsPillCheck"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(7),
            t = o("PolarisFeedLastHeadLoadContext.react").useLastHeadLoadMs(),
            n = r("usePolarisLightweightNewPostsPillCheck")(),
            a = o("PolarisReactRedux.react").useSelector(o("polarisNewPostsPillSelectors").getFeedLoadedTimestamp),
            i = r("useCometRouterDispatcher")(),
            l = r("usePolarisClearSeenStoriesAction")(),
            s;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = r("XPolarisFeedControllerRouteBuilder").buildURL({}), e[0] = s) : s = e[0];
        var u = s,
            c;
        return e[1] !== n || e[2] !== l || e[3] !== i || e[4] !== a || e[5] !== t ? (c = function() {
            r("shouldRefreshOnHomeClick")(t) ? i == null || i.go(u, {
                passthroughProps: {
                    refreshFeed: !0
                }
            }) : (n(a), l()), window.scrollTo(0, 0)
        }, e[1] = n, e[2] = l, e[3] = i, e[4] = a, e[5] = t, e[6] = c) : c = e[6], c
    }
    l.default = u
}), 98)