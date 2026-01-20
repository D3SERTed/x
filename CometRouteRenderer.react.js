__d("CometRouteRenderer.react", ["CometRouteActorProvider.react", "CometRouteContextFactory.react", "CometRouteRootRenderer.react", "CometScrollAnchorContext", "isTransparentPushView", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo;

    function c(e) {
        var t, n = e.children,
            o = e.pushViewIndex,
            a = e.renderType,
            i = e.routeInfo,
            l = i.route,
            c = l.params,
            d = (t = c == null ? void 0 : c.reply_comment_id) != null ? t : c == null ? void 0 : c.comment_id,
            m = u(function() {
                return typeof d == "string" ? {
                    key: "ufi-comment",
                    value: d
                } : null
            }, [d]);
        return s.jsx(r("CometRouteContextFactory.react"), {
            pushViewIndex: o,
            renderType: a,
            routeInfo: i,
            children: function(t) {
                return s.jsx(r("CometScrollAnchorContext").Provider, {
                    value: m,
                    children: s.jsx(r("CometRouteActorProvider.react"), {
                        route: l,
                        children: s.jsx(r("CometRouteRootRenderer.react"), babelHelpers.extends({
                            entryPointContainer: i.entryPointContainer,
                            isDialog: r("isTransparentPushView")(i.route),
                            loadingLayoutType: i.route.loadingLayoutType
                        }, t, {
                            children: n
                        }))
                    })
                })
            }
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)