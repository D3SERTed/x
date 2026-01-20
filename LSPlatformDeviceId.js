__d("LSPlatformDeviceId", ["ChannelClientID", "FBLogger", "LSCookie", "MqttWebDeviceID", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return r("gkx")("21118") ? r("MqttWebDeviceID").clientID : r("ChannelClientID").getID()
    }
    var s = e();

    function u(t) {
        return t == null && r("FBLogger")("messenger_web").info("Missed provider type for deviceId"), t === "persisted" ? o("LSCookie").get().d : e()
    }
    l.deviceId = s, l.getDeviceIdForProviderType = u
}), 98)