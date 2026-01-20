__d("useCometPlaceholderImpl", ["CometSSRHydrationMarkerUtils", "CometSuspenseContext_DO_NOT_USE.react", "CometSuspenseHUD.react", "ExecutionEnvironment", "cr:22912", "cr:5128", "hero-tracing-placeholder", "react", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useRef,
        p = n("cr:22912") || n("cr:5128");

    function _(n) {
        var a = n.children,
            i = n.fallback,
            l = n.name,
            s = n.unstable_avoidThisFallback,
            c = n.unstable_onSuspense,
            _ = r("useStable")(function() {
                return r("CometSuspenseHUD.react") && (e || (e = r("ExecutionEnvironment"))).canUseDOM ? t.document.createElement("div") : null
            }),
            f = m(null),
            g = r("useStable")(o("hero-tracing-placeholder").HeroPlaceholderUtils.getSimpleUUID),
            h = a,
            y = i;
        o("CometSSRHydrationMarkerUtils").addMarkersToChildren != null && o("CometSSRHydrationMarkerUtils").addMarkersToFallback != null && (h = o("CometSSRHydrationMarkerUtils").addMarkersToChildren(h), y = o("CometSSRHydrationMarkerUtils").addMarkersToFallback(y));
        var C = d(function(e, t) {
                _ != null && (_.textContent = e), f.current = e, p == null || p.trackSuspendedComponent == null || p.trackSuspendedComponent(e, g, t), c && c(e)
            }, [_, c]),
            b = null;
        _ != null && r("CometSuspenseHUD.react") != null && (b = u.jsx(r("CometSuspenseHUD.react"), {
            desc: _
        }));
        var v = u.jsxs(r("CometSuspenseContext_DO_NOT_USE.react").Provider, {
                value: !0,
                children: [y, b]
            }),
            S = h;
        return u.jsx(o("hero-tracing-placeholder").HeroPlaceholder, {
            fallback: v,
            name: l,
            placeholderUUID: g,
            unstable_avoidThisFallback: s,
            unstable_onSuspense: C,
            children: S
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)