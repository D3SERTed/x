__d("PolarisAPILoginWithFXIGSSO", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/fxcal/ig_sso_login/", {
            body: e
        }).then(function(e) {
            return e.data
        })
    }
    l.loginWithFXIGSSO = e
}), 98)