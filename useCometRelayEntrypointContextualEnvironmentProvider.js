__d("useCometRelayEntrypointContextualEnvironmentProvider", ["CometRelay", "RelayEnvironmentFactoryProvider", "createCometRelayBaseEntryPointEnvironmentProvider", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useMemo;

    function u(e) {
        var t = o("CometRelay").useRelayEnvironment(),
            n = o("RelayEnvironmentFactoryProvider").useRelayEnvironmentFactory();
        return s(function() {
            return r("createCometRelayBaseEntryPointEnvironmentProvider")(n, null, e || t)
        }, [e, t, n])
    }
    l.default = u
}), 98)