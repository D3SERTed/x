__d("usePolarisLoggedOutDynamicFeatureWall", ["CometRelay", "PolarisIsLoggedIn", "PolarisUA", "fetchPolarisLoggedOutExperiment", "gkx", "promiseDone", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(2),
            t = o("CometRelay").useRelayEnvironment(),
            n;
        return e[0] !== t ? (n = function() {
            return !o("PolarisUA").isDesktop() || o("PolarisIsLoggedIn").isLoggedIn() || !r("gkx")("11520") ? !1 : (r("promiseDone")(r("fetchPolarisLoggedOutExperiment")(t, {
                name: "ig_desktop_dynamic_interaction_dialogs_launch"
            })), r("gkx")("14271") === !0)
        }, e[0] = t, e[1] = n) : n = e[1], n
    }
    l.default = u
}), 98)