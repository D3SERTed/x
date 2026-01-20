__d("usePolarisLOXDashPrefetch", ["CometRelay", "fetchPolarisLoggedOutExperiment", "gkx", "polarisGetAppPlatform", "promiseDone", "react", "react-compiler-runtime", "shouldUseOzAddonFeatures"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(2),
            t = o("CometRelay").useRelayEnvironment(),
            n;
        return e[0] !== t ? (n = function() {
            return !o("polarisGetAppPlatform").isIOS() && r("gkx")("15065") && r("promiseDone")(r("fetchPolarisLoggedOutExperiment")(t, {
                name: "ig_mweb_lox_dash_prefetch_launch"
            })), o("shouldUseOzAddonFeatures").shouldIGWebLOXPrefetchDash()
        }, e[0] = t, e[1] = n) : n = e[1], n
    }
    l.usePolarisLOXDashPrefetch = u
}), 98)