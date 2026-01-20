__d("MAWMessageSendReporter", ["FBLogger", "MAWMarkMessageSendAsFailedLSDB", "MAWReportSendMessageSuccessResult", "MAWSetupWorkerAuxStateForLogging", "MWLogSendToSentFailedError", "QPLUserFlow", "asyncToGeneratorRuntime", "getErrorSafe", "getSafeQplErrorMessage", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r, o) {
        return s.apply(this, arguments)
    }

    function s() {
        return s = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, a, i) {
            var l = n.qplEventType,
                s = n.qplInstanceKey;
            try {
                var c = yield t;
                if (c == null) return;
                if (c.success) c.value != null ? o("MAWReportSendMessageSuccessResult").reportSendMessageSuccessResultFn(c.value, i) : r("QPLUserFlow").addPoint(l, "no-op", {
                    instanceKey: s
                }), r("QPLUserFlow").endSuccess(l, {
                    instanceKey: s
                });
                else {
                    var d, m, p, _ = c.error.isRetriable === !0;
                    r("MWLogSendToSentFailedError")({
                        qplEventType: l,
                        qplInstanceKey: s
                    }, c.error.type, void 0, c.error.errorCode, c.error.applicationErrorCode), r("QPLUserFlow").endFailure(l, c.error.type, {
                        annotations: {
                            bool: {
                                isRetriable: (d = c.error.isRetriable) != null ? d : !1,
                                workerTerminatedPermanently: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.workerTerminatedPermanently
                            },
                            int: {
                                errorCode: (m = c.error.errorCode) != null ? m : 0
                            },
                            string: {
                                details: (p = c.error.details) != null ? p : ""
                            },
                            string_array: {
                                worker_restart_msgs: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.restartMessageTypes,
                                worker_restart_reasons: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.restartReasons
                            }
                        },
                        instanceKey: s
                    }), u(e, _, a)
                }
            } catch (t) {
                var f = r("getErrorSafe")(t);
                if (r("MWLogSendToSentFailedError")({
                        qplEventType: l,
                        qplInstanceKey: s
                    }, "runtime-failure", f), r("QPLUserFlow").endFailure(l, "runtime-failure", {
                        annotations: {
                            bool: {
                                workerTerminatedPermanently: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.workerTerminatedPermanently
                            },
                            string: {
                                errorDescription: o("getSafeQplErrorMessage").getSafeQPLErrorMessage(f)
                            },
                            string_array: {
                                worker_restart_msgs: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.restartMessageTypes,
                                worker_restart_reasons: o("MAWSetupWorkerAuxStateForLogging").WorkerLifeCycleState.restartReasons
                            }
                        },
                        instanceKey: s
                    }), u(e, !1, a, f), r("FBLogger")("messenger_web").catching(f).mustfix("MAWMessageSendReporter"), typeof f == "object") {
                    var g = String(f == null ? void 0 : f.message),
                        h = String(f == null ? void 0 : f.messageParams),
                        y = String(f == null ? void 0 : f.stack);
                    r("FBLogger")("messenger_web").mustfix("Failed to send, e: %s. error params: %s. call stack: %s", g, h, y)
                }
            }
        }), s.apply(this, arguments)
    }

    function u(e, t, n, a) {
        if (e != null) {
            var i = e.chatJid,
                l = e.externalId;
            r("promiseDone")(o("MAWMarkMessageSendAsFailedLSDB").markMessageSendAsFailed(l, i, o("getSafeQplErrorMessage").getSafeQPLErrorMessage(a), n, t))
        }
    }
    l.MAWMessageSendReporter = e
}), 98)