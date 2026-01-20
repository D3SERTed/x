__d("useCometReportErrorToHeroTracing", ["failCometInteraction", "hero-tracing-placeholder", "interaction-tracing", "interaction-tracing-metrics", "react", "useHeroFailTrigger"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext;

    function d() {
        var e = c(o("hero-tracing-placeholder").HeroCurrentInteractionForLoggingContext),
            t = r("useHeroFailTrigger")();
        return u(function(n, a) {
            var i, l;
            a === void 0 && (a = "CometErrorBoundary");
            var s = (i = e.current) == null ? void 0 : i.interactionUUID;
            if (s == null) {
                r("failCometInteraction")(n);
                return
            }
            var u = r("interaction-tracing").InteractionTracingCore.getPendingInteractionById(s),
                c = u == null || (l = u.getConfigAndDependencies()) == null ? void 0 : l.cfg;
            (c == null ? void 0 : c.failOnCometErrorBoundary) === "fail" && t({
                error: n
            }), ((c == null ? void 0 : c.failOnCometErrorBoundary) === "fail" || (c == null ? void 0 : c.failOnCometErrorBoundary) === "annotate") && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotation(s, "failType", a)
        }, [e, t])
    }
    l.default = d
}), 98)