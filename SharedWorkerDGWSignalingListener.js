__d("SharedWorkerDGWSignalingListener", ["FBLogger", "ZenonDGWLogger", "ZenonDGWStreamController", "ZenonMWThriftMessageDebugLogger", "ZenonMWThriftMessageReliabilityLogger", "ZenonMWThriftMessageSerializer", "getErrorSafe", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e() {
            this.$1 = r("ZenonDGWStreamController").getControllerInstance(), r("promiseDone")(this.$1.establishAndGetStream())
        }
        var t = e.prototype;
        return t.setLoggingEventHandler = function(t) {
            this.$2 = t
        }, t.subscribe = function(t, n) {
            var e = this;
            this.$1.setOnDataReceivedCallback(function(a) {
                try {
                    var i = o("ZenonMWThriftMessageSerializer").deserializeMWThriftMessage(a, !0);
                    r("ZenonMWThriftMessageDebugLogger").logMWThriftMessage("RECEIVED", "DGW Thrift", i), o("ZenonMWThriftMessageReliabilityLogger").logReceivedMessage(i), e.$2 && e.$2({
                        mwThriftMessage: i,
                        name: "mwThriftMessageRecv"
                    }), n && e.$3(i, n), t(i), o("ZenonMWThriftMessageReliabilityLogger").logProcessingMessage(i)
                } catch (e) {
                    o("ZenonDGWLogger").logDGWCheckpoint("RECV_ERROR_LISTENER: " + String(e)), r("FBLogger")("rpweb").catching(r("getErrorSafe")(e)).warn("Error receiving DGW message in Shared Worker")
                }
            })
        }, t.unsubscribe = function() {
            this.$1.closeStream()
        }, t.$3 = function(t, n) {
            try {
                n(t)
            } catch (e) {
                o("ZenonDGWLogger").logDGWCheckpoint("RAW_MSG_ERROR_LISTENER: " + String(e)), r("FBLogger")("rtweb").catching(r("getErrorSafe")(e)).mustfix("Signaling messages should be json parsable")
            }
        }, e
    })();
    l.default = e
}), 98)