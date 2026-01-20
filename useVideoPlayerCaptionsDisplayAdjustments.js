__d("useVideoPlayerCaptionsDisplayAdjustments", ["VideoPlayerHooks", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (e || (e = o("react"))).useMemo;

    function c() {
        var e = (s || (s = o("VideoPlayerHooks"))).useVideoPlayerCaptionsReservations();
        return u(function() {
            var t = {
                bottom: 0,
                left: 0,
                right: 0,
                top: 0
            };
            return e.length > 0 && e.forEach(function(e) {
                t[e.location] += e.size
            }), t
        }, [e])
    }
    l.default = c
}), 98)