__d("CometRouteRootRenderer.react", ["BootloaderResource", "CometRouteParams", "CometRouteRootWrapper.react", "CometRouterFocusRegion.react", "react", "react-relay/relay-hooks/LazyLoadEntryPointContainer_DEPRECATED.react", "useCometRelayEntrypointContextualEnvironmentProvider", "useCometRouteTimeSpentMetaData", "useRoutePassthroughProps", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useMemo;

    function m(e) {
        var t = e.children,
            n = e.entryPointContainer,
            a = e.isDialog,
            i = e.loadingLayoutType,
            l = e.routeProps,
            u = e.entryPoint,
            m = e.resource,
            p = r("useStable")(function() {
                return Symbol()
            }),
            _ = r("useCometRelayEntrypointContextualEnvironmentProvider")(),
            f = o("CometRouteParams").useRouteParams(),
            g = r("useRoutePassthroughProps")(),
            h = r("useCometRouteTimeSpentMetaData")(),
            y = d(function() {
                return {
                    passthroughProps: g,
                    routeParams: f,
                    routeProps: l,
                    timeSpentMetaData: h
                }
            }, [g, f, l, h]);
        c(function() {
            return n == null || n.lock(p),
                function() {
                    return n == null ? void 0 : n.unlock(p)
                }
        }, [p, n]);
        var C = d(function() {
            return {
                children: t,
                routeParams: f,
                routeProps: l,
                timeSpentMetaData: h
            }
        }, [t, f, l, h]);
        return d(function() {
            if (n != null) return n.readOrSuspend().render(C);
            if (u) {
                var e = o("BootloaderResource").read(u);
                return s.jsx(r("react-relay/relay-hooks/LazyLoadEntryPointContainer_DEPRECATED.react"), {
                    entryPoint: e,
                    entryPointParams: y,
                    environmentProvider: _,
                    props: C
                })
            } else {
                var a = o("BootloaderResource").read(m);
                return s.jsx(a, {
                    children: t,
                    routeProps: l
                })
            }
        }, [t, C, u, n, y, _, m, l])
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e) {
        return s.jsx(r("CometRouteRootWrapper.react"), {
            isDialog: e.isDialog,
            loadingLayoutType: e.loadingLayoutType,
            routerFocusRegionFallback: r("CometRouterFocusRegion.react"),
            children: s.jsx(m, babelHelpers.extends({}, e, {
                routeProps: e.props
            }))
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";
    var _ = s.memo(p);
    l.default = _
}), 98)