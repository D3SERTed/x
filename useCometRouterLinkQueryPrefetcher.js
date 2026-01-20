__d("useCometRouterLinkQueryPrefetcher", ["clearTimeout", "react", "setTimeout", "useCometRouterDispatcher", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.startTransition,
        c = s.useCallback,
        d = s.useRef,
        m = 3500;

    function p(e) {
        var t = e.delayCleanup,
            n = e.dispatcherExtras,
            o = e.href,
            a = e.isRouterLink,
            i = e.onQueryPreload,
            l = e.onQueryUsed,
            s = r("useCometRouterDispatcher")(),
            p = d(null),
            _ = r("useStable")(function() {
                return Symbol()
            }),
            f = d(null),
            g = c(function() {
                var e = p.current;
                e && (u(function() {
                    e.cancel()
                }), p.current = null)
            }, []),
            h = c(function() {
                if (f.current != null && (r("clearTimeout")(f.current), f.current = null), !t) {
                    g();
                    return
                }
                f.current = r("setTimeout")(function() {
                    f.current = null, g()
                }, m)
            }, [g, t]),
            y = c(function() {
                var e = p.current;
                return p.current = null, e != null && l(), e
            }, [l]),
            C = c(function() {
                s != null && o != null && a && p.current == null && (p.current = s.prefetchRouteQueries(o, n != null ? n : {}, _), i())
            }, [s, o, a, n, i, _]),
            b = c(function() {
                f.current != null && (r("clearTimeout")(f.current), f.current = null), C()
            }, [C]);
        return {
            cancelPrefetchRouteQueries: h,
            getPrefetchedQueryContainerAndMarkAsUsed: y,
            prefetchRouteQueries: b
        }
    }
    l.default = p
}), 98)