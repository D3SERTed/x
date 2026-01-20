__d("ZenonDGWStreamController", ["DGWStream", "EventEmitter", "Promise", "Random", "Run", "ZenonDGWLogger", "ZenonDGWMessageQueue", "ZenonDGWStreamGroupCoordinator", "ZenonDeviceId", "asyncToGeneratorRuntime", "justknobx", "promiseDone", "qex", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = r("justknobx")._("1942"),
        c = r("justknobx")._("5207"),
        d = r("justknobx")._("5208"),
        m = (e = r("qex")._("3872")) != null ? e : !1,
        p = null,
        _ = (function(e) {
            function t() {
                var t;
                return t = e.call(this) || this, t.$ZenonDGWStreamController$p_6 = o("Random").uint32(), t.$ZenonDGWStreamController$p_7 = "UNKNOWN", t.$ZenonDGWStreamController$p_8 = o("ZenonDGWLogger").RetryLogState.LOGGED_NONE, t.$ZenonDGWStreamController$p_9 = "Disconnected", t.$ZenonDGWStreamController$p_10 = u, t.$ZenonDGWStreamController$p_11 = !1, t.$ZenonDGWStreamController$p_5 = {
                    deviceId: o("ZenonDeviceId").getZenonDeviceId(),
                    loggingId: r("uuidv4")(),
                    serviceId: "rpsignaling"
                }, t.$ZenonDGWStreamController$p_1 = new(r("ZenonDGWStreamGroupCoordinator"))(function() {
                    r("promiseDone")(t.$ZenonDGWStreamController$p_19())
                }), o("Run").onBeforeUnload(function() {
                    t.$ZenonDGWStreamController$p_8 === o("ZenonDGWLogger").RetryLogState.LOGGED_RETRY && o("ZenonDGWLogger").logDGWFailedRetry()
                }), m && (t.$ZenonDGWStreamController$p_2 = new(r("ZenonDGWMessageQueue"))), t.$ZenonDGWStreamController$p_4 = {}, t
            }
            babelHelpers.inheritsLoose(t, e), t.getControllerInstance = function() {
                return p || (p = new t), p
            };
            var a = t.prototype;
            return a.setHeaders = function(t) {
                this.$ZenonDGWStreamController$p_4 = t
            }, a.setStreamOptions = function(t) {
                this.$ZenonDGWStreamController$p_5 = t
            }, a.setDGWConfig = function(t) {
                this.$ZenonDGWStreamController$p_18 = t, this.$ZenonDGWStreamController$p_1.setDGWConfig(t)
            }, a.setWindowContext = function(t) {
                this.$ZenonDGWStreamController$p_7 = t
            }, a.getStream = function() {
                return this.$ZenonDGWStreamController$p_3
            }, a.closeStream = function(t) {
                this.$ZenonDGWStreamController$p_3 != null && (this.$ZenonDGWStreamController$p_3.close(), this.$ZenonDGWStreamController$p_3 = null, o("ZenonDGWLogger").logDGWStreamClose(this.$ZenonDGWStreamController$p_7, t))
            }, a.$ZenonDGWStreamController$p_20 = function(t) {
                this.$ZenonDGWStreamController$p_9 = t, this.emit("connectionStateEvent", t)
            }, a.$ZenonDGWStreamController$p_21 = function() {
                var e = this,
                    t = {
                        onClose: function(n) {
                            e.$ZenonDGWStreamController$p_13 == null || e.$ZenonDGWStreamController$p_13(n), e.$ZenonDGWStreamController$p_3 = null
                        },
                        onDataReceived: function(n) {
                            e.$ZenonDGWStreamController$p_14 == null || e.$ZenonDGWStreamController$p_14(n)
                        },
                        onError: function(n) {
                            e.$ZenonDGWStreamController$p_15 == null || e.$ZenonDGWStreamController$p_15(n), o("ZenonDGWLogger").logDGWErrorToODS(n, e.$ZenonDGWStreamController$p_7), e.$ZenonDGWStreamController$p_19(n)
                        },
                        onServerHasFinishedSendingData: function(n) {
                            e.$ZenonDGWStreamController$p_17 == null || e.$ZenonDGWStreamController$p_17(n), o("ZenonDGWLogger").logDGWServerHasFinishedToODS(), e.$ZenonDGWStreamController$p_19()
                        },
                        onStreamMustDrain: function(n, r) {
                            e.$ZenonDGWStreamController$p_16 == null || e.$ZenonDGWStreamController$p_16(n, r), o("ZenonDGWLogger").logDGWStreamMustDrainToODS(r), e.$ZenonDGWStreamController$p_19()
                        }
                    };
                return t
            }, a.$ZenonDGWStreamController$p_19 = function(t) {
                return t != null && !o("DGWStream").isRetryableError(t) || this.$ZenonDGWStreamController$p_10 <= 0 ? (o("ZenonDGWLogger").logEvent({
                    error: String(t != null ? t : "drain"),
                    name: "dgwStreamCreationError"
                }, this.$ZenonDGWStreamController$p_6), this.$ZenonDGWStreamController$p_20("Disconnected"), this.$ZenonDGWStreamController$p_10 <= 0 && this.$ZenonDGWStreamController$p_8 === o("ZenonDGWLogger").RetryLogState.LOGGED_RETRY && (this.$ZenonDGWStreamController$p_8 = o("ZenonDGWLogger").RetryLogState.LOGGED_FAILURE, o("ZenonDGWLogger").logDGWFailedRetry(t)), (s || (s = n("Promise"))).resolve()) : (this.$ZenonDGWStreamController$p_8 === o("ZenonDGWLogger").RetryLogState.LOGGED_NONE && (this.$ZenonDGWStreamController$p_8 = o("ZenonDGWLogger").RetryLogState.LOGGED_RETRY, o("ZenonDGWLogger").logDGWRetryToODS()), this.$ZenonDGWStreamController$p_12 == null && (this.closeStream("reestablishing stream"), this.$ZenonDGWStreamController$p_1.killStreamGroup(), this.$ZenonDGWStreamController$p_10--), this.establishAndGetStream())
            }, a.restartStreamWithNewOptions = function(t) {
                return this.closeStream("restarting with new options"), this.$ZenonDGWStreamController$p_1.killStreamGroup(), this.$ZenonDGWStreamController$p_5 = t, this.establishAndGetStream()
            }, a.setOnCloseCallback = function(t) {
                this.$ZenonDGWStreamController$p_13 = t
            }, a.setOnDataReceivedCallback = function(t) {
                this.$ZenonDGWStreamController$p_14 = t
            }, a.setOnErrorCallback = function(t) {
                this.$ZenonDGWStreamController$p_15 = t
            }, a.setOnStreamMustDrainCallback = function(t) {
                this.$ZenonDGWStreamController$p_16 = t
            }, a.setOnServerHasFinishedSendingDataCallback = function(t) {
                this.$ZenonDGWStreamController$p_17 = t
            }, a.getConnectionState = function() {
                return this.$ZenonDGWStreamController$p_9
            }, a.send = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n) {
                    var r, a, i, l = {
                        data: t,
                        expiryTime: Date.now() + c,
                        messageId: e,
                        succeeded: !1,
                        timeoutInMs: n != null ? n : d
                    };
                    (r = this.$ZenonDGWStreamController$p_2) == null || r.enqueue(l);
                    var s = (a = yield(i = this.$ZenonDGWStreamController$p_3) == null ? void 0 : i.send(l.data, l.timeoutInMs)) != null ? a : !1;
                    if (!s) this.$ZenonDGWStreamController$p_19(o("DGWStream").StreamError.ACK_TIMEOUT);
                    else {
                        var u;
                        l.succeeded = !0, (u = this.$ZenonDGWStreamController$p_2) == null || u.dequeue(l.messageId)
                    }
                    return s
                });

                function t(t, n, r) {
                    return e.apply(this, arguments)
                }
                return t
            })(), a.establishAndGetStream = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    var e = this;
                    if (this.$ZenonDGWStreamController$p_3) return this.$ZenonDGWStreamController$p_3;
                    if (this.$ZenonDGWStreamController$p_12 != null) return yield this.$ZenonDGWStreamController$p_12;
                    var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                        try {
                            var t;
                            o("ZenonDGWLogger").logEvent({
                                dgwInfo: {
                                    deviceId: e.$ZenonDGWStreamController$p_5.deviceId,
                                    hasAuthToken: e.$ZenonDGWStreamController$p_5.authToken != null,
                                    loggingId: e.$ZenonDGWStreamController$p_5.loggingId,
                                    serviceId: e.$ZenonDGWStreamController$p_5.serviceId,
                                    windowContext: e.$ZenonDGWStreamController$p_7
                                },
                                headers: e.$ZenonDGWStreamController$p_4,
                                name: "dgwStreamCreationInitiated"
                            }, e.$ZenonDGWStreamController$p_6), e.$ZenonDGWStreamController$p_20("Connecting");
                            var n = yield e.$ZenonDGWStreamController$p_1.establishStream(e.$ZenonDGWStreamController$p_4, e.$ZenonDGWStreamController$p_21(), e.$ZenonDGWStreamController$p_5);
                            return o("ZenonDGWLogger").logEvent({
                                name: "dgwStreamCreationSuccess"
                            }, e.$ZenonDGWStreamController$p_6), e.$ZenonDGWStreamController$p_8 === o("ZenonDGWLogger").RetryLogState.LOGGED_RETRY && o("ZenonDGWLogger").logDGWSucceededRetry(), e.$ZenonDGWStreamController$p_12 = null, e.$ZenonDGWStreamController$p_10 = u, e.$ZenonDGWStreamController$p_8 = o("ZenonDGWLogger").RetryLogState.LOGGED_NONE, e.$ZenonDGWStreamController$p_20("Connected"), yield(t = e.$ZenonDGWStreamController$p_2) == null ? void 0 : t.sendAllWith(n), e.$ZenonDGWStreamController$p_3 = n, n
                        } catch (t) {
                            e.$ZenonDGWStreamController$p_12 = null;
                            var r = yield e.$ZenonDGWStreamController$p_19(o("DGWStream").StreamError.isValid(t) ? t : null);
                            if (r) return r;
                            throw t
                        }
                    })();
                    return this.$ZenonDGWStreamController$p_12 = t, t
                });

                function t() {
                    return e.apply(this, arguments)
                }
                return t
            })(), t
        })(r("EventEmitter"));
    l.default = _
}), 98)