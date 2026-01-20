__d("ZenonMQTTTransportChannelStatus", ["EventEmitter", "getZenonMqttChannel"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function(e) {
        function t() {
            var t;
            t = e.call(this) || this, t.$ZenonMQTTTransportChannelStatus$p_1 = r("getZenonMqttChannel")();
            var n = {
                onMQTTStateChanged: function(n) {
                    t.emit("connectionStateEvent", n)
                }
            };
            return t.$ZenonMQTTTransportChannelStatus$p_1.subscribeChannelEvents(n), t
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.getConnectionState = function() {
            return this.$ZenonMQTTTransportChannelStatus$p_1.getConnectionState()
        }, n.getTransportName = function() {
            return "mqtt"
        }, t
    })(r("EventEmitter"));
    l.default = e
}), 98)