__d("CometPlatformRouterRootClientRenderer", ["CometBlendedInitialLoadTraceLog", "CometNavigationTracing", "CometPlatformBaseClientRootRenderer", "ExecutionEnvironment", "getInstanceIdentifierFromRoute", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t) {
        var n = t.additionalRoots,
            a = t.backgroundRouteInfo,
            i = t.client_id,
            l = t.config,
            s = t.expectedPreloaders,
            u = t.initialRouteInfo,
            c = t.qplEvents,
            d = t.rootElementID,
            m = t.ssrEnabled;
        if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
            var p = l.buildRootComponent,
                _ = l.clientQPLEvent,
                f = l.initClient,
                g = l.initialLoadTraceConfig,
                h = u.route,
                y = u.timeSpentMetaData,
                C = r("uuidv4")(),
                b = r("getInstanceIdentifierFromRoute")(h);
            o("CometNavigationTracing").traceInitialLoad(C, i, h.tracePolicy, b, function(e) {
                r("CometBlendedInitialLoadTraceLog").logInitialLoadStart(h.tracePolicy), o("CometPlatformBaseClientRootRenderer").initClientRender({
                    additionalRoots: n,
                    buildRootComponent: function() {
                        var e, t;
                        return p({
                            initialBackgroundRoute: a == null ? void 0 : a.route,
                            initialBackgroundTimeSpentMetadata: a == null ? void 0 : a.timeSpentMetaData,
                            initialRootRoute: h,
                            initialTimeSpentMetadata: y,
                            interactionQPLEvent: (e = c == null ? void 0 : c.interaction) != null ? e : void 0,
                            navigationQPLEvent: (t = c == null ? void 0 : c.navigation) != null ? t : void 0
                        }, C)
                    },
                    config: l,
                    expectedPreloaders: s,
                    initClient: function() {
                        return f({
                            client_id: i,
                            initialRoute: h,
                            rootElementID: d,
                            timeSpentMetadata: y,
                            traceAPI: e
                        })
                    },
                    rootElementID: d,
                    ssrEnabled: m != null ? m : !0,
                    traceAPI: e
                }), e.onLog(function(e, t) {
                    r("CometBlendedInitialLoadTraceLog").log("main", t)
                }), e.onVcMetricsComplete(function(t, n) {
                    r("CometBlendedInitialLoadTraceLog").logVc("main", e.getInstanceKey(), t, n)
                })
            }, _ != null ? _ : c == null ? void 0 : c.initial_load, g, l.VCConfigOverride, h.canonicalRouteName)
        }
    }
    l.initRoute = s
}), 98)