__d("PolarisRelayEnvironmentFactory", ["FBLogger", "PolarisRelayEnvironment"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        throw r("FBLogger")("comet_root").mustfixThrow("PolarisRelayEnvironmentFactory does not support MultiActorEnvironment")
    }

    function s() {
        return r("PolarisRelayEnvironment")
    }
    var u = {
            commitLocalUpdateForEachEnvironment: e,
            defaultEnvironment: r("PolarisRelayEnvironment"),
            getForActorID: s
        },
        c = u;
    l.default = c
}), 98)