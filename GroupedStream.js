__d("GroupedStream", ["DGWAckManager", "DGWConstants", "DGWLoggingContext", "DGWStream", "DGWStreamEvents", "Promise", "QuickPerformanceLogger", "Random", "asyncToGeneratorRuntime", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = r("qpl")._(701242292, "2919"),
        c = (function() {
            function t(e, t, n, a, i, l, c) {
                this.$1 = e, this.$3 = !1, this.$4 = !1, this.$5 = !1, this.$6 = t, this.$7 = n, this.$8 = a, this.$2 = l, this.$9 = i, this.$10 = new(o("DGWAckManager")).DGWAckManager(this.$9), this.$12 = new(o("DGWStreamEvents")).DGWStreamEvents(this.$9, o("DGWLoggingContext").DGWLoggingComponent.GROUPED_STREAM_COMPONENT, this.$1), this.$11 = 0, this.$13 = c, this.$14 = Date.now() + (Math.round(o("Random").random() * 1e4) + 1e4), (s || (s = r("QuickPerformanceLogger"))).markerStart(u, this.$14)
            }
            var a = t.prototype;
            return a.send = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
                    var n = this.$11++ % o("DGWConstants").MAX_ACK_ID,
                        r = this.$15(e, !0, n);
                    if (!this.$16(r, !0, n)) return !1;
                    var a = yield this.$10.waitForAck(n, t != null ? t : o("DGWConstants").DEFAULT_ACK_TIMEOUT_MS);
                    return a
                });

                function t(t, n) {
                    return e.apply(this, arguments)
                }
                return t
            })(), a.sendFrame = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, r, a) {
                    var i = this.$11++ % o("DGWConstants").MAX_ACK_ID,
                        l = this.$15(r, !0, i);
                    if (l == null) return !1;
                    var s = new Uint8Array(t.length + l.length);
                    if (s.set(t), s.set(l, t.length), !this.$16(s, !0, i)) return !1;
                    var u = yield this.$10.waitForAck(i, a != null ? a : o("DGWConstants").DEFAULT_ACK_TIMEOUT_MS);
                    return this.__markerPoint(u ? "ack_recevied" : "ack_timeout"), u || (this.__endMarker(3), (e || (e = n("Promise"))).reject(o("DGWStream").StreamError.ACK_TIMEOUT))
                });

                function r(e, n, r) {
                    return t.apply(this, arguments)
                }
                return r
            })(), a.sendAndForget = function(t) {
                var e = this.$15(t, !1, 0);
                return this.$16(e, !1, 0)
            }, a.sendFrameAndForget = function(t, n) {
                var e = this.$15(n, !1, 0);
                if (e == null) return !1;
                var r = new Uint8Array(t.length + e.length);
                return r.set(t), r.set(e, t.length), this.$16(r, !1, 0)
            }, a.close = function() {
                var e = this.$2.encodeEndOfData(this.$1);
                if (e == null) {
                    this.$9.logError(o("DGWLoggingContext").DGWLoggingComponent.GROUPED_STREAM_COMPONENT, "Failed to encode EndOfData", "streamId: " + this.$1);
                    return
                }
                var t = this.$8.send(e);
                if (!t) {
                    this.$9.logError(o("DGWLoggingContext").DGWLoggingComponent.GROUPED_STREAM_COMPONENT, "Failed to send EndOfData", "streamId: " + this.$1 + ". StreamGroupTransport not open during send");
                    return
                }
                this.$12.endOfDataSent(), this.$5 = !0, this.$4 && this.$17()
            }, a.loggingContext = function() {
                return this.$9
            }, a.__sendDrain = function(t) {
                var e = o("DGWConstants").drainReasonToDrainReasonString(t);
                if (this.$5) return !1;
                var n = this.$2.encodeDrain(t);
                if (n == null) return !1;
                this.$12.drainSent(e);
                var r = this.$8.send(n);
                return r
            }, a.__transportCloseHook = function(t) {
                this.$13(), this.$10.clearPendingAcks(), t ? (this.$12.error("Received StreamError", "StreamErrorType: " + t), this.$6.onError(t)) : this.$5 && this.$4 ? this.$17() : (this.$12.streamClosed(!1, "Stream closed: ClosedLocally: " + this.$5.toString() + ", EndOfDataReceived: " + this.$4.toString()), this.$6.onError(o("DGWStream").StreamError.PREMATURE_CLOSE))
            }, a.$17 = function() {
                this.$13(), this.$12.streamClosed(!0, "Graceful close"), this.$6.onClose(this)
            }, a.__dataReceivedHook = function(t, n) {
                this.$12.dataReceived(t.length, n != null, n), n != null && this.$18(n), this.$6.onDataReceived(t)
            }, a.__ackReceivedHook = function(t) {
                this.$12.ackReceived(t), this.$10.handleAckReceived(t)
            }, a.__drainReceivedHook = function(t) {
                this.$3 === !1 && (this.$6.onStreamMustDrain(this, t), this.$3 = !0)
            }, a.__endOfDataHook = function() {
                this.$12.endOfDataReceived(), this.$4 = !0, this.$5 ? this.$17() : this.$6.onServerHasFinishedSendingData(this)
            }, a.__markerPoint = function(t) {
                var e = this.$14;
                (s || (s = r("QuickPerformanceLogger"))).markerPoint(u, t, {
                    instanceKey: e
                })
            }, a.__markerAnnotate = function(t) {
                var e = this.$14;
                (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(u, t, {
                    instanceKey: e
                })
            }, a.__endMarker = function(t) {
                (s || (s = r("QuickPerformanceLogger"))).markerEnd(u, t, this.$14)
            }, a.$15 = function(t, n, r) {
                return this.$2.encodeData(t, n, r, this.$1)
            }, a.$16 = function(t, n, r) {
                if (this.__markerPoint("send_data_start"), this.$5) return this.$9.logError(o("DGWLoggingContext").DGWLoggingComponent.GROUPED_STREAM_COMPONENT, "Failed to send data", "Stream closed locally"), !1;
                if (t == null) return !1;
                var e = this.$8.send(t);
                return e ? (this.__markerPoint("send_data_end"), this.$12.dataSent(t.length, n, r), !0) : (this.$9.logError(o("DGWLoggingContext").DGWLoggingComponent.GROUPED_STREAM_COMPONENT, "Failed to send data", "ClosedLocally: " + this.$5.toString()), !1)
            }, a.$18 = function(t) {
                var e = this.$2.encodeAck(t, this.$1);
                if (e == null) return this.$9.logError(o("DGWLoggingContext").DGWLoggingComponent.GROUPED_STREAM_COMPONENT, "Failed to encode ACK", "ackId: " + t), !1;
                var n = this.$8.send(e);
                return n ? (this.$12.ackSent(t), !0) : (this.$9.logError(o("DGWLoggingContext").DGWLoggingComponent.GROUPED_STREAM_COMPONENT, "Failed to send ACK", "ackId: " + t), !1)
            }, t
        })();
    l.GroupedStream = c
}), 98)