__d("LSPlatformInstagramConfig", ["CurrentAppID", "IGDOverLSMqttChannel", "LSDatabaseSingleton", "LSDatascriptEvaluatorMaybeDeferred", "LSPlatformGraphQLLightspeedRequestForIGD", "LSPlatformMessengerSyncParams", "LSPlatformMqttRealtimeTransport", "LSSuspense", "LSVersion", "Promise", "getMWLSRegion"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = o("CurrentAppID").getAppID(),
        d = r("getMWLSRegion")(),
        m = c == null ? "1217981644879628" : c;

    function p() {
        return (u || (u = o("LSDatabaseSingleton"))).LSDatabaseSingleton
    }

    function _(e, t) {
        return r("LSPlatformMqttRealtimeTransport")(r("LSVersion"), t, {
            getInstance: o("IGDOverLSMqttChannel").getInstance,
            shutdownAndClear: o("IGDOverLSMqttChannel").shutdownAndClear
        })
    }

    function f() {
        return r("LSDatascriptEvaluatorMaybeDeferred")()
    }
    var g = {
            appId: m,
            executeGraphQLLightSpeedRequest: r("LSPlatformGraphQLLightspeedRequestForIGD"),
            getDb: p,
            getEval: f,
            platformName: "Instagram",
            realtimeUnderylingTransport: function() {
                return (s || (s = n("Promise"))).resolve(_)
            },
            region: d,
            schemaVersion: r("LSVersion"),
            sendHardcodedInitSync: !0,
            syncParams: r("LSPlatformMessengerSyncParams")
        },
        h = (e || (e = r("LSSuspense"))).makeWithValue(g);
    l.configEagerlyLoaded = h
}), 98)