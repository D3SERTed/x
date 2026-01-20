__d("MAWTimedJob", ["FBLogger", "MAWBridgeLoggingUtils", "MAWMaybeWithTimeout", "MAWTimedBridge", "MAWUIJob", "MAWWaitForBackendSetup", "MAWWebWorkerSingleton", "MAWWorkerEvent", "getErrorSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        fireAndForget: function(t, n) {
            n === void 0 && (n = o("MAWTimedBridge").DEFAULT_MAW_BRIDGE_TIMEOUT_MS);
            var e = !1;
            return o("MAWMaybeWithTimeout").maybeWithTimeout(o("MAWWaitForBackendSetup").waitForBackendSetup(t.type).then(function() {
                return e = !0, o("MAWUIJob").UIJobStarters.fireAndForget(t)
            }), n, function() {
                return o("MAWWebWorkerSingleton").getWorkerHealthStatus().then(function(n) {
                    throw r("FBLogger")("maw_core_lla").mustfixThrow("Failed to ack execution of job %s in time. Backend setup: %s, workerHealthStatus: %s", t.type, e, n.tag)
                })
            }, t.type)
        },
        waitUntilCompleted: function(t, n) {
            n === void 0 && (n = o("MAWTimedBridge").DEFAULT_MAW_BRIDGE_TIMEOUT_MS);
            var e = !1,
                a = o("MAWBridgeLoggingUtils").getBridgeEventInstanceKey(t.type);
            return o("MAWMaybeWithTimeout").maybeWithTimeout(o("MAWWaitForBackendSetup").waitForBackendSetup(t.type).then(function() {
                return o("MAWWorkerEvent").logStart("waitUntilCompleted", t.type, a), e = !0, o("MAWUIJob").UIJobStarters.waitUntilCompleted(t, {
                    onAck: function(n) {
                        o("MAWWorkerEvent").logAck(a, t.type, n)
                    },
                    onSend: function(n) {
                        var e = n.queueMsgs,
                            r = n.queueSize;
                        o("MAWWorkerEvent").logSend(a, t.type, "waitUntilCompleted"), o("MAWWorkerEvent").logAnnotations(a, {
                            int: {
                                bridgeSize: r
                            },
                            string_array: {
                                bridgeMsgs: e
                            }
                        })
                    }
                }, {
                    bridgeQPLInstanceKey: a
                }).then(function(e) {
                    return o("MAWWorkerEvent").logSuccess(a), e
                }, function(e) {
                    var t = r("getErrorSafe")(e);
                    throw o("MAWWorkerEvent").logFailure(a, t.message), t
                })
            }), n, function() {
                return o("MAWWebWorkerSingleton").getWorkerHealthStatus().then(function(n) {
                    throw o("MAWWorkerEvent").logTimeoutFailure(a, "Failed to complete execution of job", n), r("FBLogger")("maw_core_lla").mustfixThrow("Failed to complete execution of job %s in time. Backend setup: %s, workerHealthStatus: %s", t.type, e, n.tag)
                })
            }, t.type)
        },
        waitUntilPersisted: function(t, n) {
            n === void 0 && (n = o("MAWTimedBridge").DEFAULT_MAW_BRIDGE_TIMEOUT_MS);
            var e = !1,
                a = o("MAWBridgeLoggingUtils").getBridgeEventInstanceKey(t.type);
            return o("MAWMaybeWithTimeout").maybeWithTimeout(o("MAWWaitForBackendSetup").waitForBackendSetup(t.type).then(function() {
                return e = !0, o("MAWWorkerEvent").logStart("waitUntilPersisted", t.type, a), o("MAWUIJob").UIJobStarters.waitUntilPersisted(t, {
                    onAck: function(n) {
                        o("MAWWorkerEvent").logAck(a, t.type, n)
                    },
                    onSend: function(n) {
                        var e = n.queueMsgs,
                            r = n.queueSize;
                        o("MAWWorkerEvent").logSend(a, t.type, "waitUntilPersisted"), o("MAWWorkerEvent").logAnnotations(a, {
                            int: {
                                bridgeSize: r
                            },
                            string_array: {
                                bridgeMsgs: e
                            }
                        })
                    }
                }, {
                    bridgeQPLInstanceKey: a
                }).then(function(e) {
                    return o("MAWWorkerEvent").logSuccess(a), e
                }, function(e) {
                    var t = r("getErrorSafe")(e);
                    throw o("MAWWorkerEvent").logFailure(a, t.message), t
                })
            }), n, function() {
                return o("MAWWebWorkerSingleton").getWorkerHealthStatus().then(function(n) {
                    throw o("MAWWorkerEvent").logTimeoutFailure(a, "Failed to persist execution of job", n), r("FBLogger")("maw_core_lla").mustfixThrow("Failed to persist execution of job %s in time. Backend setup: %s, workerHealthStatus: %s", t.type, e, n.tag)
                })
            }, t.type)
        }
    };
    l.TimedUIJobStarters = e
}), 98)