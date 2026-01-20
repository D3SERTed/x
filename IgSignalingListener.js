__d("IgSignalingListener", ["FBLogger", "IGDOverLSMqttChannel", "RequestStreamBodyUtils", "ZenonMWThriftMessageDebugLogger", "ZenonMWThriftMessageReliabilityLogger", "ZenonMWThriftMessageSerializer", "ZenonMWThriftMessageTranslator", "decodeIgSignalingPayload", "getErrorSafe", "nullthrows", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = o("IGDOverLSMqttChannel").waitAndGetInstance(),
        s = (function() {
            function t() {}
            var n = t.prototype;
            return n.setLoggingEventHandler = function(t) {
                this.$1 = t
            }, n.subscribe = function(n, a) {
                var t = this;
                r("promiseDone")(e.then(function(e) {
                    e.subscribeBinary("/pubsub", function(e) {
                        try {
                            var i = r("nullthrows")(r("decodeIgSignalingPayload")(e)),
                                l = JSON.parse(i),
                                s = o("RequestStreamBodyUtils").base64ToUint8Array(l.binaryPayload),
                                u = o("ZenonMWThriftMessageSerializer").deserializeMWThriftMessage(s, !0);
                            o("ZenonMWThriftMessageReliabilityLogger").logReceivedMessage(u), r("ZenonMWThriftMessageDebugLogger").logMWThriftMessage("RECEIVED", "MQTT Thrift", u), t.$1 && t.$1({
                                mwThriftMessage: u,
                                name: "mwThriftMessageRecv"
                            });
                            var c = o("ZenonMWThriftMessageTranslator").toSignalingMessage(u);
                            if (c == null) return;
                            n(c), a && t.$2(u, c, a), o("ZenonMWThriftMessageReliabilityLogger").logProcessingMessage(u)
                        } catch (e) {
                            r("FBLogger")("rpweb").catching(r("getErrorSafe")(e)).mustfix("Error receiving MQTT message from /pubsub topic")
                        }
                    })
                }))
            }, n.unsubscribe = function() {
                r("promiseDone")(e.then(function(e) {
                    e.unsubscribeAll("/webrtc"), e.unsubscribeAll("/pubsub")
                }))
            }, n.$2 = function(t, n, o) {
                try {
                    o(t, n)
                } catch (e) {
                    r("FBLogger")("rtweb").catching(r("getErrorSafe")(e)).mustfix("Signaling messages should be json parsable. error")
                }
            }, t
        })();
    l.default = s
}), 98)