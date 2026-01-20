__d("useHeroTracingDOMTracking", ["HeroTracingCoreDependencies", "mergeRefs", "react", "usePageletVCTracker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (s || (s = o("react"))).useMemo;

    function c(t) {
        var n = t.vcCallback,
            o = t.isMutationRoot,
            a = t.interactionUUID,
            i = t.name,
            l = t.pageletName,
            s = t.observeTextMutation,
            c = t.pageletType,
            d = t.position,
            m = t.trackTailLoad,
            p = t.alwaysMarkMutationRootAsVisualChange,
            _ = r("usePageletVCTracker")({
                interactionUUID: a,
                isMutationRoot: o,
                observeTextMutation: s,
                pageletName: i,
                pageletType: c,
                vcCallback: n,
                alwaysMarkMutationRootAsVisualChange: p
            }),
            f = (e || (e = r("HeroTracingCoreDependencies"))).useTailLoadPageletTracker(l, d, m);
        return u(function() {
            return r("mergeRefs")(_, f)
        }, [_, f])
    }
    var d = c;
    l.default = d
}), 98)