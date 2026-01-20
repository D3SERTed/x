__d("DGWRequestStreamRef", ["CompactSerializerPolyfill", "DGWRequestStreamUtils", "DGWStream", "DGWStreamHandler", "InflightAmends", "Promise", "RequestStreamCloseReason", "RequestStreamCommonRequestStreamCommonTypes", "RequestStreamE2EClientLoggerEvent", "RequestStreamE2EClientLoggerMessageType", "RequestStreamE2ELogger", "RequestStreamE2ESampling", "RequestStreamSingleChannelSingleChannelRequestStreamSerializers", "RequestStreamSingleChannelSingleChannelRequestStreamTypes", "RequestStreamState", "RequestStreamTransport", "RtiWebRequestStreamClient", "StreamRetryState", "asyncToGeneratorRuntime", "err", "gkx", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = 4,
        d = 0,
        m = 1e3,
        p = 2,
        _ = r("gkx")("20915") ? 3e4 : 5e3,
        f = "dgw_stream_send_ack_failure",
        g = (e = r("qex")._("2097")) != null ? e : !1,
        h = (s = r("qex")._("2100")) != null ? s : !1;

    function y(e) {
        if (!e) {
            var t = r("err")(f);
            throw t.stack, t
        }
    }

    function C(e, t) {
        if (e == null || e.length === 0) return null;
        var n = JSON.parse(e);
        return n.auxId = t, new TextEncoder().encode(JSON.stringify(n))
    }

    function b(e) {
        var t = {},
            n = e.delta;
        return n.forEach(function(e) {
            if (e.flow_status) switch (t.type = o("RequestStreamCommonRequestStreamCommonTypes").StreamResponseDelta$Types.Flow_status, e.flow_status) {
                case o("RequestStreamCommonRequestStreamCommonTypes").FlowStatus.Accepted:
                    t.flow_status = "Accepted";
                    break;
                case o("RequestStreamCommonRequestStreamCommonTypes").FlowStatus.Started:
                    t.flow_status = "Started";
                    break;
                case o("RequestStreamCommonRequestStreamCommonTypes").FlowStatus.Stopped:
                    t.flow_status = "Stopped";
                    break
            } else e.log ? t.type = o("RequestStreamCommonRequestStreamCommonTypes").StreamResponseDelta$Types.Log : e.rewrite ? t.type = o("RequestStreamCommonRequestStreamCommonTypes").StreamResponseDelta$Types.Rewrite : e.data ? t.type = o("RequestStreamCommonRequestStreamCommonTypes").StreamResponseDelta$Types.Data : e.termination ? t.type = o("RequestStreamCommonRequestStreamCommonTypes").StreamResponseDelta$Types.Termination : e.amend_ack && (t.type = o("RequestStreamCommonRequestStreamCommonTypes").StreamResponseDelta$Types.Amend_ack)
        }), t
    }
    var v = (function() {
        function e(e, t, n, a, i, l) {
            var s = this,
                u, d, m;
            this.$6 = null, this.$7 = {}, this.$10 = !1, this.$15 = new(r("StreamRetryState")), this.$16 = 0, this.$17 = 0, this.$18 = 0, this.$21 = 0;
            var p = null;
            typeof t == "string" ? p = new TextEncoder().encode(t) : typeof t == "object" && (p = t), this.$1 = {
                headers: e,
                body: p
            }, this.$3 = n, this.$4 = a, this.$12 = c, this.$9 = !1, this.$14 = !1, this.$20 = l;
            var g = a == null ? void 0 : a.serviceId;
            i != null && (this.$22() || (i.dgwStreamGroupLoggingId = this.$20.getStreamGroupLoggingId(g)), i.dgwCountPriorStreamsInGroup = this.$20.guessStreamGroupPriorStreamCount(g), i.transport = "WEB_RS_STARGATE"), this.$5 = o("RequestStreamE2ESampling").validateInstrumentationData(e, i, a == null ? void 0 : a.requestLogContext, a == null ? void 0 : a.upsampleMultiplier), this.$22() ? this.$7.disableFalcoLogging = !0 : this.$6 = o("RequestStreamE2ELogger").createStreamLogger(e, this.$5, o("RequestStreamTransport").RequestStreamTransport.WEB_RS_STARGATE), (a == null ? void 0 : a.deviceId) != null && (this.$7.deviceId = a.deviceId), this.$6 && (this.$7.loggingId = this.$6.getRequestId()), a && a.overrideUrl != null && (this.$7.overrideUrl = a.overrideUrl), g != null && (this.$7.serviceId = g), (a == null ? void 0 : a.authType) != null && (this.$7.authType = a.authType), (a == null ? void 0 : a.authToken) != null && (this.$7.authToken = a.authToken), this.$8 = {
                flowStatus: o("RequestStreamCommonRequestStreamCommonTypes").FlowStatus.Stopped,
                seenAccepted: !1
            }, this.$19 = new(r("InflightAmends"))(_, function(e, t) {
                var n;
                (n = s.$6) == null || n.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").AMENDMENT_ACK, r("RequestStreamE2EClientLoggerEvent").RECEIVED, babelHelpers.extends({}, s.$23(), {
                    latency: t.toString()
                }), e)
            }, function(e, t) {
                if (t.message !== f) {
                    var n;
                    (n = s.$6) == null || n.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").AMENDMENT_ACK, r("RequestStreamE2EClientLoggerEvent").FAILURE, babelHelpers.extends({}, s.$23(), {
                        reason: t.message
                    }), e)
                }
            }), (u = this.$6) == null || u.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").REQUEST_STREAM, r("RequestStreamE2EClientLoggerEvent").RECEIVED, {
                data_size: (d = t == null || (m = t.length) == null ? void 0 : m.toString()) != null ? d : "0"
            }, "0", "0")
        }
        var t = e.prototype;
        return t.getInstrumentationData = function() {
            return this.$5
        }, t.getE2EClientLogger = function() {
            return this.$6
        }, t.amendWithAck = function(t) {
            var e = this.$24(t, !0);
            return e == null ? (u || (u = n("Promise"))).resolve(!1) : this.$19.getPromise(e) || (u || (u = n("Promise"))).resolve(!1)
        }, t.amendWithoutAck = function(t) {
            this.$24(t, !1)
        }, t.cancel = function() {
            var e;
            (e = this.$6) == null || e.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").CANCEL, r("RequestStreamE2EClientLoggerEvent").RECEIVED), this.$9 = !0, this.$25(o("RequestStreamCloseReason").RequestStreamCloseReason.UserIntention, "user cancel the stream", !0)
        }, t.start = function(t) {
            var e = this;
            t === void 0 && (t = !1);
            var a = String(this.$16++),
                i = Date.now();
            return this.$26(a).then(function() {
                var t;
                e.$14 = !1, e.$21 = 0;
                var n = (Date.now() - i).toString();
                (t = e.$6) == null || t.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").REQUEST_STREAM, r("RequestStreamE2EClientLoggerEvent").PUBACK, {
                    latency: n
                }, a, String(e.$18))
            }).catch(function(i) {
                if (i.stack, !(i.message === f && e.$10))
                    if (e.$14 = !1, i !== o("DGWStream").StreamError.ESTABLISHMENT_ERROR) {
                        var l, s = i.message;
                        if (i === o("DGWStream").StreamError.UNAUTHENTICATED ? s = "UNAUTHENTICATED" : i === o("DGWStream").StreamError.UNAUTHORIZED && (s = "UNAUTHORIZED"), (l = e.$6) == null || l.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").REQUEST_STREAM, r("RequestStreamE2EClientLoggerEvent").FAILURE, {
                                reason: s
                            }, a, String(e.$18)), e.$25(t ? o("RequestStreamCloseReason").RequestStreamCloseReason.ReestablishError : o("RequestStreamCloseReason").RequestStreamCloseReason.StartStreamFailure, s, !0), i === o("DGWStream").StreamError.UNAUTHENTICATED || i === o("DGWStream").StreamError.UNAUTHORIZED) return;
                        throw i
                    } else {
                        var c, d;
                        (c = e.$6) == null || c.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").REQUEST_STREAM, r("RequestStreamE2EClientLoggerEvent").FAILURE, {
                            reason: (d = i.message) != null ? d : i
                        }, a, String(e.$18)), e.$15.onRetry();
                        var _ = r("gkx")("20916") ? e.$15.getBackoffDelayMs() : m * Math.pow(p, e.$21);
                        return new(u || (u = n("Promise")))(function(e) {
                            return window.setTimeout(e, _)
                        }).then(function() {
                            return e.$21++, e.$18++, e.start()
                        })
                    }
            })
        }, t.getFlowStatus = function() {
            return this.$8.flowStatus
        }, t.shouldTerminateOrRetry = function(t, a, i, l) {
            var e = this;
            if (!this.$14) {
                var s = a;
                if (this.$12 || (s = "cannot retry for error: " + a + " because of hit max retry limitation"), t !== o("RequestStreamCloseReason").RequestStreamCloseReason.ClientError) {
                    var c;
                    (c = this.$6) == null || c.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").REQUEST_STREAM, r("RequestStreamE2EClientLoggerEvent").FAILURE, {
                        reason: s
                    }, null, String(this.$18))
                }
                var m = i && (r("gkx")("20916") || this.$12);
                if (this.$25(t, s, !m), m) {
                    var p = r("gkx")("20916") ? Math.max(l != null ? l : 0, this.$15.getBackoffDelayMs()) : l != null ? l : d;
                    return this.$14 = !0, new(u || (u = n("Promise")))(function(e) {
                        return window.setTimeout(e, p)
                    }).then(function() {
                        return e.$27()
                    }).catch(function(e) {})
                }
            }
        }, t.$28 = function() {
            return this.$11 != null
        }, t.$24 = function(t, n) {
            var e, a = this,
                i = typeof t == "string" ? new TextEncoder().encode(t) : t,
                l = String(this.$17++);
            (e = this.$6) == null || e.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").AMENDMENT, r("RequestStreamE2EClientLoggerEvent").RECEIVED, {}, l);
            var s = C(this.$5, l),
                u = {
                    amend: {
                        amendment: i,
                        instrumentation_data: s
                    }
                };
            n && u.amend && (u.amend.amendment_id = l);
            var c = o("CompactSerializerPolyfill").serialize(u, o("RequestStreamSingleChannelSingleChannelRequestStreamSerializers").serializePayload),
                d = Date.now();
            if (this.$29() && this.$11 != null) {
                var m, p, _;
                return n && this.$19.add(l), this.$11.send(c).then(function(e) {
                    var t;
                    y(e);
                    var n = (Date.now() - d).toString();
                    (t = a.$6) == null || t.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").AMENDMENT, r("RequestStreamE2EClientLoggerEvent").PUBACK, {
                        latency: n
                    }, l)
                }).catch(function(e) {
                    var t;
                    (t = a.$6) == null || t.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").AMENDMENT, r("RequestStreamE2EClientLoggerEvent").FAILURE, {
                        reason: e.message
                    }, l), a.$19.reject(l, e)
                }), (m = this.$6) == null || m.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").AMENDMENT, r("RequestStreamE2EClientLoggerEvent").SENT, {
                    data_size: (p = t == null || (_ = t.length) == null ? void 0 : _.toString()) != null ? p : "0"
                }, l), l
            } else {
                var f;
                (f = this.$6) == null || f.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").AMENDMENT, r("RequestStreamE2EClientLoggerEvent").FAILURE, {
                    reason: "not_started"
                }, l)
            }
        }, t.$26 = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                var t = this;
                if (this.$9) throw new Error("stream_already_canceled");
                var n, a = this.$2 || this.$1;
                try {
                    var i = this.$30();
                    this.$13 = i;
                    var l = a.headers.graphiql_sandbox,
                        s = babelHelpers.extends({}, a.headers, this.$31());
                    l != null && (s = babelHelpers.extends({}, s, {
                        www_sandbox: l,
                        distillery_sandbox: l + ":8086"
                    }));
                    var u = o("DGWRequestStreamUtils").convertHeaders(s, a.body != null, this.$5);
                    this.$11 = yield this.$20.establishStream(u, i, this.$7)
                } catch (e) {
                    if (e === o("DGWStream").StreamError.ESTABLISHMENT_ERROR || o("DGWStream").StreamError.isValid(e) && !o("DGWStream").isRetryableError(e)) throw e;
                    if (o("DGWStream").StreamError.isValid(e) && o("DGWStream").isRetryableError(e)) {
                        this.$32(e);
                        return
                    }
                    throw e
                }
                if (this.$9) {
                    this.$25(o("RequestStreamCloseReason").RequestStreamCloseReason.UserIntention, "user cancel the stream", !0);
                    return
                }
                var d = new Uint8Array([]);
                if (a.body != null) {
                    var m = {
                        request_body: {
                            body: a.body
                        }
                    };
                    d = o("CompactSerializerPolyfill").serialize(m, o("RequestStreamSingleChannelSingleChannelRequestStreamSerializers").serializePayload)
                }
                if (!this.$11) throw new Error("dgwstream_is_null");
                var p = this.$11.send(d).then(function(e) {
                    y(e), t.$9 && t.$25(o("RequestStreamCloseReason").RequestStreamCloseReason.UserIntention, "user cancel the stream", !0)
                });
                return (n = this.$6) == null || n.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").REQUEST_STREAM, r("RequestStreamE2EClientLoggerEvent").SENT, {}, e, String(this.$18)), this.$12 = c, p
            });

            function t(t) {
                return e.apply(this, arguments)
            }
            return t
        })(), t.$29 = function() {
            return this.$8.flowStatus === o("RequestStreamCommonRequestStreamCommonTypes").FlowStatus.Started || this.$8.flowStatus === o("RequestStreamCommonRequestStreamCommonTypes").FlowStatus.Accepted
        }, t.$25 = function(t, n, r) {
            var e;
            this.$11 && t !== o("RequestStreamCloseReason").RequestStreamCloseReason.StreamError && t !== o("RequestStreamCloseReason").RequestStreamCloseReason.RemoteTermination && this.$11.close(), (e = this.$13) == null || e.stop(), this.$11 = null, this.$10 = !0, this.$33(o("RequestStreamCommonRequestStreamCommonTypes").FlowStatus.Stopped) && this.$3.onFlowStatus(o("RequestStreamCommonRequestStreamCommonTypes").FlowStatus.Stopped), r && !this.$9 && this.$3.onTermination("terminate stream because " + t + " with msg : " + n)
        }, t.$33 = function(t) {
            var e = this.$8;
            return this.$8 = o("RequestStreamState").getNextState(e, t), e !== this.$8
        }, t.$27 = function() {
            return this.$12--, this.$18++, this.$15.onRetry(), this.start(!0)
        }, t.$34 = function(t) {
            var e = this,
                n = o("CompactSerializerPolyfill").deserialize(t, o("RequestStreamSingleChannelSingleChannelRequestStreamSerializers").deserializePayload);
            if (n.response) {
                var a, i, l = o("DGWRequestStreamUtils").getInstrumentationDataFieldsFromPayload(n),
                    s = l == null ? void 0 : l.auxId,
                    u = l == null ? void 0 : l.dfTraceId;
                if (!this.$28()) {
                    var c;
                    (c = this.$6) == null || c.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").RESPONSE, r("RequestStreamE2EClientLoggerEvent").FAILURE, {
                        reason: "response_received_after_close"
                    }, s, String(this.$18), u);
                    return
                }
                var d;
                (a = this.$6) == null || a.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").RESPONSE, r("RequestStreamE2EClientLoggerEvent").RECEIVED, b(n.response), s, String(this.$18), u, d);
                var m = n.response.delta;
                m.forEach(function(t) {
                    if (t.data) e.$15.resetErrorAndRetryCount(), e.$3.onData(new TextDecoder("utf-8").decode(t.data.bytes));
                    else if (t.flow_status) {
                        var n = t.flow_status;
                        n === o("RequestStreamCommonRequestStreamCommonTypes").FlowStatus.Started && e.$15.resetErrorAndRetryCount(), e.$33(n) && e.$3.onFlowStatus(n)
                    } else if (t.termination) {
                        var r, a = (r = t.termination.message) != null ? r : "unknown termination msg";
                        e.$2 = null, e.shouldTerminateOrRetry(o("RequestStreamCloseReason").RequestStreamCloseReason.RemoteTermination, a, t.termination.reason === o("RequestStreamCommonRequestStreamCommonTypes").TerminationReason.TryAgain, t.termination.retry_delay_ms != null ? parseInt(t.termination.retry_delay_ms, 10) : null)
                    } else if (t.log) e.$3.onLog(t.log.message);
                    else if (t.amend_ack) {
                        var i = t.amend_ack.amendment_id;
                        if (i != null) {
                            var l = t.amend_ack.accepted || !1;
                            e.$19.resolve(i, l)
                        }
                    } else if (t.rewrite) {
                        var s = o("DGWRequestStreamUtils").transformContextWithRewriteDelta(e.$1, t.rewrite);
                        t.rewrite.temporary === !0 ? e.$2 = s : e.$1 = s
                    }
                }), (i = this.$6) == null || i.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").RESPONSE, r("RequestStreamE2EClientLoggerEvent").SENT, b(n.response), s, String(this.$18), u), n.response.ack_level === o("RequestStreamCommonRequestStreamCommonTypes").AckLevel.Device && n.response.response_id != null && this.$35(n.response.response_id, s)
            } else {
                var p;
                (p = this.$6) == null || p.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").RESPONSE, r("RequestStreamE2EClientLoggerEvent").FAILURE, {
                    reason: "unexpected_payload_type"
                }, null, String(this.$18))
            }
        }, t.$35 = function(t, n) {
            var e = {
                    ack: {
                        response_id: t,
                        ack: o("RequestStreamSingleChannelSingleChannelRequestStreamTypes").Ack.Success
                    }
                },
                a = o("CompactSerializerPolyfill").serialize(e, o("RequestStreamSingleChannelSingleChannelRequestStreamSerializers").serializePayload);
            if (this.$11 != null) {
                var i;
                this.$11.send(a), (i = this.$6) == null || i.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").RESPONSE_ACK, r("RequestStreamE2EClientLoggerEvent").SENT, {}, n, String(this.$18))
            } else {
                var l;
                (l = this.$6) == null || l.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").RESPONSE_ACK, r("RequestStreamE2EClientLoggerEvent").FAILURE, {
                    reason: "not_started"
                }, n, String(this.$18))
            }
        }, t.$22 = function() {
            return this.$1.headers.method === "Falco"
        }, t.$30 = function() {
            var e = this;
            return new(r("DGWStreamHandler"))(function(t) {
                return e.$36(t)
            }, function(t) {
                return e.$37(t)
            }, function(t) {
                return e.$32(t)
            }, function(t, n) {
                return e.$38(t, n)
            }, function(t) {
                return e.$39(t)
            })
        }, t.$39 = function(t) {
            var e;
            (e = this.$6) == null || e.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").REQUEST_STREAM, r("RequestStreamE2EClientLoggerEvent").FAILURE, {
                reason: "OnClose: Server Has FinishedSendingData"
            }, null, String(this.$18)), this.$25(o("RequestStreamCloseReason").RequestStreamCloseReason.ServerDataEnd, "Client receive OnServerHasFinishedSendingData and Server will not send more data", !0)
        }, t.$36 = function(t) {
            var e;
            (e = this.$6) == null || e.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").REQUEST_STREAM, r("RequestStreamE2EClientLoggerEvent").FAILURE, {
                reason: "OnClose: Server Close Connection"
            }, null, String(this.$18)), this.$25(o("RequestStreamCloseReason").RequestStreamCloseReason.RemoteTermination, "Client receive OnClose and Server will not send more data", !0)
        }, t.$37 = function(t) {
            try {
                this.$34(t)
            } catch (t) {
                var e;
                (e = this.$6) == null || e.logE2EEvent(r("RequestStreamE2EClientLoggerMessageType").RESPONSE, r("RequestStreamE2EClientLoggerEvent").FAILURE, {
                    reason: t.message
                }, null, String(this.$18)), this.shouldTerminateOrRetry(o("RequestStreamCloseReason").RequestStreamCloseReason.ClientError, t.message, !1)
            }
        }, t.$32 = function(t) {
            var e = "",
                n = o("DGWStream").isRetryableError(t);
            e = "StreamError: Received " + t;
            var r = g ? this.$12 > 0 : n,
                a = h ? m * p : void 0;
            this.shouldTerminateOrRetry(o("RequestStreamCloseReason").RequestStreamCloseReason.StreamError, e, r, a)
        }, t.$38 = function(t, n) {
            this.shouldTerminateOrRetry(o("RequestStreamCloseReason").RequestStreamCloseReason.ServerDrain, n, !0)
        }, t.$31 = function() {
            return r("RtiWebRequestStreamClient").overrideHeaders
        }, t.$23 = function() {
            var e = {};
            return r("gkx")("20918") && (e.pending_amendments_size = this.$19.getSize().toString()), e
        }, e
    })();
    l.default = v
}), 98)