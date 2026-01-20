__d("useCometInteractionTracing", ["CometAddInlineTiming", "CometInteractionTracingConfig", "CometOfflineTracing", "InteractionTracing", "forEachObject", "gkx", "nullthrows", "react", "useGetCometRouteTracePolicy", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useRef,
        d = 0;

    function m() {
        return d++
    }

    function p(e, t, n, a, i) {
        var l = r("useGetCometRouteTracePolicy")(),
            s = c("" + m());
        return u(function(u, c, d, m, p, _) {
            var f, g, h = _ != null ? _ : o("CometInteractionTracingConfig").tracingConfig,
                y = r("uuidv4")(),
                C = (f = (g = m != null ? m : a) != null ? g : l()) != null ? f : "comet.app",
                b = C + "_" + s.current + (p != null ? "_" + p : "");
            b = "" + C + (p != null ? p : s.current);
            var v = null;
            return r("InteractionTracing").trace(e, function(e) {
                v = e;
                var t = r("InteractionTracing").checkAndMarkRevisit(C),
                    n = r("InteractionTracing").checkAndMarkRevisit(b);
                e.addMetadata("revisit", t ? 1 : 0), e.addMetadata("is_mobile", r("gkx")("22968")), e.addMetadata("instance_revisit", n ? 1 : 0), i != null && r("forEachObject")(i, function(t, n) {
                    n != null && t != null && e.addMetadata(n, t)
                }), e.addAnnotationInt(o("CometOfflineTracing").OFFLINE_NETWORK_STATUS_ANNOTATION, o("CometOfflineTracing").getOfflineCount()), e.onComplete(function(e) {
                    o("CometAddInlineTiming").addServerTags(e.traceId)
                }), u(e)
            }, t, n, C, y, c, d, h), r("nullthrows")(v)
        }, [a, l, s, e, t, n, i])
    }
    l.default = p
}), 98)