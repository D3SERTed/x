__d("CometRouteContextFactory.react", ["CometRouterDispatcherContextFactory.react", "CometRouterRefreshKeyContext", "CometRouterRootContextFactory.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.pushViewIndex,
            o = e.renderType,
            a = e.routeInfo,
            i = a.refreshKey,
            l = a.route,
            u = l.hostableView,
            c = l.rootView,
            d = l.tracePolicy,
            m = l.url,
            p = o === "main" ? "rootView" : o === "hosted" ? "hostedView" : "pushView",
            _ = p === "hostedView" && u != null,
            f = _ && u ? u : c;
        return s.jsx(r("CometRouterRootContextFactory.react"), {
            pushViewIndex: n,
            renderType: o,
            routeInfo: a,
            children: s.jsx(r("CometRouterDispatcherContextFactory.react"), {
                from: _ ? "hostedView" : p,
                tracePolicy: d,
                url: m,
                children: s.jsx(r("CometRouterRefreshKeyContext").Provider, {
                    value: i != null ? i : null,
                    children: t(f)
                })
            })
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)