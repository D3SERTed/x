__d("useReStore", ["InteractionTracingMetrics", "LSDatabaseSingleton", "LSSuspense", "PromiseAnnotate", "ReQLSuspenseSupportedContextTracking", "ReStoreProvider.react", "react", "suspendOrThrowIfUsedInSSR"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d, m, p = (m || (m = o("react"))).useContext,
        _ = (e || (e = r("LSSuspense"))).makeCollection();

    function f() {
        o("ReQLSuspenseSupportedContextTracking").useReStoreTrackInRender();
        var t = p((d || (d = o("ReStoreProvider.react"))).context);
        return t != null ? t : ((s || (s = r("suspendOrThrowIfUsedInSSR")))("useReStore: LSDB is not available in SSR. Switching to client side render"), (u || (u = o("LSDatabaseSingleton"))).LSDatabaseSingleton == null && r("InteractionTracingMetrics").currentInteractionLogger().forEach(function(e) {
            r("InteractionTracingMetrics").addAnnotationBoolean(e.traceId, "is_lsdb_null", !0)
        }), (c || (c = o("PromiseAnnotate"))).setDisplayName((u || (u = o("LSDatabaseSingleton"))).LSDatabaseSingleton, "LSDatabaseSingleton"), (e || (e = r("LSSuspense"))).getFromCollection(_, u.LSDatabaseSingleton, function() {
            return (u || (u = o("LSDatabaseSingleton"))).LSDatabaseSingleton
        }))
    }
    l.default = f
}), 98)