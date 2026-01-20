__d("MAWBridgeODSLogger", ["ExecutionEnvironment", "MAWODSProxy", "WAOdsEnums"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, n, a, i) {
        if (o("MAWODSProxy").odsBumpEntityKey({
                entity: o("WAOdsEnums").Entity.MAW_BRIDGE,
                key: (a ? "sendAndReceive" : "fireAndForget") + "." + t + "." + n + "." + ((e || (e = r("ExecutionEnvironment"))).isInWorker ? "worker" : "ui")
            }), i != null && typeof i == "object") {
            var l = i.event;
            if (l != null && typeof l == "object") {
                var s = l == null ? void 0 : l.i;
                s != null && o("MAWODSProxy").odsBumpEntityKey({
                    entity: o("WAOdsEnums").Entity.MAW_BRIDGE,
                    key: "qpl." + t + "." + n + "." + s + "." + ((e || (e = r("ExecutionEnvironment"))).isInWorker ? "worker" : "ui")
                })
            }
        }
    }
    l.logCrossWorkerPortalODS = s
}), 98)