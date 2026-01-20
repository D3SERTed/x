__d("CometPlatformRootClient", ["CometPlatformRouterRootClientRenderer", "CometRootConfigBuilder", "FBLogger", "InteractionTracingMetrics", "Promise", "getErrorSafe", "promiseDone", "setTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["routeResolver"],
        s = ["initialRouteInfo"],
        u = ["ConfigOrBuilder"],
        c, d, m;

    function p(e, t, n) {
        var o = e.ConfigOrBuilder instanceof r("CometRootConfigBuilder") ? e.ConfigOrBuilder.buildRootConfig() : e.ConfigOrBuilder,
            a = window.location.pathname;
        r("promiseDone")(t(a, o).then(function(t) {
            var a;
            if ((t == null ? void 0 : t.route.type) !== "valid_route") throw r("FBLogger")("comet_platform_root_client").mustfixThrow("Comet Initialization: Failed to fetch a valid initial JS Route");
            return n(t == null || (a = t.route.backgroundRouteConfig) == null ? void 0 : a.defaultBackgroundUrl, o).then(function(n) {
                return babelHelpers.extends({}, e, {
                    backgroundRouteInfo: n,
                    initialRouteInfo: t
                })
            }).catch(function(n) {
                return babelHelpers.extends({}, e, {
                    initialRouteInfo: t
                })
            })
        }).then(function(e) {
            return y(e)
        }))
    }

    function _(e, t) {
        var r;
        return e == null || t.CometRouterStore == null ? (c || (c = n("Promise"))).resolve(null) : (r = t.CometRouterStore) == null ? void 0 : r.fetchForNavigation(e).then(function(e) {
            return (e == null ? void 0 : e.route.type) !== "valid_route" ? null : {
                route: e.route,
                timeSpentMetaData: e.backgroundInitialTimeSpentMetaData
            }
        })
    }

    function f(e) {
        return p(e, function(e, t) {
            var r;
            return ((r = t.CometRouterStore) == null ? void 0 : r.fetchForNavigation) == null ? (c || (c = n("Promise"))).resolve(null) : t.CometRouterStore.fetchForNavigation(e).then(function(e) {
                return (e == null ? void 0 : e.route.type) !== "valid_route" ? null : {
                    route: e.route,
                    timeSpentMetaData: e.initialTimeSpentMetaData
                }
            })
        }, _)
    }

    function g(t) {
        var r = t.routeResolver,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return p(o, function(e, t) {
            return t.routeResolverRunner == null ? (c || (c = n("Promise"))).resolve(null) : t.routeResolverRunner(r, e).then(function(e) {
                return (e == null ? void 0 : e.type) !== "route_definition" ? null : {
                    route: e.getRoute(),
                    timeSpentMetaData: null
                }
            })
        }, _)
    }

    function h(e) {
        var t = e.initialRouteInfo,
            r = babelHelpers.objectWithoutPropertiesLoose(e, s);
        return p(r, function(e, r) {
            return (c || (c = n("Promise"))).resolve(t)
        }, _)
    }

    function y(e) {
        var t = e.ConfigOrBuilder,
            n = babelHelpers.objectWithoutPropertiesLoose(e, u);
        if (d != null) {
            r("FBLogger")("comet_platform_root_client", "multiple_init").mustfix("Multiple calls to CometPlatformRootClient.init are not supported.");
            return
        }
        d = t instanceof r("CometRootConfigBuilder") ? t.buildRootConfig() : t, o("CometPlatformRouterRootClientRenderer").initRoute(babelHelpers.extends({
            config: d
        }, n)), r("setTimeout")(function() {
            b()
        })
    }

    function C(e) {
        if (m != null) {
            r("FBLogger")("comet_platform_root_client", "multiple_init_deferred").mustfix("Multiple calls to CometPlatformRootClient.setInitDeferredPayload are not supported.");
            return
        }
        m = e, v("setInitDeferredPayload"), b()
    }

    function b() {
        if (!(m == null || d == null)) {
            var e = d,
                t = e.DeferredRoot,
                n = m;
            t.onReady(function(e) {
                v("initDeferred_execute"), e.initDeferred(n)
            })
        }
    }

    function v(e) {
        try {
            r("InteractionTracingMetrics").currentInteractionLogger().forEach(function(t) {
                r("InteractionTracingMetrics").addMarkerPoint(t.traceId, e, "AppTiming")
            })
        } catch (n) {
            var t = r("getErrorSafe")(n);
            r("FBLogger")("comet_platform_root_client", "apptiming_log_failure").catching(t).mustfix("Failed to add marker point %s", e)
        }
    }
    l.initializeWithoutRoute = f, l.initializeWithRouteResolver = g, l.initializeWithoutBackgroundRoute = h, l.initialize = y, l.setInitDeferredPayload = C
}), 98)