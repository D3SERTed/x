__d("CometAppViewStack.react", ["BaseDOMContainer.react", "BasePortalTargetContext", "BaseViewportMarginsContext", "CometPushView.react", "CometRouteRenderer.react", "CometRouterPushViewStackContext", "CometTransientDialogProvider.react", "ExecutionEnvironment", "getCometRouteScrollKey", "isRouteTransparent", "isTransparentPushView", "react", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["depth", "key"],
        s, u, c = u || (u = o("react")),
        d = u.useContext,
        m = {
            bottom: 0,
            left: 0,
            right: 0,
            top: 0
        };

    function p(t) {
        var n = t.baseView,
            o = t.numOpaquePushViewsOnTopBeforeHiding,
            a = o === void 0 ? 1 : o,
            i = t.topNavigationComponent,
            l = t.treatFullyOccludedViewsAsHiddenSubtreeContextHidden,
            u = l === void 0 ? !1 : l,
            p = t.useBodyAsPortalsContainer,
            _ = p === void 0 ? !1 : p,
            f = d(r("CometRouterPushViewStackContext")),
            g = r("useStable")(function() {
                return (s || (s = r("ExecutionEnvironment"))).canUseDOM ? document.createElement("div") : null
            }),
            h = 0,
            y = f != null && c.jsx(r("BaseViewportMarginsContext").Provider, {
                value: m,
                children: f.reduceRight(function(t, n, o) {
                    var l, s = n.depth,
                        d = n.key,
                        m = babelHelpers.objectWithoutPropertiesLoose(n, e),
                        p = m.route.tracePolicy,
                        _ = r("isRouteTransparent")(m.route),
                        f = m.navigationInteractionID,
                        g = m.route.useCloseButton === !0,
                        y = m.route.transparencyType === "transparent";
                    if ((l = m.mutableState) != null && l.isPurged != null && l.isPurged()) return t;
                    var C = h >= a;
                    return t.unshift(c.jsx(r("CometPushView.react"), {
                        background: _ ? "none" : "web-wash",
                        contextKey: r("getCometRouteScrollKey")(m),
                        forceTransparentOverlay: y,
                        hidden: C,
                        interactionDesc: f != null ? p : null,
                        interactionUUID: f,
                        isDialog: r("isTransparentPushView")(m.route),
                        isHiddenSubtreeContextHidden: u && h > 0,
                        label: m.route.label,
                        shouldUseCloseButton: g,
                        topNavigationComponent: i,
                        children: c.jsx(r("CometRouteRenderer.react"), {
                            pushViewIndex: o,
                            renderType: "pushView",
                            routeInfo: m
                        })
                    }, d)), _ || h++, t
                }, [])
            });
        return c.jsxs(c.Fragment, {
            children: [c.jsx(r("BasePortalTargetContext").Provider, {
                value: _ ? document.body : g,
                children: c.jsx(r("CometTransientDialogProvider.react"), {
                    children: n
                })
            }), !_ && c.jsx(r("BaseDOMContainer.react"), {
                node: g
            }), y]
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)