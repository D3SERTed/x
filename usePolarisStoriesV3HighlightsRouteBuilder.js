__d("usePolarisStoriesV3HighlightsRouteBuilder", ["XPolarisStoriesHighlightsControllerRouteBuilder", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback,
        u = 1;

    function c() {
        return d
    }

    function d(e) {
        var t, n = (t = e.split(":")[1]) != null ? t : e;
        return r("XPolarisStoriesHighlightsControllerRouteBuilder").buildUri({
            highlight_reel_id: n,
            r: u
        }).toString()
    }
    l.default = c
}), 98)