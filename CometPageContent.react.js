__d("CometPageContent.react", ["CometHeroInteractionWithDiv.react", "CometRouteRenderer.react", "CometRouterHostedRouteContext", "CometRouterParentRouteContext", "FBLogger", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t, n, o = e.routerState,
            a = o.hosted,
            i = o.main,
            l = (t = i.route) != null ? t : null,
            u = (n = a == null ? void 0 : a.route) != null ? n : null;
        if (l) {
            if (a && l.isCometRootContainer === !0) {
                if (!u || !u.hostableView) throw r("FBLogger")("comet_infra").mustfixThrow("Unexpected: Hosted route set without a hosted view");
                if (u.hostableView) return s.jsx(r("CometRouterHostedRouteContext").Provider, {
                    value: u,
                    children: s.jsx(r("CometRouteRenderer.react"), {
                        renderType: "main",
                        routeInfo: i,
                        children: s.jsx(r("CometRouterHostedRouteContext").Provider, {
                            value: null,
                            children: s.jsx(r("CometRouterParentRouteContext").Provider, {
                                value: l,
                                children: s.jsx(r("CometHeroInteractionWithDiv.react"), {
                                    interactionDesc: a.route.tracePolicy,
                                    interactionUUID: a.navigationInteractionID,
                                    pageletName: "HostedView",
                                    children: s.jsx(r("CometRouteRenderer.react"), {
                                        renderType: "hosted",
                                        routeInfo: a
                                    })
                                })
                            })
                        })
                    })
                })
            }
            return s.jsx(r("CometRouterHostedRouteContext").Provider, {
                value: null,
                children: s.jsx(r("CometRouteRenderer.react"), {
                    renderType: "main",
                    routeInfo: i
                })
            })
        }
        throw r("FBLogger")("comet_infra").mustfixThrow("Unexpected: No Root component for the page")
    }
    u.displayName = u.name + " [from " + i.id + "]";
    var c = s.memo(u);
    l.default = c
}), 98)