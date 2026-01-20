__d("useCometDisplayTimingTrackerForInteraction", ["InteractionTracingMetrics", "performanceNow", "react", "vc-tracker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = u.useCallback,
        d = u.useRef;

    function m(t, n, o) {
        n === void 0 && (n = !1);
        var a = d(null);
        return c(function(i) {
            if (t != null && a.current !== i && (a.current = i, i)) {
                var l = (e || (e = r("performanceNow")))();
                if (o != null ? r("InteractionTracingMetrics").addMountPoint(o, l, t) : r("InteractionTracingMetrics").currentInteractionLogger().forEach(function(e) {
                        return r("InteractionTracingMetrics").addMountPoint(e.traceId, l, t)
                    }), !n) {
                    var s = r("vc-tracker").getCurrentVCTraces();
                    s.forEach(function(e) {
                        e.interactionType !== "INTERACTION" && e.excludeElement(i)
                    })
                }
            }
        }, [o, n, t])
    }
    l.default = m
}), 98)