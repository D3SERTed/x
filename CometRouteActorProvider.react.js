__d("CometRouteActorProvider.react", ["Actor", "BaseActorProvider", "CometDOMOnlyBoundary.react", "CometErrorBoundary.react", "CometPlaceholder.react", "CometRouterUIComponentContext", "getCometEntityKey", "getCometRouteActor", "getCometRouteKey", "react", "useRouteReferrer"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = e == null ? void 0 : e.entity_type,
            n = e == null ? void 0 : e.entity_id;
        return t != null && n != null ? t + ":" + n : null
    }

    function d(e) {
        var t = e.children,
            n = e.route,
            a = u(r("CometRouterUIComponentContext")),
            l = a.RouteActorToaster,
            d = o("Actor").useActor(),
            m = d[0],
            p = r("useRouteReferrer")(),
            _ = r("getCometEntityKey")(n),
            f = c(_),
            g = f != null ? f : r("getCometRouteKey")(n),
            h = r("getCometRouteActor")(n, p == null ? void 0 : p.actorID),
            y = h != null ? h : m,
            C = n.actorEnvironmentKey;
        return s.jsxs(o("BaseActorProvider").BaseActorProvider, {
            actorEnvironmentKey_DO_NOT_USE_UNLESS_YOU_KNOW_WHAT_YOU_ARE_DOING: C,
            initialActorID: y,
            scope: g,
            children: [t, l != null && s.jsx(r("CometDOMOnlyBoundary.react"), {
                children: s.jsx(r("CometErrorBoundary.react"), {
                    children: s.jsx(r("CometPlaceholder.react"), {
                        fallback: null,
                        name: i.id,
                        children: s.jsx(l, {})
                    })
                })
            })]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)