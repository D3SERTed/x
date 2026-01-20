__d("usePolarisLoggedInFBUserForDialogs", ["PolarisLoggedInFBUserContext", "PolarisLoggedOutUpsellExposureV2", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useContext;

    function u() {
        var e, t = s(r("PolarisLoggedInFBUserContext"));
        return r("PolarisLoggedOutUpsellExposureV2").xplatform.enable_fb_connect_v2_for_dialogs !== !0 ? null : (e = t == null ? void 0 : t.user) != null ? e : null
    }
    l.default = u
}), 98)