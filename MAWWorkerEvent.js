__d("MAWWorkerEvent", ["FBLogger", "MAWMIC", "MAWReliabilityMonitor", "MAWSetupWorkerAuxStateForLogging", "MAWTrackPendingOccamadilloThreads", "MAWWaitForBackendSetup", "MultipleTabsLogger", "QPLUserFlow", "getErrorSafe", "pageID", "performanceNow", "promiseDone", "qpl", "requireDeferred", "shouldUseMAWSharedWorker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("requireDeferred")("MAWBridgeObserver").__setRef("MAWWorkerEvent"),
        u = r("requireDeferred")("MAWWebWorkerSingleton").__setRef("MAWWorkerEvent"),
        c = new Set,
        d = new Set(["addEbUploadTrackingWorkerQPL", "addMediaDownloadQpl", "searchGetFTSRestoreSessionId", "none"]),
        m = new Set(["bulkMaybeCreateOrUpdateThread", "createOrUpdateThread"]),
        p = new Map,
        _ = function(t) {
            switch (t) {
                case "sendAndReceive":
                    return 1e4;
                case "fireAndForget":
                    return 4e3;
                case "waitUntilCompleted":
                    return 1e4;
                case "waitUntilPersisted":
                    return 1e4;
                default:
                    return 1e4
            }
        },
        f = function(n, o, a) {
            var t = window.setTimeout(function() {
                E(n, "ack_timeout"), r("promiseDone")(s.load().then(function(t) {
                    t.notifyUnackedEvent({
                        route: o,
                        timestamp: (e || (e = r("performanceNow")))()
                    })
                }))
            }, _(a));
            return p.set(n, t), t
        },
        g = function(t) {
            var e = p.get(t);
            e != null && (window.clearTimeout(e), r("promiseDone")(s.load().then(function(e) {
                e.resetUnackedMessages()
            })), p.delete(t))
        };

    function h(e, t, n) {
        c.has(n) || d.has(t) || (c.add(n), r("QPLUserFlow").start(r("qpl")._(1056842055, "807"), {
            annotations: {
                bool: {
                    duringMIC: o("MAWMIC").duringMIC(),
                    useSharedWorker: o("shouldUseMAWSharedWorker").shouldUseMAWSharedWorker(),
                    workerTerminatedPermanently: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.workerTerminatedPermanently
                },
                int: {
                    key: n
                },
                string: {
                    callType: e,
                    event: t,
                    pageID: r("pageID"),
                    workerHeartbeatsOnStart: o("MAWSetupWorkerAuxStateForLogging").getHeartbeatHistoryAsString(),
                    workerID: o("MAWWaitForBackendSetup").getCurrentWorkerID()
                },
                string_array: {
                    worker_restart_msgs: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.restartMessageTypes,
                    worker_restart_reasons: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.restartReasons
                }
            },
            instanceKey: n
        }), o("MultipleTabsLogger").hasMultipleTabs().then(function(e) {
            r("QPLUserFlow").addAnnotations(r("qpl")._(1056842055, "807"), {
                bool: {
                    isMultiTabs: e
                }
            }, {
                instanceKey: n
            })
        }), u.load().then(function(e) {
            return e.getWorkerHealthStatus().then(function(e) {
                r("QPLUserFlow").addAnnotations(r("qpl")._(1056842055, "807"), {
                    string: {
                        workerHealthStatusOnStart: e.tag
                    }
                })
            })
        }))
    }

    function y(e) {
        c.has(e) && (c.delete(e), r("QPLUserFlow").endSuccess(r("qpl")._(1056842055, "807"), {
            instanceKey: e
        }))
    }

    function C(e, t) {
        c.has(e) && (c.delete(e), r("QPLUserFlow").endFailure(r("qpl")._(1056842055, "807"), "fail", {
            annotations: {
                bool: {
                    workerTerminatedPermanently: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.workerTerminatedPermanently
                },
                string: {
                    error: t
                },
                string_array: {
                    worker_restart_msgs: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.restartMessageTypes,
                    worker_restart_reasons: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.restartReasons
                }
            },
            instanceKey: e
        }))
    }

    function b(e, t, n) {
        c.has(e) && (c.delete(e), r("QPLUserFlow").endFailure(r("qpl")._(1056842055, "807"), "timeout", {
            annotations: {
                bool: {
                    workerTerminatedPermanently: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.workerTerminatedPermanently
                },
                string: {
                    error: t,
                    workerHealthStatus: n.tag
                },
                string_array: {
                    worker_restart_msgs: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.restartMessageTypes,
                    worker_restart_reasons: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.restartReasons
                }
            },
            instanceKey: e
        }))
    }

    function v(e, t) {
        c.has(e) && r("QPLUserFlow").addAnnotations(r("qpl")._(1056842055, "807"), t, {
            instanceKey: e
        })
    }

    function S(e, t) {
        if (c.has(e)) try {
            if (Array.isArray(t)) {
                var n, a = t.every(function(e) {
                        return typeof e == "object" && e != null && "state" in e && e.state === o("MAWReliabilityMonitor").HealthReportState.OK.valueOf()
                    }),
                    i = t.reduce(function(e, t) {
                        return typeof t == "object" && t != null && "state" in t && "identifier" in t && "reason" in t && t.state !== o("MAWReliabilityMonitor").HealthReportState.OK.valueOf() && typeof t.state == "string" && typeof t.reason == "string" && typeof t.identifier == "string" && e.push([t.identifier, t.state, t.reason].join(":")), e
                    }, []);
                v(e, {
                    bool: {
                        workerHealthStatus: a
                    },
                    string: {
                        error: (n = i[0]) != null ? n : void 0
                    },
                    string_array: {
                        errors: i
                    }
                })
            }
        } catch (e) {
            return r("FBLogger")("messenger_web").catching(r("getErrorSafe")(e)).mustfix("Failed to log ack result annotations"), !1
        }
    }

    function R(e, t, n) {
        if (typeof n == "object" && typeof(n == null ? void 0 : n.timestamp) == "number") {
            var r = n.payload;
            g(e), E(e, "ack"), S(e, r), m.has(t) && o("MAWTrackPendingOccamadilloThreads").markBridgeCallAcked()
        }
    }

    function L(e, t, n) {
        d.has(t) || f(e, t, n), E(e, "send")
    }

    function E(e, t, n) {
        c.has(e) && r("QPLUserFlow").addPoint(r("qpl")._(1056842055, "807"), t, {
            instanceKey: e,
            timestamp: n
        })
    }
    l.getUnackedEventTimeout = _, l.logStart = h, l.logSuccess = y, l.logFailure = C, l.logTimeoutFailure = b, l.logAnnotations = v, l.logAck = R, l.logSend = L
}), 98)