__d("useDisableVirtualizationWhenPlayingVideo", ["VirtualizationContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useEffect;

    function d(e, t) {
        var n = u(r("VirtualizationContext"));
        c(function() {
            if (n != null) {
                var r = n.createFlag,
                    o = n.createPin,
                    a = null,
                    i = null,
                    l = function() {
                        i == null && (i = r("HAS_PLAYER", "playerInstanceKey: " + t));
                        var n = e.getCurrentState();
                        n.playing || n.stalling ? a || (a = o("player " + t + " is playing")) : n.isFullscreen ? a || (a = o("player " + t + " is fullscreen")) : (a == null || a(), a = null)
                    };
                l();
                var s = e.subscribe(l);
                return function() {
                    s.remove(), i == null || i(), i = null, a == null || a(), a = null
                }
            }
        }, [e, t, n])
    }
    l.default = d
}), 98)