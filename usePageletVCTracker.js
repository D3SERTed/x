__d("usePageletVCTracker", ["interaction-tracing-metrics", "performanceNow", "react", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = u.useCallback,
        d = u.useRef;

    function m(t) {
        var n = t.interactionUUID,
            a = t.isMutationRoot,
            i = t.observeTextMutation,
            l = t.pageletName,
            s = t.pageletType,
            u = t.vcCallback,
            m = t.alwaysMarkMutationRootAsVisualChange,
            p = r("useStable")(function() {
                return typeof WeakMap == "function" ? new WeakMap : new Map
            }),
            _ = d(null);
        return c(function(t) {
            if (t != null) {
                var c = p.has(t),
                    d = p.get(t);
                d == null && (d = (e || (e = r("performanceNow")))(), p.set(t, d));
                var f, g = n != null ? o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(n) : null;
                n != null && _.current !== n && g && g.vcTracker && (f = g.vcTracker, a === !0 && (i != null && (f.config.observeTextMutation = i), c && m === !1 ? f.observeMutation(t) : f.addMutationRoot(t)));
                var h = c && g != null && g.start > d,
                    y = h && g != null ? g.start : (e || (e = r("performanceNow")))();
                if (n != null && (!c || h)) {
                    var C;
                    o("interaction-tracing-metrics").InteractionTracingMetricsCore.addMountPoint(n, y, l), (C = f) == null || C.trackPagelet(t, l, y, u, s)
                }
                _.current = n
            }
        }, [m, n, a, i, l, s, p, u])
    }
    l.default = m
}), 98)