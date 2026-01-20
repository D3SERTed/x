__d("HeroReactProfiler.react", ["HeroTracingCoreConfig", "addAnnotations", "hero-tracing-placeholder", "interaction-tracing", "interaction-tracing-metrics", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = function(t) {
            var e = t.children;
            return e
        };
    m.displayName = "HeroReactProfilerNoOp";

    function p(e) {
        var t = e.children,
            n = e.id,
            a = e.isPagelet,
            i = a === void 0 ? !1 : a,
            l = e.logDurationToQPL,
            u = l === void 0 ? !1 : l,
            m = d(o("hero-tracing-placeholder").HeroInteractionContext.Context),
            p = d(o("hero-tracing-placeholder").HeroInteractionIDContext),
            _ = c(function(e, t, n, a, l, s) {
                p != null && (m.logReactRender(p, e, t, l, s, n, a, i, m.pageletStack), o("interaction-tracing-metrics").InteractionTracingMetricsCore.addReactRender(p, e, l, s, n, a, t), u && r("interaction-tracing").InteractionTracingCore.getPendingInteractions().forEach(function(t) {
                    var o = t.getTrace();
                    if (o) {
                        var a, i, l, s = e.replace(/_[0-9]+$/, "_{N}"),
                            u = "ReactRenderDuration_" + s,
                            c = ((a = (i = o.annotations.int) == null ? void 0 : i[u]) != null ? a : 0) + n;
                        r("addAnnotations")(o.annotations, {
                            int: (l = {}, l[u] = c, l)
                        })
                    }
                }))
            }, [m, p, i, u]),
            f = c(function(e, t, n, r) {
                p != null && m.logReactCommit(p, e, t, n, r, i, m.pageletStack)
            }, [m, p, i]),
            g = c(function(e, t, n, r) {
                p != null && m.logReactPostCommit(p, e, t, n, r, i, m.pageletStack)
            }, [m, p, i]);
        return s.jsx(s.Profiler, {
            id: n,
            onCommit: f,
            onPostCommit: g,
            onRender: _,
            children: t
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", p.displayName = "HeroReactProfiler";
    var _ = s.Profiler != null && r("HeroTracingCoreConfig").enableReactProfiling ? p : m;
    l.default = _
}), 98)