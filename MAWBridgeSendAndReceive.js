__d("MAWBridgeSendAndReceive", ["MAWBridge", "MAWBridgeLoggingUtils", "MAWTimedBridge", "MAWWorkerEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r) {
        var a = o("MAWBridgeLoggingUtils").getBridgeEventInstanceKey(t),
            i = (r == null ? void 0 : r.isLoggingDisabled) !== !0,
            l = o("MAWTimedBridge").bridgeTimeout(function() {
                return i && o("MAWBridgeLoggingUtils").routeStart("sendAndReceive", e, t, a), o("MAWBridge").getBridge().sendAndReceive(e, t, n, r == null ? void 0 : r.isLoggingDisabled, {
                    onAck: function(n) {
                        i && o("MAWWorkerEvent").logAck(a, t, n)
                    },
                    onSend: function(n) {
                        var e = n.queueMsgs,
                            r = n.queueSize;
                        i && (o("MAWWorkerEvent").logSend(a, t, "sendAndReceive"), o("MAWWorkerEvent").logAnnotations(a, {
                            int: {
                                bridgeSize: r
                            },
                            string_array: {
                                bridgeMsgs: e
                            }
                        }))
                    }
                }, {
                    bridgeQPLInstanceKey: a
                }).then(function(n) {
                    return i && o("MAWBridgeLoggingUtils").routeSuccess(e, t, a), n
                }).catch(function(n) {
                    throw i && o("MAWBridgeLoggingUtils").routeFail(e, t, n.message, a), n
                })
            }, e, t, a, r == null ? void 0 : r.timeoutMs);
        return l
    }
    l.sendAndReceive = e
}), 98)