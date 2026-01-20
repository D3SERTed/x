__d("CoreVideoPlayerWithComponents.react", ["VideoPlayerComponentContainer.react", "VideoPlayerPortalingPlace.react", "VideoPlayerTracePolicyProvider.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useCallback;

    function c(e) {
        var t = e.children,
            n = e.coreVideoPlayerMetaData,
            o = e.implementations,
            a = e.portalingEnabled,
            i = e.portalingFromVideoID,
            l = e.portalingPlaceMetaData,
            c = e.portalingRenderPlaceholder,
            d = u(function(e) {
                return s.jsx(r("VideoPlayerComponentContainer.react"), babelHelpers.extends({}, e, {
                    children: t
                }))
            }, [t]);
        return s.jsx(r("VideoPlayerTracePolicyProvider.react"), {
            initialTracePolicy: n.initialTracePolicy,
            routeTracePolicy: n.routeTracePolicy,
            children: s.jsx(r("VideoPlayerPortalingPlace.react"), {
                coreVideoPlayerMetaData: n,
                implementations: o,
                portalingEnabled: a,
                portalingFromVideoID: i,
                portalingPlaceMetaData: l,
                renderComponents: d,
                renderPlaceholder: c
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)