__d("ZenonSharedWorkerMWThriftMessageSender", ["Promise", "ZenonDGWLogger", "ZenonDGWStreamController", "ZenonMWThriftMessageDebugLogger", "ZenonMWThriftMessageLogger", "ZenonMWThriftMessageMap", "ZenonMWThriftMessageReliabilityLogger", "ZenonMWThriftMessageSerializer", "ZenonValidateMWThriftMessage", "asyncToGeneratorRuntime", "err"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
        function t() {
            this.$3 = r("ZenonDGWStreamController").getControllerInstance()
        }
        var a = t.prototype;
        return a.$4 = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                try {
                    yield this.$3.establishAndGetStream()
                } catch (n) {
                    var t = o("ZenonMWThriftMessageMap").messageTypeToString(e.messageHeader.type);
                    o("ZenonDGWLogger").logDGWCheckpoint("SEND_STREAM_ERROR: type=" + t + " err=" + String(n)), this.$5(e, "Failed to establish stream")
                }
                o("ZenonMWThriftMessageReliabilityLogger").logSendingMessage(e), r("ZenonMWThriftMessageDebugLogger").logMWThriftMessage("SENDING", "DGW Thrift", e), this.$2 && o("ZenonMWThriftMessageLogger").logSentMessage(e, this.$2);
                var n = o("ZenonMWThriftMessageSerializer").serializeMWThriftMessage(e, !0),
                    a = yield this.$3.send(e.messageHeader.transactionId, n);
                if (a && this.$2) this.$2({
                    mwThriftMessage: e,
                    name: "mwThriftMessageSent"
                });
                else if (!a) {
                    var i = o("ZenonMWThriftMessageMap").messageTypeToString(e.messageHeader.type);
                    o("ZenonDGWLogger").logDGWCheckpoint("SEND_FAIL: type=" + i), this.$5(e, "Failed to send data")
                }
            });

            function t(t) {
                return e.apply(this, arguments)
            }
            return t
        })(), a.$5 = function(t, n) {
            var e = n != null ? n : "DGW Thrift Message Send Error";
            o("ZenonMWThriftMessageReliabilityLogger").logSendMessageFailed(t, "[DGW Thrift] " + e), r("ZenonMWThriftMessageDebugLogger").logSendMultiwayThriftMessageFailure(e, o("ZenonMWThriftMessageMap").messageTypeToString(t.messageHeader.type))
        }, a.sendMessage = function(a) {
            return !a || !r("ZenonValidateMWThriftMessage")(a) ? (o("ZenonDGWLogger").logDGWCheckpoint("SEND_INVALID_MSG"), (e || (e = n("Promise"))).reject(r("err")("Invalid MW Thrift message"))) : this.$4(a)
        }, a.setMessageReceiver = function(t) {
            this.$1 = t
        }, a.setLoggingEventHandler = function(t) {
            this.$2 = t
        }, t
    })();
    l.default = s
}), 98)