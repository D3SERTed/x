__d("useBlockCappedListItemWhenPlayingVideo", ["CappedListItemContext", "err", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useEffect;

    function d(e, t) {
        var n, o = (n = u(r("CappedListItemContext"))) == null ? void 0 : n.registerBlocker;
        c(function() {
            if (o) {
                var t = null,
                    n = null,
                    r = function() {
                        var r = e.getCurrentState().playing;
                        if (r !== t && (t = r, n && (n(), n = null), r)) {
                            var a = "playing_video",
                                i;
                            n = o({
                                reason: a,
                                source: i
                            })
                        }
                    };
                r();
                var a = e.subscribe(r);
                return function() {
                    a.remove(), n && (n(), n = null)
                }
            }
        }, [e, o])
    }
    l.default = d
}), 98)