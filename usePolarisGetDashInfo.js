__d("usePolarisGetDashInfo", ["PolarisConfig", "PolarisRoutePropUtils", "PolarisVideoUA", "qex", "react", "react-compiler-runtime", "usePolarisLOXLogExposureViaGraphQL"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useContext;

    function u(e) {
        return e == null ? !1 : o("PolarisVideoUA").doesPlatformSupportDash()
    }

    function c(e) {
        var t, n = o("react-compiler-runtime").c(5),
            a;
        n[0] !== e ? (a = u(e), n[0] = e, n[1] = a) : a = n[1];
        var i = a,
            l = s(o("PolarisRoutePropUtils").PolarisRoutePropContext),
            c = l == null ? void 0 : l.routePropQE.getBool("is_ios_video_dash_enabled"),
            d;
        n[2] !== i ? (d = o("PolarisConfig").isLoggedOutUserMobile() && i, n[2] = i, n[3] = d) : d = n[3];
        var m;
        return n[4] === Symbol.for("react.memo_cache_sentinel") ? (m = {
            name: "ig_mweb_dash_video_playback_universe",
            param: "is_dash_disabled"
        }, n[4] = m) : m = n[4], r("usePolarisLOXLogExposureViaGraphQL")(d, m), !i || o("PolarisConfig").isLoggedOutUserMobile() && o("PolarisVideoUA").isIOSMMSESupportedBrowser() && !c || o("PolarisConfig").isLoggedOutUserMobile() && ((t = r("qex")._("4664")) != null && t) ? null : e
    }
    l.default = c
}), 98)