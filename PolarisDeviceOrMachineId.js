__d("PolarisDeviceOrMachineId", ["PolarisConfig", "PolarisMachineID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisConfig").getDeviceId() || o("PolarisMachineID").getMID().toUpperCase()
    }
    l.getDeviceOrMachineId = e
}), 98)