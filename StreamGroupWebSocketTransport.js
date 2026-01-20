__d("StreamGroupWebSocketTransport", ["DGWConstants", "DGWExponentialBackoff", "DGWGlobalLogger", "DGWLoggingContext", "DGWPinger", "DGWStream", "DGWStreamGroupCallbacks", "DGWTransportEvents", "DGWUtils", "DGWWebSocketTransport", "GroupedStream", "Promise", "QuickPerformanceLogger", "Random", "Run", "StreamIdGenerator", "asyncToGeneratorRuntime", "err", "getErrorSafe", "qex", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = r("qpl")._(701238781, "3037"),
        d = (e = r("qex")._("2103")) != null ? e : !1,
        m = function(t, n, r, a, i) {
            var e = this;
            this.groupedStream = t, this.$1 = window.setTimeout(function() {
                r(o("DGWStream").StreamError.ESTABLISHMENT_TIMEOUT)
            }, a), this.handleEstablishFrameReceived = function() {
                window.clearTimeout(e.$1), n(e.groupedStream)
            }, this.abortStream = function(e) {
                i(), r(e)
            }
        },
        p = (function() {
            function e(t, n, a, i, l, s, d, m) {
                var p = this,
                    _;
                this.$18 = -1, this.$15 = l, this.$17 = this.__getStreamIdGenerator(), this.$5 = new Map, this.$6 = new Map, this.$7 = i.keepAliveMs, this.$8 = !1, this.$9 = !1, this.$3 = !0, this.$4 = !1, this.$20 = !1, this.$21 = !1, this.$13 = a, this.$11 = new TextEncoder, this.$12 = new TextDecoder, this.$14 = i;
                var f = {
                    onDataReceived: function() {},
                    handleAckReceived: function() {},
                    receivedDrainSignal: function(t) {
                        p.$9 || (p.$9 = !0, p.$15(), p.$13.transportClosed(!0, ""), p.$14.streamGroupCallbacks.onStreamGroupMustDrain(t), p.$5.forEach(function(e) {
                            e.__drainReceivedHook(t)
                        }), p.onClose(o("DGWConstants").WebsocketCloseCodes.GRACEFUL_CLOSE))
                    },
                    onGroupedStreamDataReceived: function(t, n, r) {
                        if (p.$5.has(t)) {
                            var e = p.$5.get(t);
                            e == null || e.__dataReceivedHook(n, r)
                        } else p.$13.receivedFrameForInactiveStream("Data", t, "sendAckID: " + (r != null ? r : "null"))
                    },
                    onGroupedStreamAckReceived: function(t, n) {
                        if (p.$5.has(t)) {
                            var e = p.$5.get(t);
                            e == null || e.__ackReceivedHook(n)
                        } else p.$13.receivedFrameForInactiveStream("ACK", t, "ackId: " + (n != null ? n : "null"))
                    },
                    onGroupedStreamEndOfDataReceived: function(t) {
                        if (p.$5.has(t)) {
                            var e = p.$5.get(t);
                            e == null || e.__endOfDataHook()
                        } else p.$13.receivedFrameForInactiveStream("EndOfData", t)
                    },
                    onGroupedStreamEstablishStreamReceived: function(t, n) {
                        if (p.$6.has(t)) {
                            var e = p.$6.get(t);
                            p.$6.delete(t);
                            var r = JSON.parse(p.$12.decode(n));
                            (r.code === void 0 || r.code !== 200) && (e == null || e.abortStream(o("DGWStream").StreamError.ABNORMAL_CLOSURE)), e == null || e.handleEstablishFrameReceived()
                        } else p.$13.receivedFrameForInactiveStream("EstablishStream", t, "EstablishStream received for non-inflight stream")
                    },
                    onPingReceived: function() {
                        var e = p.$2.encodePing();
                        e != null && p.send(e)
                    },
                    onPongReceived: function() {
                        p.$3 = !1, p.$21 || (p.$21 = !0, p.__markerPoint("auth_success")), p.$13.transportPongReceived("readyState:" + p.$1.readyState + ", bufferedAmount:" + p.$1.bufferedAmount)
                    }
                };
                this.$2 = new(o("DGWUtils")).DGWCodec(s, f, i.dgwVersion), this.$19 = Date.now() + (Math.round(o("Random").random() * 1e4) + 1e4), this.$22 = o("DGWGlobalLogger").getInstance(), this.$23 = (_ = i.connectTimeoutMs) != null ? _ : 2e4;
                var g = o("Run").onUnload(function() {
                    p.$22.tabClosed()
                });
                if (i.enableFirstStreamOnWsHandshake) {
                    var h, y, C, b;
                    if (d === void 0) throw r("err")("Missing grouped stream options");
                    if (m === void 0) throw r("err")("Missing grouped stream callbacks");
                    var v = this.$17.getNextStreamId(),
                        S = this.createEstablishStreamFrame(v, d),
                        R = o("DGWUtils").DGWUtils.constructConnectUrl({
                            appId: i.appId,
                            appVersion: i.appVersion,
                            authType: i.authType,
                            deviceId: (h = i.deviceId) != null ? h : void 0,
                            dgwVersion: i.dgwVersion,
                            fbId: i.fbId,
                            tier: i.tier,
                            loggingId: (y = i.loggingId) != null ? y : void 0,
                            headers: e.__prefixAppHeaders(i.headers),
                            endpoint: i.connectEndpoint,
                            serviceId: i.serviceId,
                            regionHint: (C = i.regionHint) != null ? C : void 0,
                            establishStreamFrame: S,
                            authToken: (b = i.authToken) != null ? b : void 0
                        });
                    if (this.$1 = n(R), !R.includes(o("DGWConstants").HEADER_CONSTANTS.HEADER_ESTABLISH_STREAM_FRAME_BASE64)) return;
                    var L = new(o("DGWLoggingContext")).DGWLoggingContext(this.$14.dgwVersion, d.loggingId, this.$14.serviceId, this.$14.fbId, this.$14.loggingId, d.disableFalcoLogging),
                        E = this.__createGroupedStream(v, m, d, L);
                    this.$16 = this.waitForEstablishStream(v, E, d, function(e) {
                        p.$5.set(v, e)
                    }, function() {
                        p.$17.putBackStreamId(v)
                    })
                } else this.$1 = n(t);
                this.$22.streamRequested(i.serviceId), (u || (u = r("QuickPerformanceLogger"))).markerStart(c, this.$19), this.__markerAnnotate({
                    string: {
                        serviceId: this.$14.serviceId,
                        streamGroupId: this.$14.loggingId
                    }
                })
            }
            var t = e.prototype;
            return t.send = function(t) {
                try {
                    return this.$1.send(t), !0
                } catch (e) {
                    return this.$13.transportError("Failed to send over transport", "readyState: " + this.$1.readyState, r("getErrorSafe")(e).message), !1
                }
            }, t.close = function() {
                var e;
                this.$22.streamClosed(this.$14.serviceId), this.__markerPoint("teardown"), this.$8 = !0, (e = this.$10) == null || e.cancel(), this.$1.onopen = function(e) {}, this.$1.onmessage = function(e) {}, this.$1.onerror = function(e) {}, this.$1.onclose = function(e) {}, this.$15(), this.$1.close()
            }, t.onClose = function(t) {
                var e;
                this.$22.streamClosed(this.$14.serviceId), this.__markerPoint("abort"), this.__markerAnnotate({
                    int: {
                        abort_code: t
                    }
                }), this.$8 = !0, (e = this.$10) == null || e.cancel(), this.$1.close(t)
            }, t.abort = function(t, n, r, o, a) {
                this.$8 || (this.$22.streamClosed(this.$14.serviceId), this.$8 = !0, this.$13.transportClosed(!1, o, a), this.$5.forEach(function(e) {
                    e.__transportCloseHook(n)
                }), this.$6.forEach(function(e) {
                    e.abortStream(n)
                }), this.$14.streamGroupCallbacks.onStreamGroupError(t), this.$5.clear(), this.$6.clear(), this.$15(), this.onClose(r))
            }, e.getTransportWithInitialStream = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, r, a, i, l) {
                    yield o("DGWUtils").DGWCodec.initialize();
                    var s = new(o("DGWTransportEvents")).DGWTransportEvents(a);
                    s.transportEstablishmentPending();
                    var u = function() {
                        return e.$24("", r, s, i, a, t, n)
                    };
                    try {
                        var c = yield o("DGWExponentialBackoff").callWithExponentialBackoff(u, l), d = c.$16 != null ? c.$16 : c.establishGroupedStream(n, t, new(o("DGWLoggingContext")).DGWLoggingContext(r.dgwVersion, t.loggingId, r.serviceId, r.fbId, r.loggingId, t.disableFalcoLogging));
                        return {
                            transport: c,
                            streamPromise: d
                        }
                    } catch (e) {
                        throw e
                    }
                });

                function r(e, n, r, o, a, i) {
                    return t.apply(this, arguments)
                }
                return r
            })(), e.getTransport_DEPRECATED = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, r, a, i) {
                    yield o("DGWUtils").DGWCodec.initialize();
                    var l = new(o("DGWTransportEvents")).DGWTransportEvents(r);
                    l.transportEstablishmentPending();
                    var s = function() {
                        return e.$24(t, n, l, a, r)
                    };
                    try {
                        return yield o("DGWExponentialBackoff").callWithExponentialBackoff(s, i)
                    } catch (e) {
                        throw e
                    }
                });

                function r(e, n, r, o, a) {
                    return t.apply(this, arguments)
                }
                return r
            })(), t.establishGroupedStream = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, o, a, i, l) {
                    var u = this;
                    i === void 0 && (i = !0);
                    var c = this.getStreamId(),
                        d = this.createEstablishStreamFrame(c, t),
                        m = this.__createGroupedStream(c, e, t, o);
                    m.__markerAnnotate({
                        string: {
                            serviceId: this.$14.serviceId,
                            streamGroupId: this.$14.loggingId,
                            streamId: t.streamTraceId
                        }
                    }), l != null && m.__markerAnnotate(l);
                    var p = this.waitForEstablishStream(c, m, t, function(e) {
                        u.$5.set(c, e)
                    }, function() {
                        u.$17.putBackStreamId(c)
                    });
                    if (a != null) {
                        var _;
                        m.__markerPoint("send_payload_start"), m.__markerAnnotate({
                            int: {
                                establishStreamPayloadSize: a.byteLength
                            }
                        });
                        var f = (_ = t.ackTimeoutMs) != null ? _ : 3e4,
                            g = i ? yield m.sendFrame(d, a, f): m.sendFrameAndForget(d, a);
                        return g ? (m.__markerPoint("send_payload_end"), m.__endMarker(2), (s || (s = n("Promise"))).resolve(m)) : (m.__endMarker(3), (s || (s = n("Promise"))).reject("Failed to send data when establishing stream"))
                    }
                    if (m.__markerPoint("send_establish_stream_start"), !this.send(d)) throw m.__endMarker(3), r("err")("Websocket connection closed before stream established");
                    m.__markerPoint("send_establish_stream_end");
                    var h = yield p;
                    return m.__endMarker(2), h
                });

                function t(t, n, r, o, a, i) {
                    return e.apply(this, arguments)
                }
                return t
            })(), e.__prefixAppHeaders = function(t) {
                return Object.keys(t).reduce(function(e, n) {
                    return e["" + o("DGWConstants").HEADER_CONSTANTS.APPHEADER_PREFIX + n] = t[n], e
                }, {})
            }, t.waitForEstablishStream = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, r, o, a) {
                    var i = this;
                    this.$13.streamEstablishmentPending(e, r.loggingId);
                    try {
                        var l = yield new(s || (s = n("Promise")))(function(n, r) {
                            i.$6.set(e, new m(t, n, r, 3e4, function() {
                                i.streamEndCallback(e)
                            }))
                        });
                        return o(t), this.$13.streamEstablishmentSuccess(e, r.loggingId), l
                    } catch (t) {
                        throw a(), this.$13.streamEstablishmentTimeout("Stream establishment timeout. readyState: " + this.$1.readyState, e, r.loggingId), t
                    }
                });

                function t(t, n, r, o, a) {
                    return e.apply(this, arguments)
                }
                return t
            })(), e.$24 = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, r, a, i, l, s) {
                    var u = new e(t, o("DGWWebSocketTransport").getWebSocketConnection, r, n, a, i, l, s);
                    u.$1.onmessage = e.$25(u), u.$1.onopen = function() {
                        u.__markerPoint("onopen"), r.transportEstablished(t), u.$10 != null && u.$10.cancel(), u.$7 != null && (u.$10 = new(o("DGWPinger")).DGWPinger(u.$7, function() {
                            u.$26()
                        }, function() {
                            u.abort(o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_KEEPALIVE_TIMEOUT, o("DGWStream").StreamError.KEEPALIVE_TIMEOUT, o("DGWConstants").WebsocketCloseCodes.KEEPALIVE_TIMEOUT, "Aborting transport because of keepalive timeout", "readyState:" + u.$1.readyState + ", bufferedAmount:" + u.$1.bufferedAmount)
                        }))
                    }, u.$1.onerror = function() {
                        u.__markerPoint("onerror"), u.$13.transportError("onerror", "readyState: " + u.$1.readyState)
                    }, u.$1.onclose = e.$27(u);
                    var c = yield e.getTransportPromise(u);
                    return c
                });

                function r(e, n, r, o, a, i, l) {
                    return t.apply(this, arguments)
                }
                return r
            })(), e.getTransportPromise = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                    var t, r = new(s || (s = n("Promise")))(function(n, r) {
                            t = window.setTimeout(function() {
                                e.$15(), e.$13.transportClosed(!1, "TIMEOUT"), e.__markerPoint("connect_timeout"), e.close(), r(o("DGWStream").StreamError.TRANSPORT_ESTABLISHMENT_TIMEOUT)
                            }, e.$23)
                        }),
                        a = new s(function(t, n) {
                            var r = e.$1.onerror,
                                a = e.$1.onmessage,
                                i = e.$1.onclose;
                            e.$1.onerror = function() {
                                r(), e.close(), d || n(o("DGWStream").StreamError.ESTABLISHMENT_ERROR)
                            }, e.$1.onclose = function(e) {
                                i(e), e.code === o("DGWConstants").WebsocketCloseCodes.UNAUTHORIZED ? n(o("DGWStream").StreamError.UNAUTHORIZED) : n(e.code + ":" + e.reason)
                            }, e.$1.onmessage = function(n) {
                                a(n), e.$3 || (e.__markerPoint("connect_success"), t(e))
                            }
                        });
                    try {
                        return yield(s || (s = n("Promise"))).race([a, r])
                    } finally {
                        t != null && window.clearTimeout(t)
                    }
                });

                function t(t) {
                    return e.apply(this, arguments)
                }
                return t
            })(), e.$25 = function(t) {
                return function(e) {
                    var n;
                    if (t.$2 == null) {
                        var r;
                        (r = t.$13) == null || r.transportError("Codec Not Ready", "Received message before codec was initialized or after close");
                        return
                    }
                    if (t.$20 || (t.$20 = !0, t.__markerPoint("onmessage")), (n = t.$10) == null || n.reset(), !(e.data instanceof ArrayBuffer)) {
                        var o;
                        (o = t.$13) == null || o.transportError("Incorrect Data Protocol", "Received " + typeof e.data + " instead of ArrayBuffer");
                        return
                    }
                    t.$2.append(new Uint8Array(e.data)), t.$2.processData()
                }
            }, e.$27 = function(t) {
                return function(e) {
                    var n, r = t.$22.getGlobalState();
                    if (t.__markerPoint("onclose"), t.__markerAnnotate({
                            string: {
                                reason: e.reason
                            },
                            int: {
                                code: e.code,
                                realtimeWebSockets: r.realtime,
                                lightspeedWebSockets: r.lightspeed
                            }
                        }), t.__endMarker(e.code === o("DGWConstants").WebsocketCloseCodes.GRACEFUL_CLOSE ? 2 : 3), (n = t.$10) == null || n.cancel(), !(t.$8 === !0 || t.$4)) {
                        if (t.$22.streamClosed(t.$14.serviceId), t.$8 = !0, t.$3 === !0) {
                            t.$13.transportEstablishmentFailure(e), t.$5.clear(), t.$15();
                            return
                        }
                        if (t.$15(), t.$3 = !0, e.code !== o("DGWConstants").WebsocketCloseCodes.GRACEFUL_CLOSE) {
                            t.$13.transportClosed(!1, "Websocket connection failure with code: " + e.code + " reason: " + e.reason + " wasClean: " + String(e.wasClean));
                            var a = o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_UNKNOWN_ERROR,
                                i = o("DGWStream").StreamError.UNKNOWN_ERROR;
                            switch (e.code) {
                                case o("DGWConstants").WebsocketCloseCodes.NORMAL_CLOSURE:
                                    a = o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_NORMAL_CLOSURE, i = o("DGWStream").StreamError.ABNORMAL_CLOSURE;
                                    break;
                                case o("DGWConstants").WebsocketCloseCodes.ABNORMAL_CLOSURE:
                                    a = o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_ABNORMAL_CLOSURE, i = o("DGWStream").StreamError.ABNORMAL_CLOSURE;
                                    break;
                                case o("DGWConstants").WebsocketCloseCodes.SERVER_INTERNAL_ERROR:
                                    a = o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_SERVER_INTERNAL_ERROR, i = o("DGWStream").StreamError.SERVER_INTERNAL_ERROR;
                                    break;
                                case o("DGWConstants").WebsocketCloseCodes.GOING_AWAY:
                                    a = o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_GOING_AWAY, i = o("DGWStream").StreamError.GOING_AWAY;
                                    break;
                                case o("DGWConstants").WebsocketCloseCodes.UNAUTHORIZED:
                                    a = o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_UNAUTHORIZED, i = o("DGWStream").StreamError.UNAUTHORIZED;
                                    break;
                                case o("DGWConstants").WebsocketCloseCodes.REJECTED:
                                    a = o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_REJECTED, i = o("DGWStream").StreamError.REJECTED;
                                    break;
                                case o("DGWConstants").WebsocketCloseCodes.BAD_REQUEST:
                                    a = o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_BAD_REQUEST, i = o("DGWStream").StreamError.BAD_REQUEST;
                                    break;
                                case o("DGWConstants").WebsocketCloseCodes.DGW_SERVER_ERROR:
                                    a = o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_SERVER_INTERNAL_ERROR, i = o("DGWStream").StreamError.DGW_SERVER_ERROR, a = o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_DGW_SERVER_ERROR;
                                    break;
                                default:
                                    a = o("DGWStreamGroupCallbacks").DGWStreamGroupError.TRANSPORT_UNKNOWN_ERROR, i = o("DGWStream").StreamError.UNKNOWN_ERROR;
                                    break
                            }
                            t.$14.streamGroupCallbacks.onStreamGroupError(a), t.$5.forEach(function(e) {
                                e.__transportCloseHook(i)
                            }), t.$6.forEach(function(e) {
                                e.abortStream(i)
                            })
                        } else t.$13.transportClosed(!0, ""), t.$14.streamGroupCallbacks.onStreamGroupTransportClose(), t.$5.forEach(function(e) {
                            e.__transportCloseHook()
                        }), t.$6.forEach(function(e) {
                            e.abortStream(o("DGWStream").StreamError.TRANSPORT_CLOSED_BEFORE_STREAM_INIT)
                        });
                        t.$5.clear(), t.$6.clear()
                    }
                }
            }, t.$26 = function() {
                var e = this.$2.encodePing();
                if (e == null) throw r("err")("Failed to encode Ping Frame");
                var t = this.send(e);
                this.$18 = this.$1.bufferedAmount, this.$13.transportPingSent("readyState:" + this.$1.readyState + ", bufferedAmount:" + this.$18 + ", payloadSize:" + (e == null ? void 0 : e.byteLength) + ", sent:" + String(t))
            }, t.isClosedLocally = function() {
                return this.$3 || this.$8 || this.$4
            }, t.streamEndCallback = function(t) {
                this.$5.delete(t), this.$6.delete(t), this.$17.putBackStreamId(t)
            }, t.canCreateGroupedStream = function() {
                return this.$17.streamIdAvailable()
            }, t.createEstablishStreamFrame = function(n, a) {
                var t = e.__prefixAppHeaders(a.groupedStreamHeaders);
                a.streamTraceId != null && (t[o("DGWConstants").HEADER_CONSTANTS.HEADER_STREAM_TRACE_ID] = a.streamTraceId);
                var i = this.$2.encodeEstablishStream(n, new Uint8Array(this.$11.encode(JSON.stringify(t))));
                if (i == null) throw this.$17.putBackStreamId(n), r("err")("Failed to encode EstablishStreamFrame");
                return i
            }, t.getStreamId = function() {
                try {
                    return this.$17.getNextStreamId()
                } catch (e) {
                    throw this.$13.ranOutOfStreamIds("inFlightGroupedStreamSize: " + this.$6.size + " groupedStreamSize: " + this.$5.size), e
                }
            }, t.__createGroupedStream = function(t, n, r, a) {
                var e = this;
                return new(o("GroupedStream")).GroupedStream(t, n, r, this, a, this.$2, function() {
                    e.streamEndCallback(t)
                })
            }, t.__getStreamIdGenerator = function() {
                return new(o("StreamIdGenerator")).StreamIdGeneratorImpl
            }, t.__markerPoint = function(t) {
                var e = this.$19;
                (u || (u = r("QuickPerformanceLogger"))).markerPoint(c, t, {
                    instanceKey: e
                })
            }, t.__markerAnnotate = function(t) {
                var e = this.$19;
                (u || (u = r("QuickPerformanceLogger"))).markerAnnotate(c, t, {
                    instanceKey: e
                })
            }, t.__endMarker = function(t) {
                (u || (u = r("QuickPerformanceLogger"))).markerEnd(c, t, this.$19)
            }, e
        })();
    l.StreamGroupWebSocketTransport = p
}), 98)