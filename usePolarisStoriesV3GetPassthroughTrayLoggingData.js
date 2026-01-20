__d("usePolarisStoriesV3GetPassthroughTrayLoggingData", ["PolarisReactRedux.react", "polarisStorySelectors", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(2),
            t = o("PolarisReactRedux.react").useStore(),
            n;
        return e[0] !== t ? (n = function() {
            var e, n = t.getState(),
                r = o("polarisStorySelectors").getStoriesContent(n),
                a = r.traySession,
                i = o("polarisStorySelectors").getFeedStoryTrayWithoutOwn(n),
                l = (e = i == null ? void 0 : i.map(c).toArray()) != null ? e : [],
                s = o("polarisStorySelectors").getSeenCountInStoryTray(n),
                u = l.length - s;
            return {
                newReelCount: u,
                traySessionId: a,
                viewedReelCount: s
            }
        }, e[0] = t, e[1] = n) : n = e[1], n
    }

    function c(e) {
        return e.id
    }
    l.default = u
}), 98)