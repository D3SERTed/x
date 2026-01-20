__d("usePolarisMQTT", ["PolarisDirectMQTTInstance", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useSyncExternalStore;

    function u() {
        return s(o("PolarisDirectMQTTInstance").subscribeToMQTTCreated, o("PolarisDirectMQTTInstance").getMqttInstance, c)
    }

    function c() {
        return null
    }
    l.default = u
}), 98)