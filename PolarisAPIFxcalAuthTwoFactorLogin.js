__d("PolarisAPIFxcalAuthTwoFactorLogin", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r, a, i, l) {
        var s = {
            app_id: i,
            etoken: l,
            identifier: e,
            trust_signal: t,
            two_fac_code: r,
            username: n,
            verification_method: a
        };
        return o("PolarisInstapi").apiPost("/api/v1/web/fxcal/auth/two_fac_login/ajax/", {
            body: s
        }).then(function(e) {
            return e.data
        })
    }
    l.fxcalAuthTwoFactorLogin = e
}), 98)