__d("createRelayFBLocalEnvironment", ["RelayFBHandlerProvider", "RelayFBOperationLoader", "RelayFieldLogger", "RelayRuntime", "getRelayFBMissingFieldHandlers", "relayFBGetDataID", "resolveImmediate"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = n("RelayRuntime").Environment,
        l = n("RelayRuntime").RecordSource,
        s = n("RelayRuntime").Store,
        u = {
            execute: function(t) {
                throw new Error("RelayFBLocalEnvironment: Network requests are not allowed in the local environment, got: " + t.name)
            }
        };

    function c(t) {
        var r = t.handlerProvider,
            o = t.missingFieldHandlers,
            a = t.scheduler,
            i = t.store,
            c = t.configName,
            d = t.log,
            m = t.operationTracker,
            p = t.getDataID,
            _ = new e({
                configName: c != null ? c : "RelayFBLocalEnvironment",
                handlerProvider: r != null ? r : n("RelayFBHandlerProvider"),
                missingFieldHandlers: o != null ? o : n("getRelayFBMissingFieldHandlers")(),
                operationLoader: n("RelayFBOperationLoader"),
                scheduler: a,
                store: i != null ? i : new s(new l, {
                    getDataID: n("relayFBGetDataID"),
                    gcReleaseBufferSize: 10,
                    gcScheduler: n("resolveImmediate"),
                    operationLoader: n("RelayFBOperationLoader")
                }),
                network: u,
                operationTracker: m,
                log: d,
                getDataID: p != null ? p : n("relayFBGetDataID"),
                options: {
                    isLocal: !0
                },
                relayFieldLogger: n("RelayFieldLogger").create()
            });
        return _
    }
    a.exports = c
}), null)