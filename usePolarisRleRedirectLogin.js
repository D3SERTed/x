__d("usePolarisRleRedirectLogin", ["PolarisConfig", "PolarisRelayEnvironment", "PolarisUA", "fetchPolarisLoggedOutExperiment", "gkx", "promiseDone", "qex", "react-compiler-runtime", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("PolarisConfig").isLoggedOutUser() && e === "loginPage"
    }

    function s() {
        return o("PolarisUA").isMobile() ? (r("promiseDone")(r("fetchPolarisLoggedOutExperiment")(r("PolarisRelayEnvironment"), {
            name: "ig_web_h2_2025_launch_mweb_rle_redirect_error_page"
        })), r("gkx")("16756") === !0) : !1
    }

    function u() {
        var t = o("react-compiler-runtime").c(1),
            n = r("usePolarisPageID")();
        if (!e(n)) return !1;
        var a;
        return t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = r("qex")._("3372"), t[0] = a) : a = t[0], a === !0
    }

    function c() {
        var t, n = o("react-compiler-runtime").c(1),
            a = r("usePolarisPageID")();
        if (!e(a)) return !1;
        var i = (t = r("qex")._("927")) != null ? t : !1;
        if (i) return !0;
        var l;
        if (n[0] === Symbol.for("react.memo_cache_sentinel")) {
            var s;
            l = (s = o("PolarisUA").isMobile() ? !1 : r("qex")._("1471")) != null ? s : !1, n[0] = l
        } else l = n[0];
        return l
    }
    l.checkPreConditionsForRleRedirectLogin = e, l.shouldShowRateLimitRedirectErrorPage = s, l.useEnableProfileCuration = u, l.usePolarisRleRedirectErrorPageFor302 = c
}), 98)