__d("polarisIsEligibleForFacebookLogin", ["PolarisConfig", "PolarisQueryParams"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            CN: !0,
            CU: !0,
            IR: !0,
            KP: !0
        },
        s = /^((preprod|business|www)\.)?([a-z0-9-]+\.){0,}instagram\.com$/;

    function u(t) {
        return !!e[t]
    }

    function c(e) {
        return s.test(e)
    }

    function d() {
        return c(window.location.hostname) && !u(o("PolarisConfig").getCountryCode() || "") && (!o("PolarisQueryParams").hasForceAuthenticationParam() || o("PolarisQueryParams").hasEnableFBLoginParam())
    }
    l.default = d
}), 98)