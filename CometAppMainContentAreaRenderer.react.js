__d("CometAppMainContentAreaRenderer.react", ["CometMainContentWrapper.react", "CometMainRoutes.react", "CometRouterPushViewStackContext", "CometVisualCompletion", "FBLogger", "isRouteTransparent", "react", "useCometIsMainRouteMaintained", "useCometMainRouteScrollKey", "useCometRouterState"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo,
        m = {
            contentContainer: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                minHeight: "x1t2pt76",
                position: "x1n2onr6",
                zIndex: "x1ja2u2z",
                $$css: !0
            },
            contentContainerHidden: {
                display: "x1s85apg",
                $$css: !0
            },
            contentContainerWithNegativeMarginBottom: {
                marginBottom: "x10cihs4",
                $$css: !0
            }
        };

    function p(e) {
        var t, n = e.disableNavigationScrollReset,
            o = n === void 0 ? !1 : n,
            a = e.disableNegativeMarginBottom,
            i = a === void 0 ? !1 : a,
            l = e.disableScrollResetForSSRHydration,
            u = l === void 0 ? !1 : l,
            p = e.headerHeight,
            _ = e.numOpaquePushViewsOnTopBeforeHiding,
            f = _ === void 0 ? 1 : _,
            g = e.scrollKeyPrefix,
            h = g === void 0 ? null : g,
            y = e.shouldRenderContextualLayerAnchor,
            C = y === void 0 ? !0 : y,
            b = e.shouldRenderTopNav,
            v = b === void 0 ? !0 : b,
            S = e.shouldUseDvhMinHeight,
            R = S === void 0 ? !1 : S,
            L = e.showPreviousMainTabView,
            E = L === void 0 ? !1 : L,
            k = e.treatFullyOccludedViewsAsHiddenSubtreeContextHidden,
            I = k === void 0 ? !1 : k,
            T = e.xstyle,
            D = r("useCometRouterState")(),
            x = c(r("CometRouterPushViewStackContext"));
        if (D == null) throw r("FBLogger")("comet_infra").mustfixThrow("Attempting to render tab bar without a router state (provided by the CometRouterStateProvider/CometRouterStateContext).");
        var $ = (t = x == null ? void 0 : x.filter(function(e) {
                var t;
                return !r("isRouteTransparent")(e.route) && !((t = e.mutableState) != null && t.isPurged != null && t.isPurged())
            }).length) != null ? t : 0,
            P = x != null && $ >= f,
            N = d(function() {
                return function(e, t) {
                    r("CometVisualCompletion").setInitialScrollY(t)
                }
            }, []),
            M = r("useCometMainRouteScrollKey")();
        h != null && (M = h + "|" + M);
        var w = r("useCometIsMainRouteMaintained")();
        return s.jsx(r("CometMainContentWrapper.react"), {
            contextKey: M,
            detachedDefaultValue: x == null ? void 0 : x.some(function(e) {
                return e.route.backgroundRouteConfig != null
            }),
            disableNavigationScrollReset: o,
            disableScrollResetForSSRHydration: u,
            headerHeight: p,
            hiddenWhenDetached: P,
            isHiddenSubtreeContextHidden: I && $ > 0,
            maintainScrollForContext: !D.hosted && w === !0,
            onInitialScroll: N,
            shouldRenderContextualLayerAnchor: C,
            shouldRenderTopNav: v,
            shouldUseDvhMinHeight: R,
            children: s.jsx(r("CometMainRoutes.react"), {
                contentXStyleProvider: function(t) {
                    var e = t.isHidden;
                    return [m.contentContainer, !i && m.contentContainerWithNegativeMarginBottom, e && m.contentContainerHidden, T]
                }
            })
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)