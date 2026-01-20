__d("HeroPagelet.react", ["HeroReactProfiler.react", "HeroTracingPlatformDependencies", "hero-tracing-placeholder", "interaction-tracing-metrics", "mergeRefs", "performanceNow", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useContext,
        p = c.useLayoutEffect,
        _ = c.useMemo,
        f = c.useRef;

    function g(t) {
        var n = t.ref,
            a = t.children,
            i = t.isMutationRoot,
            l = t.name,
            s = t.pageletName,
            c = t.observeTextMutation,
            g = t.pageletType,
            h = t.position,
            y = t.trackTailLoad,
            C = t.alwaysMarkMutationRootAsVisualChange,
            b = m(o("hero-tracing-placeholder").HeroInteractionContext.Context),
            v = m(o("hero-tracing-placeholder").HeroInteractionIDContext),
            S = _(function() {
                return babelHelpers.extends({}, b, {
                    pageletStack: [].concat(b.pageletStack, [l])
                })
            }, [b, l]),
            R = _(function() {
                return (e || (e = r("performanceNow")))()
            }, [v]),
            L = d(function() {
                return v != null && (o("interaction-tracing-metrics").InteractionTracingMetricsCore.addFirstMarkerPoint(v, "Queue_" + l, "VisualCompletion", R), o("interaction-tracing-metrics").InteractionTracingMetricsCore.addFirstMarkerPoint(v, "Render_" + l, "VisualCompletion", (e || (e = r("performanceNow")))())), null
            }, [v, l, R]),
            E = d(function(e, t) {
                v != null && S.logPageletVC(v, R, e, t, S.pageletStack)
            }, [v, S, R]),
            k = r("HeroTracingPlatformDependencies").useHostInstanceTracking({
                vcCallback: E,
                isMutationRoot: i,
                interactionUUID: v,
                name: l,
                pageletName: s,
                observeTextMutation: c,
                pageletType: g,
                position: h,
                trackTailLoad: y,
                alwaysMarkMutationRootAsVisualChange: C
            }),
            I = f(null),
            T = f(null),
            D = _(function() {
                return r("mergeRefs")(k, n, I)
            }, [k, n]);
        if (i === !0 && C === !1 && v != null && T.current !== v) {
            var x, $ = (x = o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(v)) == null ? void 0 : x.vcTracker;
            I.current != null && $ && ($.observeMutation(I.current), T.current = v)
        }
        return p(function() {
            i === !0 && C === !1 && v != null && T.current !== v && (T.current = v)
        }, [C, T, v, i]), u.jsx(o("hero-tracing-placeholder").HeroInteractionContext.Context.Provider, {
            value: S,
            children: u.jsx(r("HeroReactProfiler.react"), {
                id: l,
                isPagelet: !0,
                children: a(D, L)
            })
        })
    }
    g.displayName = g.name + " [from " + i.id + "]", g.displayName = "HeroPagelet";
    var h = g;
    l.default = h
}), 98)