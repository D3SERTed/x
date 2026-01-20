__d("usePolarisStoriesV3UserReelRouteBuilder", ["XPolarisStoriesMediaControllerRouteBuilder", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback,
        u = 1;

    function c() {
        return d
    }

    function d(e, t) {
        return r("XPolarisStoriesMediaControllerRouteBuilder").buildUri({
            initial_media_id: t,
            r: u,
            username: e
        }).toString()
    }
    l.default = c
}), 98)