__d("usePolarisClearSeenStoriesAction", ["PolarisReactRedux.react", "polarisStorySelectors", "react", "react-compiler-runtime", "usePolarisSelector"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(3),
            t = o("PolarisReactRedux.react").useDispatch(),
            n = r("usePolarisSelector")(o("polarisStorySelectors").getFeedStoryTray),
            a;
        return e[0] !== t || e[1] !== n ? (a = function() {
            if (n != null) {
                var e = n.toArray().map(c);
                t({
                    type: "STORY_TRAY_CLEAR_SEEN_STORIES",
                    updatedTray: e
                })
            }
        }, e[0] = t, e[1] = n, e[2] = a) : a = e[2], a
    }

    function c(e, t) {
        return babelHelpers.extends({}, e, {
            rankedPosition: t
        })
    }
    l.default = u
}), 98)