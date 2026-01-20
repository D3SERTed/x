__d("CometRouterRootContextFactory.react", ["CometPassiveRouterRouteTracePolicyContext", "CometRoutePassthroughPropsContext", "CometRouteProductAttributionContext", "CometRouteReferrerContext", "CometRouterRenderTypeContext", "CometRouterRouteContext", "CometRouterRouteMutableStateContext", "CometRouterRouteTimeSpentMetaDataContext", "CometRouterRouteTracePolicyContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = u.useInsertionEffect,
        p = u.useMemo,
        _ = u.useRef;

    function f(e) {
        var t, n = e.children,
            o = e.pushViewIndex,
            a = e.renderType,
            i = e.routeInfo,
            l = d(r("CometRouterRouteTracePolicyContext")),
            u = (t = i.route.tracePolicy) != null ? t : l,
            f = _(u);
        m(function() {
            f.current = u
        }, [u]);
        var g = c(function() {
                return f.current
            }, []),
            h = p(function() {
                return {
                    pushViewIndex: o,
                    renderType: a
                }
            }, [o, a]);
        return s.jsx(r("CometRouterRenderTypeContext").Provider, {
            value: h,
            children: s.jsx(r("CometRouterRouteContext").Provider, {
                value: i.route,
                children: s.jsx(r("CometRoutePassthroughPropsContext").Provider, {
                    value: i.passthroughProps,
                    children: s.jsx(r("CometRouteProductAttributionContext").Provider, {
                        value: i.productAttribution,
                        children: s.jsx(r("CometRouteReferrerContext").Provider, {
                            value: i.referrer,
                            children: s.jsx(r("CometRouterRouteMutableStateContext").Provider, {
                                value: i.mutableState,
                                children: s.jsx(r("CometRouterRouteTimeSpentMetaDataContext").Provider, {
                                    value: i.timeSpentMetaData,
                                    children: s.jsx(r("CometRouterRouteTracePolicyContext").Provider, {
                                        value: u,
                                        children: s.jsx(r("CometPassiveRouterRouteTracePolicyContext").Provider, {
                                            value: g,
                                            children: n
                                        })
                                    })
                                })
                            })
                        })
                    })
                })
            })
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)