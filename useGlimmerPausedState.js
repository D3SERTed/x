__d("useGlimmerPausedState", ["react", "usePartialViewImpression"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useState;

    function d(e) {
        e === void 0 && (e = !0);
        var t = c(e),
            n = t[0],
            o = t[1],
            a = u(function(e) {
                var t = e.hiddenReason;
                t !== "COMPONENT_UNMOUNTED" && o(!0)
            }, []),
            i = u(function() {
                o(!1)
            }, []),
            l = r("usePartialViewImpression")({
                onImpressionEnd: a,
                onImpressionStart: i
            });
        return {
            paused: n,
            ref: l
        }
    }
    l.default = d
}), 98)