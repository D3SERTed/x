__d("useVideoPlayerBandwidthEstimate", ["VideoPlayerOzWWWGlobalConfig", "oz-player/networks/OzBandwidthEstimator", "react", "useInterval"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useState,
        u = 5e3;

    function c() {
        var e = function() {
                return r("oz-player/networks/OzBandwidthEstimator").getBandwidth(r("VideoPlayerOzWWWGlobalConfig"))
            },
            t = s(e()),
            n = t[0],
            o = t[1];
        return r("useInterval")(function() {
            return o(e())
        }, u), n
    }
    l.default = c
}), 98)