__d("usePolarisLoggedOutOpenAppActions", ["CometRelay", "PolarisUA", "fetchPolarisLoggedOutExperiment", "gkx", "promiseDone", "react", "react-compiler-runtime", "usePolarisDynamicIpadUpsell"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(3),
            t = o("CometRelay").useRelayEnvironment(),
            n = o("usePolarisDynamicIpadUpsell").usePolarNewIpadUpsellExperience(),
            a;
        return e[0] !== t || e[1] !== n ? (a = function() {
            return n ? !0 : o("PolarisUA").isMobile() ? (r("promiseDone")(r("fetchPolarisLoggedOutExperiment")(t, {
                name: "ig_mweb_open_app_launch"
            })), r("gkx")("13363") === !0) : !1
        }, e[0] = t, e[1] = n, e[2] = a) : a = e[2], a
    }
    l.default = u
}), 98)