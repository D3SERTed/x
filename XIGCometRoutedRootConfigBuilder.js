__d("XIGCometRoutedRootConfigBuilder", ["CometRootConfigBuilder", "MultipleTabsLogger", "PolarisInitClient", "PolarisInitClientAndServer", "XIGRoutedBuildRoot", "cr:7341", "gkx", "initCometPlatformWebPage", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("CometRootDeferredShared").__setRef("XIGCometRoutedRootConfigBuilder");
    n("cr:7341") == null || n("cr:7341").init({
        name: "ig_web"
    }, function() {});
    var s = !1,
        u = (function(t) {
            function n(e) {
                var n;
                return n = t.call(this) || this, n.serviceWorkerUri = e.service_worker_uri, n.pwaShareServiceWorkerUri = e.pwa_share_service_worker_uri, n
            }
            babelHelpers.inheritsLoose(n, t);
            var a = n.prototype;
            return a.buildRootConfig = function() {
                var t = this.serviceWorkerUri,
                    n = this.pwaShareServiceWorkerUri,
                    a = !0,
                    i = {
                        qplPointFilterRegex: /^((server_)?adp_|Relay_)(?!LSPlatformGraphQLLightspeedRequestForIGDQueryRelayPreloader)/
                    };
                return {
                    DeferredRoot: e,
                    buildRootComponent: function(n, r) {
                        return o("XIGRoutedBuildRoot").buildRootComponent(n, r, t, a)
                    },
                    initClient: function(i) {
                        var e = i.client_id,
                            l = i.initialRoute,
                            s = i.timeSpentMetadata,
                            u = i.traceAPI;
                        o("PolarisInitClient").initClient(u, l, t, n), r("initCometPlatformWebPage")(e, {
                            disableTimeSpentLogging: a,
                            productAttribution: {},
                            timeSpentMetadata: s,
                            timeSpentRoute: {
                                tracePolicy: l.tracePolicy,
                                url: window.location.href
                            }
                        }), o("MultipleTabsLogger").init()
                    },
                    initClientAndServer: o("PolarisInitClientAndServer").initClientAndServer,
                    initDarkMode: null,
                    initialLoadTraceConfig: i,
                    removeSplashScreen: function(t) {
                        s || (s = !0, t())
                    },
                    strictModeEnabled: r("gkx")("12453")
                }
            }, n
        })(r("CometRootConfigBuilder"));
    l.default = u
}), 98)