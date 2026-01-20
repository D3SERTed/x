__d("useHeroErrorMetadata", ["QPLEvent", "fb-error", "hero-tracing-placeholder", "interaction-tracing-metrics", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = u.useCallback,
        d = u.useContext;

    function m() {
        var e = d(o("hero-tracing-placeholder").HeroCurrentInteractionForLoggingContext),
            t = d(o("hero-tracing-placeholder").HeroInteractionContext.Context),
            n = t.pageletStack;
        return c(function(t) {
            var a, i, l = (a = t.metadata) != null ? a : new(r("fb-error")).ErrorMetadata;
            t.metadata = l;
            var u = (i = e.current) == null ? void 0 : i.interactionUUID;
            if (u != null) {
                var c = o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(u);
                n != null && l.addEntry("COMET_INFRA", "INTERACTION_PAGELET_STACK", n.join(",")), c != null && c.qplAction == null && (c.qplEvent != null && l.addEntry("COMET_INFRA", "INTERACTION_QPL_EVENT", String((s || (s = o("QPLEvent"))).getMarkerId(c.qplEvent))), c.tracePolicy != null && l.addEntry("COMET_INFRA", "INTERACTION_TRACE_POLICY", c.tracePolicy))
            }
        }, [e, n])
    }
    l.default = m
}), 98)