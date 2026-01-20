__d("CometRouteRootWrapper.react", ["CometBackupPlaceholder.react", "CometErrorBoundary.react", "CometPlaceholder.react", "CometRouteRenderType", "CometRouterUIComponentContext", "CometTransientDialogProvider.react", "deferredLoadComponent", "react", "useCometRouterDispatcher"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = e.MainRouteErrorRoot,
            n = e.PushViewErrorRoot,
            a = t != null ? r("deferredLoadComponent")(t) : null,
            l = o("CometRouteRenderType").useIsPushView(),
            u = r("useCometRouterDispatcher")();
        return l && n != null ? s.jsx(n, {
            onClose: function() {
                return u == null ? void 0 : u.popPushView()
            }
        }) : a != null && s.jsx(r("CometPlaceholder.react"), {
            fallback: null,
            name: i.id,
            children: s.jsx(a, {})
        })
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e) {
        var t, n = e.LoadingLayoutComponent,
            o = e.children,
            a = e.isDialog,
            l = e.loadingLayoutType,
            d = e.routerFocusRegionFallback,
            m = e.shouldWrapWithTransientDialogProvider,
            p = m === void 0 ? !0 : m,
            _ = u(r("CometRouterUIComponentContext")),
            f = _.DialogErrorRoot,
            g = _.ErrorRoot,
            h = _.LoadingStates,
            y = _.PushViewErrorRoot,
            C = _.RootWrapper,
            b = _.RouterFocusRegion,
            v = b != null ? b : d,
            S = n != null ? n : l && (t = h == null ? void 0 : h[l]) != null ? t : null,
            R = a && f != null ? s.jsx(f, {}) : y != null || g != null ? s.jsx(c, {
                MainRouteErrorRoot: g,
                PushViewErrorRoot: y
            }) : null,
            L = s.jsx(s.Fragment, {
                children: o
            });
        return v && (L = s.jsx(v, {
            children: L
        })), L = S ? s.jsx(r("CometPlaceholder.react"), {
            fallback: s.jsx(S, {}),
            name: i.id,
            children: L
        }) : s.jsx(r("CometBackupPlaceholder.react"), {
            fallback: null,
            children: L
        }), p && (L = s.jsx(r("CometTransientDialogProvider.react"), {
            children: L
        })), R && (L = s.jsx(r("CometErrorBoundary.react"), {
            context: {
                project: "router_comet_root"
            },
            fallback: function() {
                return R
            },
            type: "error",
            children: L
        })), C && (L = s.jsx(C, {
            children: L
        })), L
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)