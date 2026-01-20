__d("usePolarisLoggedInFBUserForHomepage", ["PolarisLoggedInFBUserContext", "PolarisLoggedOutUpsellExposureV2", "PolarisUA", "react", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useContext;

    function u() {
        var e, t = s(r("PolarisLoggedInFBUserContext")),
            n = r("usePolarisPageID")();
        if (o("PolarisUA").isDesktop()) {
            if (n !== "unifiedHome") return null
        } else return null;
        return r("PolarisLoggedOutUpsellExposureV2").desktop.enable_fb_connect_v2 !== !0 ? null : (e = t == null ? void 0 : t.user) != null ? e : null
    }
    l.default = u
}), 98)